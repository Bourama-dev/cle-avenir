-- delete_user_completely ne pouvait JAMAIS aboutir : elle supprimait dans des tables/colonnes qui
-- n'existent pas (gdpr_consents, gdpr_requests, gdpr_logs, gdpr_policies, gdpr_cookie_preferences,
-- user_plans, user_profiles_extended, audit_logs.actor_id) -> erreur "relation/column does not exist"
-- à chaque appel. Elle oubliait aussi 5 tables liées à profiles par une clé étrangère sans CASCADE
-- (consent_logs, job_applications, monthly_reports, personalized_plans, plans_personnalises).
--
-- Nouvelle version : même contrôle d'autorisation (soi-même ou admin), puis
--  1) suppression dynamique dans TOUTE table publique ayant une colonne uuid user_id (robuste aux tables ajoutées/retirées),
--  2) suppression des colonnes "propriétaire" spécifiques qui existent réellement,
--  3) profil puis compte auth.
CREATE OR REPLACE FUNCTION public.delete_user_completely(target_user_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
  r record;
BEGIN
  IF target_user_id IS NULL THEN
    RAISE EXCEPTION 'target_user_id cannot be null';
  END IF;
  IF auth.uid() IS NULL OR (auth.uid() != target_user_id AND NOT public.is_admin()) THEN
    RAISE EXCEPTION 'not authorized';
  END IF;

  -- 1) Toutes les tables publiques avec une colonne uuid user_id (hors profiles).
  FOR r IN
    SELECT c.table_name
    FROM information_schema.columns c
    JOIN information_schema.tables t
      ON t.table_schema = c.table_schema AND t.table_name = c.table_name AND t.table_type = 'BASE TABLE'
    WHERE c.table_schema = 'public' AND c.column_name = 'user_id' AND c.data_type = 'uuid'
      AND c.table_name <> 'profiles'
  LOOP
    EXECUTE format('DELETE FROM public.%I WHERE user_id = $1', r.table_name) USING target_user_id;
  END LOOP;

  -- 2) Autres colonnes qui désignent l'utilisateur.
  DELETE FROM public.job_applications WHERE candidate_id = target_user_id;
  DELETE FROM public.direct_messages WHERE receiver_id = target_user_id OR sender_id = target_user_id;
  DELETE FROM public.authorized_emails WHERE added_by = target_user_id;
  DELETE FROM public.content_items WHERE author_id = target_user_id;
  DELETE FROM public.wiki_pages WHERE author_id = target_user_id;
  DELETE FROM public.weekly_reports WHERE admin_id = target_user_id;
  DELETE FROM public.establishment_code_history WHERE created_by = target_user_id;
  DELETE FROM public.establishment_password_history WHERE created_by = target_user_id;
  DELETE FROM public.launch_checklist WHERE completed_by = target_user_id;
  DELETE FROM public.operational_tasks WHERE assigned_to = target_user_id;
  DELETE FROM public.qa_issues WHERE assigned_to = target_user_id;
  DELETE FROM public.test_runs WHERE executed_by = target_user_id;

  -- 3) Profil, puis compte auth (sessions, identités... en cascade).
  DELETE FROM public.profiles WHERE id = target_user_id;
  DELETE FROM auth.users WHERE id = target_user_id;
END;
$function$;
