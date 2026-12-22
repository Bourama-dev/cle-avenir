import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4';
import { corsHeaders } from './cors.ts';
import { guarded } from '../_shared/guard.ts';
import { identifyCaller, esc } from '../_shared/caller.ts';

// Garde-fous (audit sécurité) : utilisateur connecté obligatoire, adresse de facturation = celle du compte
// (jamais celle envoyée par le navigateur), valeurs échappées, fichier rangé dans un dossier à l'identifiant
// de l'utilisateur, 5 factures / heure / visiteur.
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

Deno.serve(guarded('generate-invoice', async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const caller = await identifyCaller(req);
    if (caller.kind !== 'user' || !caller.email) return json({ error: 'Connexion requise' }, 401);

    const { planName, amount, date } = await req.json();
    const price = Number(amount);
    if (!planName || !Number.isFinite(price) || price <= 0 || price > 10000) {
      return json({ error: 'Données manquantes ou invalides' }, 400);
    }

    const parsed = new Date(date || Date.now());
    const invoiceDate = (isNaN(parsed.getTime()) ? new Date() : parsed).toLocaleDateString('fr-FR');
    const invoiceNumber = `INV-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;

    const htmlContent = `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>
body{font-family:Arial,sans-serif;color:#333;margin:0;padding:20px}.container{max-width:800px;margin:0 auto;padding:40px;border:1px solid #ddd}
.header{display:flex;justify-content:space-between;border-bottom:2px solid #667eea;padding-bottom:20px;margin-bottom:40px}
.logo{font-size:24px;font-weight:bold;color:#667eea}table{width:100%;border-collapse:collapse;margin-bottom:40px}
th{background:#f5f5f5;padding:12px;text-align:left;border-bottom:2px solid #ddd}td{padding:12px;border-bottom:1px solid #ddd}
.total{text-align:right;font-size:18px;color:#667eea;font-weight:bold}.footer{text-align:center;color:#999;font-size:12px}</style></head><body>
<div class="container"><div class="header"><div class="logo">✨ CléAvenir</div><div><h1>FACTURE</h1><p>N° ${esc(invoiceNumber)}</p><p>${esc(invoiceDate)}</p></div></div>
<p><strong>De :</strong> CléAvenir — contact@cleavenir.com — France</p><p><strong>Facturé à :</strong> ${esc(caller.email, 254)}</p>
<table><thead><tr><th>Description</th><th style="text-align:right">Montant</th></tr></thead>
<tbody><tr><td>Abonnement ${esc(planName, 60)}</td><td style="text-align:right">${price}€</td></tr></tbody></table>
<div class="total">TOTAL : ${price}€</div><div class="footer"><p>Merci de votre confiance!</p></div></div></body></html>`;

    const supabase = createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '');
    const fileName = `${caller.id}/${invoiceNumber}.html`;
    const { error } = await supabase.storage.from('invoices')
      .upload(fileName, new TextEncoder().encode(htmlContent), { contentType: 'text/html', upsert: false });

    if (error) {
      console.error("[generate-invoice] upload impossible (bucket 'invoices' ?):", error);
      return json({ error: 'invoice_unavailable' }, 503);
    }
    const { data: urlData } = supabase.storage.from('invoices').getPublicUrl(fileName);
    return json({ success: true, invoiceNumber, invoiceUrl: urlData.publicUrl, fileName });
  } catch (error) {
    console.error('[generate-invoice] erreur:', error);
    return json({ error: 'internal_error' }, 500);
  }
}, { limit: 5, windowSec: 3600 }));
