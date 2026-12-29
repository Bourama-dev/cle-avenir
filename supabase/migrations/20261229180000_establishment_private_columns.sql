-- À APPLIQUER APRÈS la mise en ligne du site : l'ancienne version de l'administration lit encore ces colonnes.
--
-- Un compte connecté ne lit plus le code interne, le directeur, l'e-mail de contact ni les compteurs
-- des établissements. Mêmes colonnes publiques que pour un visiteur (migration 20261222280000).
-- Administrateurs et équipe de l'établissement passent par get_establishments_private().
REVOKE SELECT ON public.educational_institutions FROM authenticated;
GRANT SELECT (id, uai, name, type, status, address, city, postal_code, department_code, academy_code, region,
              latitude, longitude, phone, email, website, created_at, updated_at, sector, student_count,
              description, logo_url, deleted_at, programs, paused_at)
  ON public.educational_institutions TO authenticated;
