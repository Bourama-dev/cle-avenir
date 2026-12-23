import { createClient } from '@supabase/supabase-js';
import { corsFor, json, getAuthedUser } from '../_shared/auth.ts';
import { buildUserExport } from '../_shared/userExport.ts';

Deno.serve(async (req) => {
  const cors = corsFor(req);
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST' && req.method !== 'GET') return json({ error: 'Method not allowed' }, 405, cors);

  try {
    // Identity comes from the verified JWT only: a user id in the request is ignored.
    const user = await getAuthedUser(req);
    if (!user) return json({ error: 'Non authentifié' }, 401, cors);

    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

    const exportData = await buildUserExport(admin, user);

    const body = JSON.stringify(exportData);
    // Best-effort audit trail; failure to log must not block the user's export.
    await Promise.allSettled([
      admin.from('data_download_logs').insert({ user_id: user.id, data_size: body.length }),
      admin.from('rgpd_audit_logs').insert({ action: 'DATA_EXPORT', user_id: user.id, details: { type: 'full_export', size: body.length, tables: Object.keys(exportData.data).length } }),
    ]);

    return new Response(body, { headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  } catch (err) {
    console.error('[export-user-data] error:', err);
    return json({ error: 'Export impossible pour le moment' }, 500, cors);
  }
});
