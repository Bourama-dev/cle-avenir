import { useEffect, useState } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { useAuth } from '@/contexts/SupabaseAuthContext';

const DIMS = ['R', 'I', 'A', 'S', 'E', 'C'];

/** Profil { R, I, A, S, E, C } en nombres, ou null s'il est absent ou vide. */
const lireProfil = (brut) => {
  if (!brut || typeof brut !== 'object') return null;
  const profil = Object.fromEntries(DIMS.map((d) => [d, Math.max(0, Number(brut[d]) || 0)]));
  return DIMS.some((d) => profil[d] > 0) ? profil : null;
};

const lireLocal = (cle) => {
  try {
    return lireProfil(JSON.parse(localStorage.getItem(cle)));
  } catch {
    return null;
  }
};

/** Profil RIASEC d'un métier (table rome_metiers). */
export const useProfilMetier = (code) => {
  const [profil, setProfil] = useState(null);

  useEffect(() => {
    let actif = true;
    setProfil(null);
    if (code) {
      supabase.from('rome_metiers').select('riasec_profile').eq('code', code).maybeSingle()
        .then(({ data }) => { if (actif) setProfil(lireProfil(data?.riasec_profile)); });
    }
    return () => { actif = false; };
  }, [code]);

  return profil;
};

/**
 * Profil issu du dernier test de l'utilisateur.
 * Connecté : test enregistré sur son compte, sinon test en attente d'enregistrement.
 * Non connecté : dernier test passé sur cet appareil (`surAppareil`), qui peut être celui de quelqu'un d'autre.
 */
export const useProfilUtilisateur = () => {
  const { user, loading: authEnCours } = useAuth();
  const userId = user?.id;
  const [etat, setEtat] = useState({ chargement: true, profil: null, surAppareil: false });

  useEffect(() => {
    let actif = true;
    if (authEnCours) return undefined;

    if (!userId) {
      const profil = lireLocal('test_riasec_profile');
      setEtat({ chargement: false, profil, surAppareil: Boolean(profil) });
      return undefined;
    }

    setEtat({ chargement: true, profil: null, surAppareil: false });
    supabase.from('test_results').select('riasec_profile')
      .eq('user_id', userId)
      .not('riasec_profile', 'is', null)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!actif) return;
        const profil = lireProfil(data?.riasec_profile) ?? (error ? null : lireLocal('temp_test_scores'));
        setEtat({ chargement: false, profil, surAppareil: false, erreur: Boolean(error) });
      });
    return () => { actif = false; };
  }, [userId, authEnCours]);

  return etat;
};
