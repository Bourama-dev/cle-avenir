-- Demandes RGPD : elles sont enregistrées dans support_requests avec un type "rgpd_…".
--
-- 1) Aucune règle UPDATE n'existait : un administrateur ne pouvait changer aucun statut
--    (demandes RGPD comme tickets de support), et l'échec était silencieux.
-- 2) La règle INSERT acceptait tout : on pouvait déposer une demande au nom d'un autre compte.
--    Une demande RGPD doit désormais venir du compte connecté, avec son email de connexion.
--    Les messages de support sans compte restent possibles.

DROP POLICY IF EXISTS "Admins can update support requests" ON public.support_requests;
CREATE POLICY "Admins can update support requests" ON public.support_requests
  FOR UPDATE TO authenticated
  USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Users can insert support requests" ON public.support_requests;
CREATE POLICY "Users can insert support requests" ON public.support_requests
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    (user_id IS NULL OR user_id = (SELECT auth.uid()))
    AND (
      coalesce(type, '') NOT LIKE 'rgpd\_%'
      OR (
        user_id = (SELECT auth.uid())
        AND lower(email) = lower((SELECT auth.jwt()) ->> 'email')
        AND status = 'new'
      )
    )
  );
