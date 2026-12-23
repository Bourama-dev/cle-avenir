import { createClient } from '@supabase/supabase-js';

// Prévient l'équipe par email qu'une demande RGPD vient d'être déposée.
// Appelée par le déclencheur notify_privacy_request de la base, avec le seul identifiant de la demande.
//
// Aucun secret n'est nécessaire (verify_jwt = false) : le destinataire et le texte sont fixes, l'identifiant
// doit désigner une demande RGPD toute récente, et Resend ignore les doublons (Idempotency-Key).
// L'email ne contient ni nom, ni adresse, ni message : ces données restent dans l'administration.

const RECIPIENT = 'contact@cleavenir.com';
const FRESH_MS = 10 * 60_000;
const MAX_PER_USER_PER_DAY = 5;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const LABELS: Record<string, string> = {
  rgpd_access: 'Accès aux données',
  rgpd_rectification: 'Correction de données',
  rgpd_opposition: 'Opposition à un traitement',
  rgpd_limitation: 'Limitation d\'un traitement',
  rgpd_deletion: 'Effacement de certaines données',
  rgpd_other: 'Autre demande',
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const formatDate = (d: Date) => d.toLocaleDateString('fr-FR', { timeZone: 'Europe/Paris' });

/** Un mois après réception, ramené au dernier jour du mois si besoin (31 janvier → 28 février). */
function deadline(received: Date) {
  const d = new Date(received);
  d.setUTCMonth(d.getUTCMonth() + 1);
  if (d.getUTCDate() !== received.getUTCDate()) d.setUTCDate(0);
  return d;
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  try {
    const { id } = await req.json().catch(() => ({}));
    if (typeof id !== 'string' || !UUID.test(id)) return json({ error: 'Identifiant invalide' }, 400);

    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data: request, error } = await admin
      .from('support_requests').select('id, user_id, type, created_at').eq('id', id).maybeSingle();
    if (error) throw error;

    const received = new Date(request?.created_at ?? 0);
    if (!request?.type?.startsWith('rgpd_') || Date.now() - received.getTime() > FRESH_MS) {
      return json({ error: 'Demande introuvable' }, 404);
    }

    // Un même compte ne peut pas inonder la boîte : au-delà, les demandes restent visibles dans l'administration.
    const { count, error: countError } = await admin
      .from('support_requests').select('id', { count: 'exact', head: true })
      .eq('user_id', request.user_id).like('type', 'rgpd_%')
      .gte('created_at', new Date(Date.now() - 86_400_000).toISOString());
    if (countError) throw countError;
    if ((count ?? 0) > MAX_PER_USER_PER_DAY) return json({ sent: false, reason: 'limit' });

    const key = Deno.env.get('RESEND_API_KEY');
    if (!key) throw new Error('RESEND_API_KEY non configurée');

    const label = LABELS[request.type] ?? LABELS.rgpd_other;
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
        'Idempotency-Key': `privacy-request-${request.id}`,
      },
      body: JSON.stringify({
        from: 'CléAvenir <noreply@cleavenir.com>',
        to: RECIPIENT,
        subject: `Nouvelle demande RGPD : ${label}`,
        html: `<p>Une nouvelle demande RGPD a été déposée sur CléAvenir.</p>
<p><strong>Type :</strong> ${label}<br><strong>Reçue le :</strong> ${formatDate(received)}<br>
<strong>À traiter avant le :</strong> ${formatDate(deadline(received))}</p>
<p><a href="https://www.cleavenir.com/admin/gdpr">Ouvrir les demandes RGPD</a></p>`,
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text().catch(() => '')}`);
    return json({ sent: true });
  } catch (err) {
    console.error('[notify-privacy-request]', err);
    return json({ error: 'Alerte non envoyée' }, 502);
  }
});
