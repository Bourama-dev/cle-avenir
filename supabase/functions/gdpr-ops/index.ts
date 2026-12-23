import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import { corsFor, json, getAuthedUser, isAdminUser } from '../_shared/auth.ts';
import { buildUserExport } from '../_shared/userExport.ts';

// Opérations RGPD réservées aux administrateurs.
//  search        : retrouver un compte par son email de connexion
//  export        : toutes les données d'un compte (art. 15 / 20)
//  deactivate    : bloque la connexion et fait démarrer le délai avant effacement
//  reactivate    : annule la désactivation
//  purge_preview : comptes désactivés depuis plus de RETENTION_DAYS jours
//  purge         : effacement définitif (art. 17) de comptes issus de purge_preview
//
// La date de désactivation est dans app_metadata, que l'utilisateur ne peut pas modifier lui-même.

const RETENTION_DAYS = 30;
const MAX_PURGE = 20;
const FOREVER = '876000h'; // 100 ans
const FILE_BUCKETS = ['cv-uploads']; // fichiers rangés dans un dossier au nom de l'utilisateur
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

class OpError extends Error {
  constructor(message: string, public status = 400) { super(message); }
}

const deactivatedAt = (u: User): string | null => u.app_metadata?.gdpr_deactivated_at ?? null;

function isPurgeable(u: User) {
  const at = Date.parse(deactivatedAt(u) ?? '');
  return Number.isFinite(at) && at < Date.now() - RETENTION_DAYS * 86_400_000;
}

async function listAllUsers(admin: SupabaseClient): Promise<User[]> {
  const all: User[] = [];
  for (let page = 1; ; page++) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) throw error;
    all.push(...data.users);
    if (data.users.length < 1000) return all;
  }
}

async function getTarget(admin: SupabaseClient, id: unknown): Promise<User> {
  if (typeof id !== 'string' || !UUID.test(id)) throw new OpError('Identifiant invalide');
  const { data, error } = await admin.auth.admin.getUserById(id);
  if (error || !data?.user) throw new OpError('Utilisateur introuvable', 404);
  return data.user;
}

/** Un administrateur ne peut ni se désactiver lui-même, ni désactiver ou effacer un autre administrateur. */
async function assertNotAdmin(admin: SupabaseClient, targetId: string) {
  // Lecture directe : en cas d'erreur on refuse, plutôt que de considérer le compte comme non administrateur.
  const { data, error } = await admin.from('user_roles').select('role').eq('user_id', targetId).eq('role', 'admin').limit(1);
  if (error) throw error;
  if ((data ?? []).length > 0) throw new OpError('Un compte administrateur ne peut pas être supprimé ici', 403);
}

async function summary(admin: SupabaseClient, u: User) {
  const { data: p } = await admin.from('profiles').select('first_name, last_name').eq('id', u.id).maybeSingle();
  return {
    id: u.id,
    email: u.email,
    first_name: p?.first_name ?? null,
    last_name: p?.last_name ?? null,
    created_at: u.created_at,
    last_sign_in_at: u.last_sign_in_at ?? null,
    deactivated_at: deactivatedAt(u),
  };
}

async function removeFiles(admin: SupabaseClient, userId: string) {
  for (const bucket of FILE_BUCKETS) {
    for (;;) {
      const { data, error } = await admin.storage.from(bucket).list(userId, { limit: 100 });
      if (error) throw error;
      if (!data?.length) break;
      const { data: removed, error: rmError } = await admin.storage.from(bucket).remove(data.map((f) => `${userId}/${f.name}`));
      if (rmError) throw rmError;
      if (!removed?.length) throw new Error('fichiers non supprimés');
    }
  }
}

Deno.serve(async (req) => {
  const cors = { ...corsFor(req), 'Cache-Control': 'no-store' };
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405, cors);

  try {
    const caller = await getAuthedUser(req);
    if (!caller) return json({ error: 'Non authentifié' }, 401, cors);
    if (!(await isAdminUser(caller.id))) return json({ error: 'Réservé aux administrateurs' }, 403, cors);

    const url = Deno.env.get('SUPABASE_URL')!;
    const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

    // Trace écrite AVANT l'opération : sans trace, pas d'opération.
    const audit = async (action: string, targetId: string) => {
      const { error } = await admin.from('rgpd_audit_logs').insert({
        action,
        // Pas de user_id : la trace doit survivre à l'effacement du compte concerné.
        details: { by_admin: caller.id, target_id: targetId },
      });
      if (error) throw error;
    };

    const body = await req.json().catch(() => ({}));

    switch (body?.action) {
      case 'search': {
        const email = String(body.email ?? '').trim().toLowerCase();
        if (!email) throw new OpError('Email requis');
        const user = (await listAllUsers(admin)).find((u) => u.email?.toLowerCase() === email);
        return json({ user: user ? await summary(admin, user) : null }, 200, cors);
      }

      case 'export': {
        const user = await getTarget(admin, body.user_id);
        await audit('ADMIN_DATA_EXPORT', user.id);
        return json(await buildUserExport(admin, user), 200, cors);
      }

      case 'deactivate': {
        const user = await getTarget(admin, body.user_id);
        await assertNotAdmin(admin, user.id);
        if (!deactivatedAt(user)) {
          await audit('ADMIN_DEACTIVATE', user.id);
          const { error } = await admin.auth.admin.updateUserById(user.id, {
            ban_duration: FOREVER,
            app_metadata: { gdpr_deactivated_at: new Date().toISOString() },
          });
          if (error) throw error;
        }
        return json({ user: await summary(admin, await getTarget(admin, user.id)) }, 200, cors);
      }

      case 'reactivate': {
        const user = await getTarget(admin, body.user_id);
        if (deactivatedAt(user)) {
          await audit('ADMIN_REACTIVATE', user.id);
          const { error } = await admin.auth.admin.updateUserById(user.id, {
            ban_duration: 'none',
            app_metadata: { gdpr_deactivated_at: null },
          });
          if (error) throw error;
        }
        return json({ user: await summary(admin, await getTarget(admin, user.id)) }, 200, cors);
      }

      case 'purge_preview': {
        const users = await listAllUsers(admin);
        return json({
          retention_days: RETENTION_DAYS,
          deactivated: users.filter((u) => deactivatedAt(u)).length,
          purgeable: users.filter(isPurgeable).map((u) => ({ id: u.id, email: u.email, deactivated_at: deactivatedAt(u) })),
        }, 200, cors);
      }

      case 'purge': {
        // Seuls les comptes que l'administrateur a vus et confirmés sont effacés, et chacun est revérifié.
        const ids = Array.isArray(body.user_ids) ? [...new Set(body.user_ids)].slice(0, MAX_PURGE) : [];
        if (ids.length === 0) throw new OpError('Aucun compte à effacer');

        // delete_user_completely contrôle elle-même que l'appelant est administrateur : on l'appelle avec son jeton.
        const asCaller = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, {
          global: { headers: { Authorization: req.headers.get('Authorization')! } },
          auth: { persistSession: false },
        });

        const purged: string[] = [];
        const failed: string[] = [];
        for (const id of ids) {
          try {
            const user = await getTarget(admin, id);
            if (!isPurgeable(user)) throw new Error(`délai de ${RETENTION_DAYS} jours non écoulé`);
            await assertNotAdmin(admin, user.id);
            await audit('ADMIN_PURGE', user.id);
            await removeFiles(admin, user.id);
            const { error } = await asCaller.rpc('delete_user_completely', { target_user_id: user.id });
            if (error) throw error;
            purged.push(user.id);
          } catch (err) {
            console.error('[gdpr-ops] purge failed', id, err);
            failed.push(String(id));
          }
        }
        return json({ purged, failed }, 200, cors);
      }

      default:
        throw new OpError('Action inconnue');
    }
  } catch (err) {
    if (err instanceof OpError) return json({ error: err.message }, err.status, cors);
    console.error('[gdpr-ops] error:', err);
    return json({ error: 'Opération impossible pour le moment' }, 500, cors);
  }
});
