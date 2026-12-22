import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4';
import { corsHeaders } from './cors.ts';
import { guarded } from '../_shared/guard.ts';
import { identifyCaller } from '../_shared/caller.ts';

// Garde-fous (audit sécurité) : seul l'utilisateur concerné (ou un appel interne avec la clé de service)
// peut journaliser son inscription ; l'identifiant ne vient plus du corps de la requête pour un utilisateur.
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

Deno.serve(guarded('log-user-signup', async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const caller = await identifyCaller(req);
    if (caller.kind === 'anon') return json({ error: 'Connexion requise' }, 401);

    const body = await req.json();
    const userId = caller.kind === 'user' ? caller.id : String(body.userId ?? '');
    const email = String(caller.kind === 'user' ? (caller.email ?? body.email ?? '') : (body.email ?? ''));
    if (!/^[0-9a-f-]{36}$/i.test(userId) || !email.includes('@')) return json({ error: 'Champs requis manquants' }, 400);

    const plan = String(body.plan ?? 'free').slice(0, 30);
    const source = String(body.source ?? 'direct').slice(0, 30);

    const supabase = createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '');
    const { data, error } = await supabase.from('event_log').insert({
      event_type: 'user_signup',
      actor_user_id: userId,
      metadata: { email_domain: email.split('@')[1] || 'unknown', plan, source, timestamp: new Date().toISOString() },
    }).select('id').single();
    if (error) throw error;

    return json({ success: true, eventId: data.id });
  } catch (error) {
    console.error('[log-user-signup] erreur:', error);
    return json({ error: 'internal_error' }, 400);
  }
}, { limit: 10, windowSec: 3600 }));
