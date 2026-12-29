import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";
import { corsFor, json, getAuthedUser, secretMatches } from "../_shared/auth.ts";

/** Announces a signup on Slack with a total only: no personal data ever leaves for Slack. */
Deno.serve(async (req: Request) => {
  const cors = corsFor(req);
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405, cors);

  const webhookUrl = Deno.env.get("SLACK_WEBHOOK_NOUVELLE_UTILISATEUR");
  if (!webhookUrl) {
    console.error("[notify-slack] SLACK_WEBHOOK_NOUVELLE_UTILISATEUR not set");
    return json({ error: "Service not configured" }, 500, cors);
  }

  // Auth: trusted secret (cron/webhook) or any signed-in account
  const secretOk = secretMatches(req.headers.get("x-cron-secret"), Deno.env.get("CRON_SECRET"));
  if (!secretOk && !(await getAuthedUser(req))) return json({ error: "Unauthorized" }, 401, cors);

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );
  const { count, error } = await supabase.from("profiles").select("id", { count: "exact", head: true });
  if (error) console.error("[notify-slack] Count error:", error.message);

  const total = error || count === null ? "" : ` Total : ${count} comptes.`;
  const slackRes = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: `Nouvelle inscription sur CléAvenir.${total}` }),
  });

  if (!slackRes.ok) {
    console.error("[notify-slack] Slack error:", slackRes.status);
    return json({ error: "Notification failed" }, 502, cors);
  }
  return json({ ok: true }, 200, cors);
});
