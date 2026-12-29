import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";
import { corsFor, json, getAuthedUser } from "../_shared/auth.ts";

const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/;
const LINK_DAYS = 7;
const MAX_PER_DAY = 5;
/** Images de l'email : toujours prises sur le site public. */
const ASSETS_URL = 'https://www.cleavenir.com';

/** Même boîte malgré les majuscules ou un suffixe « +alias ». */
const mailbox = (v: string) => v.trim().toLowerCase().replace(/\+[^@]*@/, '@');

/** Moins de 15 ans à la date du jour (AAAA-MM-JJ). */
function isUnder15(dateOfBirth: string) {
  const limit = new Date();
  limit.setUTCFullYear(limit.getUTCFullYear() - 15);
  return dateOfBirth > limit.toISOString().slice(0, 10);
}

const escHtml = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

serve(async (req) => {
  const corsHeaders = corsFor(req);
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405, corsHeaders);
  }

  try {
    const user = await getAuthedUser(req);
    if (!user) return json({ error: 'Unauthorized' }, 401, corsHeaders);

    const fail = (message: string, status: number) => json({ error: 'refused', message }, status, corsHeaders);

    const body = await req.json().catch(() => ({}));
    const parentEmail = String(body?.parent_email ?? '').trim().toLowerCase();
    if (parentEmail.length > 254 || !EMAIL_RE.test(parentEmail)) return fail("L'email du parent est invalide.", 400);
    if (mailbox(parentEmail) === mailbox(user.email ?? '')) {
      return fail("Indiquez l'email de votre parent, pas le vôtre.", 400);
    }

    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data: profile, error: profileError } = await admin
      .from('profiles').select('first_name, date_of_birth, parental_consent_status').eq('id', user.id).maybeSingle();
    if (profileError) throw profileError;
    if (!profile?.date_of_birth || !isUnder15(profile.date_of_birth)) return fail("Aucun accord parental n'est nécessaire.", 409);
    if (profile.parental_consent_status === 'approved') return fail('Votre parent a déjà donné son accord.', 409);
    if (profile.parental_consent_status === 'rejected') return fail('Votre parent a refusé la demande.', 403);

    const { count, error: countError } = await admin
      .from('parental_consent_requests').select('id', { count: 'exact', head: true })
      .eq('user_id', user.id).gte('created_at', new Date(Date.now() - 86_400_000).toISOString());
    if (countError) throw countError;
    if ((count ?? 0) >= MAX_PER_DAY) return fail('Trop de demandes envoyées aujourd\'hui. Réessayez demain.', 429);

    // Le code du lien est créé ici et n'est jamais renvoyé au navigateur de l'enfant.
    const token = crypto.randomUUID();
    const { data: request, error: insertError } = await admin.from('parental_consent_requests').insert({
      user_id: user.id,
      parent_email: parentEmail,
      token,
      status: 'pending',
      expires_at: new Date(Date.now() + LINK_DAYS * 86_400_000).toISOString(),
    }).select('id').single();
    if (insertError) throw insertError;
    const markFailed = () => admin.from('parental_consent_requests').update({ status: 'send_failed' }).eq('id', request.id);

    const childFirstName = profile.first_name;

    const siteUrl = Deno.env.get('SITE_URL') || 'https://www.cleavenir.com';
    const consentUrl = `${siteUrl}/parental-consent/${encodeURIComponent(token)}`;
    const resendKey = Deno.env.get('RESEND_API_KEY');

    if (!resendKey) {
      console.error('[send-parental-consent] RESEND_API_KEY not configured');
      await markFailed();
      return json({ sent: false, reason: 'no_api_key' }, 502, corsHeaders);
    }

    const childName = escHtml(childFirstName || 'cet enfant');

    const html = `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f8fafc;font-family:sans-serif;">
  <div style="max-width:600px;margin:40px auto;background:white;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">

    <div style="padding:20px 32px;">
      <a href="${siteUrl}" style="text-decoration:none;color:#1e293b;font-size:20px;font-weight:700;">
        <img src="${ASSETS_URL}/favicon-192.png" width="36" height="36" alt="" style="vertical-align:middle;border:0;margin-right:8px;"><span style="vertical-align:middle;">CléAvenir</span>
      </a>
    </div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#4f46e5" style="background:#4f46e5;background-image:linear-gradient(90deg,#4f46e5,#7c3aed);">
      <tr>
        <td style="padding:28px 0 28px 32px;vertical-align:middle;">
          <h1 style="color:white;margin:0;font-size:22px;line-height:1.3;font-weight:700;">Autorisation parentale requise</h1>
          <p style="color:#e0e7ff;margin:8px 0 0;font-size:14px;line-height:1.5;">Cléo, la mascotte de CléAvenir, vous dit bonjour !</p>
        </td>
        <td width="120" align="right" style="padding:16px 24px 0 12px;vertical-align:bottom;">
          <img src="${ASSETS_URL}/images/email/cleo-coucou.png" width="120" alt="Cléo" style="display:block;color:white;font-size:14px;width:120px;height:auto;border:0;">
        </td>
      </tr>
    </table>

    <div style="padding:32px;">
      <p style="color:#374151;line-height:1.6;margin-top:0;">Bonjour,</p>

      <p style="color:#374151;line-height:1.6;">
        <strong>${childName}</strong> souhaite créer un compte sur <strong>CléAvenir</strong>,
        une plateforme d'orientation professionnelle gratuite. Conformément au <strong>RGPD (Article 8)</strong>
        et à la loi française, votre autorisation est requise car ${childName} a moins de 15 ans.
      </p>

      <div style="background:#f8fafc;border-radius:12px;padding:20px;margin:24px 0;border:1px solid #e2e8f0;">
        <p style="margin:0 0 12px;font-weight:700;color:#1e293b;font-size:15px;">Données qui seront traitées :</p>
        <ul style="color:#64748b;margin:0;padding-left:20px;line-height:2;">
          <li>Prénom, nom, date de naissance</li>
          <li>Région et ville de résidence</li>
          <li>Niveau d'études et centres d'intérêt</li>
          <li>Résultats du test d'orientation</li>
        </ul>
        <p style="margin:12px 0 0;color:#94a3b8;font-size:13px;">
          Ces données ne sont jamais vendues à des tiers et sont hébergées en Europe (Supabase, Francfort).
        </p>
      </div>

      <div style="text-align:center;margin:32px 0;">
        <a href="${consentUrl}"
           style="display:inline-block;background:#4f46e5;background-image:linear-gradient(90deg,#4f46e5,#7c3aed);color:white;text-decoration:none;
                  padding:16px 40px;border-radius:10px;font-weight:700;font-size:16px;
                  box-shadow:0 4px 12px rgba(79,70,229,0.3);">
          Répondre à la demande →
        </a>
      </div>

      <div style="background:#fef3c7;border-radius:8px;padding:16px;margin-bottom:24px;border-left:4px solid #f59e0b;">
        <p style="margin:0;color:#92400e;font-size:13px;line-height:1.6;">
          ⏱️ Vous avez <strong>7 jours</strong> pour répondre. Gardez cet email : son lien permet aussi de retirer votre accord plus tard.<br>
          Si vous ne connaissez pas ${childName}, ignorez cet email&nbsp;: le compte restera bloqué.
        </p>
      </div>

      <p style="color:#94a3b8;font-size:13px;line-height:1.6;margin-bottom:0;">
        Des questions ? Écrivez-nous :
        <a href="mailto:confidentialite@axyagroup.fr" style="color:#4f46e5;">confidentialite@axyagroup.fr</a><br>
        <a href="${siteUrl}/privacy" style="color:#4f46e5;">Politique de confidentialité</a> —
        <a href="${siteUrl}/terms" style="color:#4f46e5;">Conditions d'utilisation</a>
      </p>
    </div>

    <div style="background:#f8fafc;padding:16px;text-align:center;border-top:1px solid #e2e8f0;">
      <p style="margin:0;color:#94a3b8;font-size:12px;">
        CléAvenir — Orientation professionnelle | <a href="${siteUrl}" style="color:#4f46e5;">www.cleavenir.com</a>
      </p>
    </div>
  </div>
</body>
</html>`;

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'CléAvenir <noreply@cleavenir.com>',
        to: [parentEmail],
        subject: `Autorisation parentale requise pour ${String(childFirstName || 'votre enfant').replace(/[\r\n]/g, ' ').slice(0, 60)} — CléAvenir`,
        html,
      }),
    });

    if (!res.ok) {
      console.error('[send-parental-consent] Resend error:', res.status, await res.text().catch(() => ''));
      await markFailed();
      return json({ sent: false, reason: 'resend_error' }, 502, corsHeaders);
    }

    // Seul le dernier lien envoyé reste valable
    const { error: oldError } = await admin.from('parental_consent_requests')
      .update({ status: 'superseded' }).eq('user_id', user.id).eq('status', 'pending').neq('id', request.id);
    if (oldError) throw oldError;
    const { error: statusError } = await admin.from('profiles')
      .update({ parental_consent_status: 'pending' }).eq('id', user.id).in('parental_consent_status', ['required', 'pending']);
    if (statusError) throw statusError;

    return json({ sent: true }, 200, corsHeaders);

  } catch (err) {
    console.error('[send-parental-consent] Unexpected error:', err);
    return json({ error: 'internal_error' }, 500, corsHeaders);
  }
});
