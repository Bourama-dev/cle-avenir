import { createClient } from '@supabase/supabase-js';
import { corsFor, getAuthedUser, json } from '../_shared/auth.ts';
import { removeUserFiles } from '../_shared/userFiles.ts';

// Droit à l'effacement (RGPD art. 17), demandé par la personne elle-même : fichiers, puis base, puis compte.
// L'identité vient du jeton vérifié : un identifiant envoyé dans la requête est ignoré.
Deno.serve(async (req) => {
  const cors = corsFor(req);
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405, cors);

  try {
    const user = await getAuthedUser(req);
    if (!user) return json({ error: 'Non authentifié' }, 401, cors);

    const url = Deno.env.get('SUPABASE_URL')!;
    const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

    await removeUserFiles(admin, user.id);

    // La fonction SQL contrôle elle-même que l'appelant est le propriétaire : on l'appelle avec son jeton.
    const asCaller = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, {
      global: { headers: { Authorization: req.headers.get('Authorization')! } },
      auth: { persistSession: false },
    });
    const { error } = await asCaller.rpc('delete_user_completely', { target_user_id: user.id });
    if (error) throw error;

    // Preuve de l'effacement : l'identifiant technique seul, qui ne mène plus à personne.
    const { error: auditError } = await admin.from('rgpd_audit_logs')
      .insert({ action: 'SELF_DELETE', details: { target_id: user.id } });
    if (auditError) console.error('[delete-account] audit:', auditError);

    return json({ deleted: true }, 200, cors);
  } catch (err) {
    console.error('[delete-account] error:', err);
    return json({ error: 'Suppression impossible pour le moment' }, 500, cors);
  }
});
