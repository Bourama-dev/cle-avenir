// Code ramené dans le dépôt le 29/12/2026, même logique que la version en ligne (v35).
// Appelée par Stripe, sans compte : c'est la signature Stripe qui prouve l'origine de l'appel.
// deno-lint-ignore-file no-explicit-any
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";
import Stripe from "https://esm.sh/stripe@14.14.0";

const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
  apiVersion: "2023-10-16",
  httpClient: Stripe.createFetchHttpClient(),
});

const endpointSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET") || "";
const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

// Initialize Supabase Admin Client (needed to bypass RLS for webhook updates)
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

Deno.serve(async (req) => {
  // 1. Verify Signature
  const signature = req.headers.get("Stripe-Signature");
  if (!signature || !endpointSecret) {
    console.error("No Stripe signature or secret found");
    return new Response("No signature", { status: 400 });
  }

  const body = await req.text();
  let event: any;

  try {
    // CRITICAL FIX: Use constructEventAsync for asynchronous signature verification
    event = await stripe.webhooks.constructEventAsync(body, signature, endpointSecret);
  } catch (err: any) {
    console.error(`Webhook signature verification failed: ${err.message}`);
    return new Response(`Webhook Error: ${err.message}`, { status: 400 });
  }

  // 2. Log Receipt
  console.log(`Event received: ${event.type} (ID: ${event.id})`);

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        await handleCheckoutCompleted(event.data.object);
        break;
      }
      case "invoice.payment_succeeded": {
        // Handle recurring payments for subscriptions
        const invoice = event.data.object;
        if (invoice.subscription) await handleSubscriptionUpdated(invoice.subscription);
        break;
      }
      case "customer.subscription.deleted": {
        await handleSubscriptionDeleted(event.data.object);
        break;
      }
      case "customer.subscription.updated": {
        // Handle upgrades/downgrades or period changes
        await handleSubscriptionUpdated(event.data.object.id); // pass ID to fetch fresh
        break;
      }
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    // 3. Return 200 OK only after processing is done (or if event is unhandled/safe)
    return new Response(JSON.stringify({ received: true }), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error: any) {
    console.error(`Error processing event ${event.type}:`, error);

    // Log fatal error to DB
    await supabaseAdmin.from("api_logs").insert({
      endpoint: "stripe-webhook-error",
      status: 500,
      error_message: error.message,
      params: { event_id: event.id, type: event.type },
      created_at: new Date().toISOString(),
    });

    // 400: Stripe retries later.
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
});

async function handleCheckoutCompleted(session: any) {
  const userId = session.client_reference_id || session.metadata?.supabase_user_id;
  const customerEmail = session.customer_details?.email;

  if (!userId) {
    throw new Error("Missing client_reference_id or supabase_user_id in session metadata");
  }

  // 1. Verify User Exists in Supabase
  const { data: profile, error: profileCheckError } = await supabaseAdmin
    .from("profiles")
    .select("id")
    .eq("id", userId)
    .single();

  if (profileCheckError || !profile) {
    throw new Error(`User ${userId} does not exist in profiles table.`);
  }

  // 2. Determine Tier & Dates
  let tier = session.metadata?.target_tier;
  let startDate = new Date();
  let endDate: Date | null = null; // Default to null (lifetime)
  let status = "active";

  // Fallback tier logic
  if (!tier) {
    if (session.amount_total === 600 || session.amount_total === 60000) tier = "premium";
    else if (session.mode === "subscription") tier = "premium_plus";
    else tier = "premium";
  }

  // If it's a subscription, fetch details to get accurate period_end
  if (session.mode === "subscription" && session.subscription) {
    try {
      const sub: any = await stripe.subscriptions.retrieve(session.subscription);
      startDate = new Date(sub.current_period_start * 1000);
      endDate = new Date(sub.current_period_end * 1000);
      status = sub.status; // active, trialing, etc.
    } catch (e) {
      console.warn("Could not fetch subscription details from Stripe, using defaults", e);
      endDate = new Date();
      endDate.setMonth(endDate.getMonth() + 1);
    }
  }

  // 3. Update Profile (The Source of Truth)
  const { error: updateError } = await supabaseAdmin
    .from("profiles")
    .update({
      subscription_tier: tier,
      subscription_status: status,
      subscription_start_date: startDate.toISOString(),
      subscription_end_date: endDate ? endDate.toISOString() : null,
      stripe_customer_id: session.customer,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);

  if (updateError) {
    throw new Error(`Failed to update profile for user ${userId}: ${updateError.message}`);
  }

  // 4. Log to Subscriptions Table (History)
  await supabaseAdmin.from("subscriptions").insert({
    user_email: customerEmail || "unknown@email.com",
    plan_name: tier === "premium_plus" ? "Premium+" : "Premium",
    amount: session.amount_total / 100,
    status: status,
    stripe_subscription_id: session.subscription || session.payment_intent || "one_time",
    stripe_customer_id: session.customer,
    created_at: new Date().toISOString(),
  });

  // 5. Audit Log
  await supabaseAdmin.from("api_logs").insert({
    endpoint: "stripe-webhook",
    status: 200,
    params: { action: "upgrade_user", user_id: userId, tier: tier },
    created_at: new Date().toISOString(),
  });
}

// Handle recurring payment success or subscription updates
async function handleSubscriptionUpdated(subscriptionIdOrObj: any) {
  // If we only got an ID, fetch the object
  const sub: any = typeof subscriptionIdOrObj === "string"
    ? await stripe.subscriptions.retrieve(subscriptionIdOrObj)
    : subscriptionIdOrObj;
  const customerId = sub.customer;

  // Find user by stripe_customer_id
  const { data: profiles } = await supabaseAdmin
    .from("profiles")
    .select("id")
    .eq("stripe_customer_id", customerId)
    .limit(1);

  if (!profiles || profiles.length === 0) {
    console.warn(`No profile found for customer ${customerId} during subscription update`);
    return;
  }

  await supabaseAdmin
    .from("profiles")
    .update({
      subscription_status: sub.status,
      subscription_end_date: new Date(sub.current_period_end * 1000).toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", profiles[0].id);
}

async function handleSubscriptionDeleted(subscription: any) {
  const customerId = subscription.customer;

  // 1. Find profile
  const { data: profiles } = await supabaseAdmin
    .from("profiles")
    .select("id")
    .eq("stripe_customer_id", customerId)
    .limit(1);

  if (profiles && profiles.length > 0) {
    // 2. Downgrade Profile
    await supabaseAdmin
      .from("profiles")
      .update({
        subscription_tier: "free",
        subscription_status: "canceled",
        subscription_end_date: new Date().toISOString(),
      })
      .eq("id", profiles[0].id);

    // 3. Update subscription record status
    await supabaseAdmin
      .from("subscriptions")
      .update({ status: "cancelled" })
      .eq("stripe_customer_id", customerId);
  }
}
