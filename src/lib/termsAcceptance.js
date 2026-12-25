import { supabase } from '@/lib/customSupabaseClient';

/** Versions écrites dans /terms et /privacy, utilisées tant qu'aucun texte n'est publié en base. */
export const TERMS_VERSION = '3.1';
export const PRIVACY_VERSION = '2.1';

/** Versions que l'utilisateur peut lire en ce moment (un texte publié en base remplace la page). */
export const currentLegalVersions = async () => {
  const { data } = await supabase
    .from('legal_documents')
    .select('slug, version')
    .in('slug', ['cgu', 'confidentialite'])
    .eq('is_active', true);
  const published = (slug) => data?.find((doc) => doc.slug === slug)?.version;
  return {
    terms_version: String(published('cgu') || TERMS_VERSION),
    privacy_version: String(published('confidentialite') || PRIVACY_VERSION),
  };
};

/** true ou false ; undefined si la réponse n'a pas pu être lue (on ne bloque alors personne). */
export const hasAcceptedTerms = async (userId) => {
  const { data, error } = await supabase
    .from('consent_logs')
    .select('id')
    .eq('user_id', userId)
    .eq('consent_type', 'terms_acceptance')
    .eq('agreed', true)
    .limit(1);
  return error || !data ? undefined : data.length > 0;
};

/**
 * Garde la preuve de l'accord dans consent_logs : la date est celle de la base,
 * et l'utilisateur ne peut ni modifier ni supprimer la ligne.
 */
export const recordTermsAcceptance = async (userId, versions, method) => {
  const save = () => supabase.from('consent_logs').insert({
    user_id: userId,
    consent_type: 'terms_acceptance',
    agreed: true,
    preferences: { ...versions, method },
  });
  const { error } = await save();
  return error ? save() : { error: null };
};
