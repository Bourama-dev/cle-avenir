import type { SupabaseClient } from '@supabase/supabase-js';

/** Fichiers rangés dans un dossier au nom de l'utilisateur. */
const FILE_BUCKETS = ['cv-uploads'];

async function removeFolder(admin: SupabaseClient, bucket: string, folder: string) {
  for (;;) {
    const { data, error } = await admin.storage.from(bucket).list(folder, { limit: 100 });
    if (error) throw error;
    if (!data?.length) return;
    // Un sous-dossier n'a pas d'identifiant : il disparaît une fois vidé.
    const files = data.filter((f) => f.id);
    for (const sub of data.filter((f) => !f.id)) await removeFolder(admin, bucket, `${folder}/${sub.name}`);
    if (!files.length) return;
    const { data: removed, error: rmError } = await admin.storage.from(bucket).remove(files.map((f) => `${folder}/${f.name}`));
    if (rmError) throw rmError;
    if (!removed?.length) throw new Error('fichiers non supprimés');
  }
}

/** Efface tous les fichiers d'un compte. À appeler avant delete_user_completely, qui refuse s'il en reste. */
export async function removeUserFiles(admin: SupabaseClient, userId: string) {
  for (const bucket of FILE_BUCKETS) await removeFolder(admin, bucket, userId);
}
