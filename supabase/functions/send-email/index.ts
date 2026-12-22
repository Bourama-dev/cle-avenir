import { corsHeaders } from './cors.ts';
import { guarded } from '../_shared/guard.ts';
import { identifyCaller, esc } from '../_shared/caller.ts';

// Garde-fous (audit sécurité) :
//  - limite de débit par visiteur (10 e-mails / heure) ;
//  - toutes les valeurs insérées dans le HTML sont échappées ;
//  - les e-mails de confirmation d'abonnement et de facture exigent un utilisateur connecté et ne partent
//    que vers sa propre adresse ; le lien de facture doit pointer vers notre stockage ;
//  - les confirmations « contact » et « partenariat » restent possibles sans compte (formulaires publics),
//    mais leur contenu est figé : seul le nom saisi est repris, échappé.
const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]+$/;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

function layout(color1: string, color2: string, title: string, inner: string): string {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>
body{font-family:Arial,sans-serif;color:#333}.container{max-width:600px;margin:0 auto;padding:20px}
.header{background:linear-gradient(135deg,${color1} 0%,${color2} 100%);color:#fff;padding:30px;text-align:center;border-radius:10px 10px 0 0}
.content{background:#f9f9f9;padding:30px;border-radius:0 0 10px 10px}.box{background:#fff;padding:20px;border-left:4px solid ${color1};margin:20px 0}
.button{background:${color1};color:#fff;padding:12px 30px;text-decoration:none;border-radius:5px;display:inline-block;margin:20px 0}
.footer{text-align:center;color:#999;font-size:12px;margin-top:30px}</style></head><body><div class="container">
<div class="header"><h1>${title}</h1></div><div class="content">${inner}<p>Cordialement,<br>L'équipe CléAvenir</p></div>
<div class="footer"><p>© CléAvenir. Tous droits réservés.</p></div></div></body></html>`;
}

Deno.serve(guarded('send-email', async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const { to, type, data } = await req.json();
    const d = (data && typeof data === 'object') ? data as Record<string, unknown> : {};

    if (typeof to !== 'string' || !type) return json({ error: 'Email et type requis' }, 400);
    const recipient = to.trim().toLowerCase();
    if (recipient.length > 254 || !EMAIL_RE.test(recipient)) return json({ error: 'Adresse invalide' }, 400);

    let subject = '';
    let html = '';

    if (type === 'subscription_confirmation' || type === 'invoice') {
      const caller = await identifyCaller(req);
      if (caller.kind === 'anon') return json({ error: 'Connexion requise' }, 401);
      if (caller.kind === 'user' && (caller.email ?? '').toLowerCase() !== recipient) {
        return json({ error: 'Destinataire non autorisé' }, 403);
      }
      const amount = Number(d.amount);
      if (!Number.isFinite(amount) || amount < 0 || amount > 10000) return json({ error: 'Montant invalide' }, 400);
      const plan = esc(d.planName, 60);

      if (type === 'subscription_confirmation') {
        subject = 'Bienvenue chez CléAvenir!';
        html = layout('#667eea', '#764ba2', '✨ Bienvenue chez CléAvenir!',
          `<p>Bonjour,</p><p>Merci d'avoir souscrit à notre forfait <strong>${plan}</strong>!</p>
<div class="box"><h3>Détails de votre abonnement</h3><p><strong>Plan:</strong> ${plan}</p><p><strong>Montant:</strong> ${amount}€/mois</p>
<p><strong>Date:</strong> ${new Date().toLocaleDateString('fr-FR')}</p></div>
<p>Vous avez maintenant accès à toutes les fonctionnalités du plan ${plan}.</p>
<a href="https://www.cleavenir.com/dashboard" class="button">Accéder à mon compte</a>`);
      } else {
        const base = `${Deno.env.get('SUPABASE_URL') ?? ''}/storage/v1/`;
        const url = String(d.invoiceUrl ?? '');
        if (!base.startsWith('http') || !url.startsWith(base)) return json({ error: 'Lien de facture invalide' }, 400);
        subject = 'Votre facture CléAvenir';
        html = layout('#667eea', '#764ba2', '📄 Votre Facture',
          `<p>Bonjour,</p><p>Voici votre facture pour l'abonnement au forfait <strong>${plan}</strong>.</p>
<div class="box"><h3>Détails de la facture</h3><p><strong>Plan:</strong> ${plan}</p><p><strong>Montant:</strong> ${amount}€</p>
<p><strong>Date:</strong> ${new Date().toLocaleDateString('fr-FR')}</p></div>
<a href="${esc(url, 500)}" class="button">Télécharger la facture</a><p>Merci de votre confiance!</p>`);
      }
    } else if (type === 'partnership_confirmation') {
      subject = 'Demande de partenariat reçue';
      html = layout('#10b981', '#059669', '🤝 Demande de Partenariat Reçue',
        `<p>Bonjour,</p><p>Merci d'avoir soumis votre demande de partenariat pour <strong>${esc(d.organizationName, 100)}</strong>!</p>
<p>Nous avons bien reçu votre demande et nous l'examinerons attentivement. Notre équipe vous contactera dans les 48 heures.</p>
<a href="https://www.cleavenir.com/contact" class="button">Nous contacter</a>`);
    } else if (type === 'contact_confirmation') {
      subject = 'Nous avons reçu votre message';
      html = layout('#3b82f6', '#1e40af', '📧 Message Reçu',
        `<p>Bonjour ${esc(d.name, 80)},</p><p>Merci de nous avoir contactés!</p>
<p>Nous avons bien reçu votre message et nous vous répondrons dans les 24 heures.</p>
<a href="https://www.cleavenir.com/contact" class="button">Retour au site</a>`);
    } else {
      return json({ error: "Type d'email inconnu" }, 400);
    }

    const resendApiKey = Deno.env.get('RESEND_API_KEY');
    if (!resendApiKey) {
      console.warn('[send-email] RESEND_API_KEY non configurée');
      return json({ success: true, message: 'Email simulé (pas de clé Resend)', simulated: true });
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${resendApiKey}` },
      body: JSON.stringify({ from: 'CléAvenir <noreply@cleavenir.com>', to: recipient, subject, html }),
    });
    if (!response.ok) {
      console.error(`[send-email] Resend ${response.status}: ${await response.text().catch(() => '')}`);
      return json({ success: true, message: 'Email simulé (Erreur Resend)', simulated: true });
    }
    const result = await response.json();
    return json({ success: true, message: 'Email envoyé', id: result.id });
  } catch (error) {
    console.error('[send-email] erreur:', error);
    return json({ error: 'internal_error' }, 500);
  }
}, { limit: 10, windowSec: 3600 }));
