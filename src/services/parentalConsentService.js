import { supabase } from '@/lib/customSupabaseClient';

export const ParentalConsentService = {
  /** Envoie la demande au parent. Lève une Error au message affichable si l'email n'est pas parti. */
  async send(parentEmail) {
    const { error } = await supabase.functions.invoke('send-parental-consent', { body: { parent_email: parentEmail } });
    if (error) {
      const details = await error.context?.json?.().catch(() => null);
      throw new Error(details?.message || "L'email n'a pas pu être envoyé. Réessayez dans quelques minutes.");
    }
  },

  /** Côté parent : { first_name, status } ou null si le lien n'existe pas. */
  async get(token) {
    const { data, error } = await supabase.rpc('get_parental_consent', { p_token: token });
    if (error?.code === '22P02') return null; // le lien n'a pas la forme attendue
    if (error) throw error;
    return data;
  },

  /** Côté parent : enregistre la réponse et renvoie l'état réel de la demande. */
  async decide(token, decision) {
    const { data, error } = await supabase.rpc('decide_parental_consent', { p_token: token, p_decision: decision });
    if (error) throw error;
    return data;
  },
};
