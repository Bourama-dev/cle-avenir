import { supabase } from '@/lib/customSupabaseClient';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Appelle une fonction serveur avec un délai maximum et une seconde tentative
 * en cas d'incident passager (réseau coupé, erreur 5xx). Les erreurs 4xx ne sont pas rejouées.
 * Lève une Error dont le message est lisible par l'utilisateur ; renvoie sinon les données.
 */
export async function invokeEdge(name, body, { retries = 1, timeoutMs = 25000 } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (attempt > 0) await wait(700 * attempt);
    let timer;
    try {
      const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('timeout')), timeoutMs);
      });
      const { data, error } = await Promise.race([supabase.functions.invoke(name, { body }), timeout]);
      if (error) throw error;
      if (data === null || data === undefined) throw new Error('empty_response');
      return data;
    } catch (err) {
      lastError = err;
      const status = err?.context?.status;
      if (status === 429) {
        throw new Error('Trop de recherches en peu de temps. Patientez une minute puis réessayez.');
      }
      if (status >= 400 && status < 500) break;
    } finally {
      clearTimeout(timer);
    }
  }
  console.error(`[${name}]`, lastError);
  throw new Error('Le service ne répond pas pour le moment. Veuillez réessayer.');
}
