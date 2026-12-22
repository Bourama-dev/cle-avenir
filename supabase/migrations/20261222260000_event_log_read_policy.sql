-- event_log n'avait qu'une policy « Deny public access » (ALL, false) : personne ne pouvait la lire depuis
-- le navigateur, donc la page /admin/establishments/:id/logs affichait toujours « aucun log ».
-- On ajoute UNE policy de lecture seule :
--  * un admin du site lit tout ;
--  * un responsable/enseignant actif d'un établissement lit uniquement les lignes de CET établissement.
-- L'écriture reste interdite en direct (elle passe par la fonction log_event, SECURITY DEFINER).
DROP POLICY IF EXISTS "Read event_log (admin or establishment admin)" ON public.event_log;
CREATE POLICY "Read event_log (admin or establishment admin)"
  ON public.event_log
  FOR SELECT
  TO authenticated
  USING (
    public.is_admin()
    OR (school_id IS NOT NULL AND public.is_establishment_admin(school_id))
  );
