import { supabase } from '@/lib/customSupabaseClient';

/** Appelle la fonction serveur gdpr-ops (administrateurs). Lève une Error au message affichable. */
async function run(action, params = {}) {
  const { data, error } = await supabase.functions.invoke('gdpr-ops', { body: { action, ...params } });
  if (error) {
    const details = await error.context?.json?.().catch(() => null);
    throw new Error(details?.error || 'Le service ne répond pas pour le moment. Veuillez réessayer.');
  }
  return data;
}

export const GdprService = {
  searchUser: async (email) => (await run('search', { email })).user,
  exportUser: (userId) => run('export', { user_id: userId }),
  deactivateUser: async (userId) => (await run('deactivate', { user_id: userId })).user,
  reactivateUser: async (userId) => (await run('reactivate', { user_id: userId })).user,
  previewPurge: () => run('purge_preview'),
  purge: (userIds) => run('purge', { user_ids: userIds }),
};
