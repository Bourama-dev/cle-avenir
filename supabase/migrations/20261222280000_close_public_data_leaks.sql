-- Audit n°3 : données personnelles / sensibles lisibles sans compte, et fonction d'énumération d'e-mails.

-- 1) test_metier_feedback : la policy « Public can read test feedback » exposait user_id + commentaire à tout le monde.
--    Les statistiques publiques passent par une vue sans user_id (même schéma que feedback_public) ;
--    la table n'est plus lisible que par son propriétaire (policy « Users can manage own test feedback »).
CREATE OR REPLACE VIEW public.test_metier_feedback_public AS
  SELECT id, metier_code, helpful, accuracy, chosen, comment, created_at
  FROM public.test_metier_feedback;
GRANT SELECT ON public.test_metier_feedback_public TO anon, authenticated;
DROP POLICY IF EXISTS "Public can read test feedback" ON public.test_metier_feedback;
REVOKE ALL ON public.test_metier_feedback FROM anon;
REVOKE TRUNCATE, REFERENCES, TRIGGER ON public.test_metier_feedback FROM authenticated;

-- 2) organizations : user_id + SIRET lisibles par tous. Seul le propriétaire lit/écrit (policy déjà en place).
DROP POLICY IF EXISTS "Public can view organizations." ON public.organizations;
REVOKE ALL ON public.organizations FROM anon;

-- 3) educational_institutions : l'annuaire reste public, mais plus les colonnes internes
--    (code d'accès établissement, date du code, nom du directeur, e-mail de contact, compteurs).
--    Les utilisateurs connectés (dont les admins) gardent l'accès complet.
REVOKE SELECT ON public.educational_institutions FROM anon;
GRANT SELECT (id, uai, name, type, status, address, city, postal_code, department_code, academy_code, region,
              latitude, longitude, phone, email, website, created_at, updated_at, sector, student_count,
              description, logo_url, deleted_at, programs, paused_at)
  ON public.educational_institutions TO anon;

-- La vérification d'un code d'établissement à l'inscription passe par une fonction qui ne renvoie
-- jamais le code lui-même (même règle de correspondance qu'avant : code OU UAI).
CREATE OR REPLACE FUNCTION public.verify_establishment_code(p_code text)
RETURNS TABLE (id uuid, name text, city text, uai text)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $$
  SELECT ei.id, ei.name, ei.city, ei.uai
  FROM public.educational_institutions ei
  WHERE p_code ~ '^[A-Z0-9-]{3,20}$'
    AND (ei.code = p_code OR ei.uai = p_code)
    AND ei.deleted_at IS NULL
    AND ei.paused_at IS NULL
  LIMIT 1;
$$;
REVOKE ALL ON FUNCTION public.verify_establishment_code(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.verify_establishment_code(text) TO anon, authenticated;

-- 4) check_registration_eligibility : n'importe qui pouvait tester si un e-mail est dans la liste autorisée
--    du personnel d'établissement. Aucune page ne l'appelle.
REVOKE EXECUTE ON FUNCTION public.check_registration_eligibility(text) FROM PUBLIC, anon, authenticated;
