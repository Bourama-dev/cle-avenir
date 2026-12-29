import { supabase } from '@/lib/customSupabaseClient';

// Statistiques France Travail d'un métier. Le serveur les garde une semaine en base ;
// ici, on évite seulement que plusieurs blocs de la même fiche fassent la même demande.
const demandes = new Map();

const charger = (fonction, champ, romeCode) => {
  const cle = `${fonction}:${romeCode}`;
  if (!demandes.has(cle)) {
    const demande = supabase.functions
      .invoke(fonction, { body: { romeCode } })
      .then(({ data }) => data?.[champ] ?? null)
      .catch(() => null)
      .then((v) => {
        if (!v) demandes.delete(cle); // rien reçu : on réessaiera à la prochaine visite
        return v;
      });
    demandes.set(cle, demande);
  }
  return demandes.get(cle);
};

/** { tension, formationSpecifique, conditionsTravail, offres, salaires } ou null */
export const getMarcheTravail = (romeCode) => charger('get-marche-travail', 'marche', romeCode);

/** { taux, effectif, periode } ou null */
export const getAccesEmploi = (romeCode) => charger('get-sortants-formation', 'acces', romeCode);
