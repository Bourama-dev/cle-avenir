-- delete_user_completely : la version précédente échouait (violation de clé étrangère) pour tout
-- utilisateur ayant des lignes dans consent_logs, job_applications, monthly_reports,
-- personalized_plans ou plans_personnalises (FK vers profiles sans ON DELETE CASCADE).
-- Ajoute ces 5 tables ; le reste de la fonction est inchangé (même contrôle d'autorisation).
CREATE OR REPLACE FUNCTION public.delete_user_completely(target_user_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
BEGIN
  IF target_user_id IS NULL THEN
    RAISE EXCEPTION 'target_user_id cannot be null';
  END IF;
  IF auth.uid() IS NULL OR (auth.uid() != target_user_id AND NOT public.is_admin()) THEN
    RAISE EXCEPTION 'not authorized';
  END IF;

  DELETE FROM public.action_plans WHERE user_id = target_user_id;
  DELETE FROM public.admin_users WHERE user_id = target_user_id;
  DELETE FROM public.audit_logs WHERE actor_id = target_user_id;
  DELETE FROM public.authorized_emails WHERE added_by = target_user_id;
  DELETE FROM public.bug_reports_settings WHERE user_id = target_user_id;
  DELETE FROM public.bug_reports WHERE user_id = target_user_id;
  DELETE FROM public.chat_sessions WHERE user_id = target_user_id;
  DELETE FROM public.cleo_action_plans WHERE user_id = target_user_id;
  DELETE FROM public.cleo_conversations WHERE user_id = target_user_id;
  DELETE FROM public.cleo_memories WHERE user_id = target_user_id;
  DELETE FROM public.content_items WHERE author_id = target_user_id;
  DELETE FROM public.conversation_history WHERE user_id = target_user_id;
  DELETE FROM public.direct_messages WHERE receiver_id = target_user_id OR sender_id = target_user_id;
  DELETE FROM public.error_logs WHERE user_id = target_user_id;
  DELETE FROM public.establishment_code_history WHERE created_by = target_user_id;
  DELETE FROM public.establishment_password_history WHERE created_by = target_user_id;
  DELETE FROM public.event_logs WHERE user_id = target_user_id;
  DELETE FROM public.feedback WHERE user_id = target_user_id;
  DELETE FROM public.game_analytics WHERE user_id = target_user_id;
  DELETE FROM public.game_sessions WHERE user_id = target_user_id;
  DELETE FROM public.gdpr_consents WHERE user_id = target_user_id;
  DELETE FROM public.gdpr_cookie_preferences WHERE user_id = target_user_id;
  DELETE FROM public.gdpr_logs WHERE user_id = target_user_id;
  DELETE FROM public.gdpr_policies WHERE created_by = target_user_id;
  DELETE FROM public.gdpr_requests WHERE user_id = target_user_id OR processed_by = target_user_id;
  DELETE FROM public.goals WHERE user_id = target_user_id;
  DELETE FROM public.launch_checklist WHERE completed_by = target_user_id;
  DELETE FROM public.match_results WHERE user_id = target_user_id;
  DELETE FROM public.notifications WHERE user_id = target_user_id;
  DELETE FROM public.operational_tasks WHERE assigned_to = target_user_id;
  DELETE FROM public.organizations WHERE user_id = target_user_id;
  DELETE FROM public.payment_history WHERE user_id = target_user_id;
  DELETE FROM public.qa_issues WHERE assigned_to = target_user_id;
  DELETE FROM public.saved_formations WHERE user_id = target_user_id;
  DELETE FROM public.saved_jobs WHERE user_id = target_user_id;
  DELETE FROM public.saved_metiers WHERE user_id = target_user_id;
  DELETE FROM public.sector_coverage WHERE user_id = target_user_id;
  DELETE FROM public.support_requests WHERE user_id = target_user_id;
  DELETE FROM public.test_metier_feedback WHERE user_id = target_user_id;
  DELETE FROM public.test_results WHERE user_id = target_user_id;
  DELETE FROM public.test_runs WHERE executed_by = target_user_id;
  DELETE FROM public.user_activities WHERE user_id = target_user_id;
  DELETE FROM public.user_answers WHERE user_id = target_user_id;
  DELETE FROM public.user_career_goals WHERE user_id = target_user_id;
  DELETE FROM public.user_cover_letters WHERE user_id = target_user_id;
  DELETE FROM public.user_cvs WHERE user_id = target_user_id;
  DELETE FROM public.user_events WHERE user_id = target_user_id;
  DELETE FROM public.user_games WHERE user_id = target_user_id;
  DELETE FROM public.user_gamification WHERE user_id = target_user_id;
  DELETE FROM public.user_plans WHERE user_id = target_user_id;
  DELETE FROM public.user_preferences WHERE user_id = target_user_id;
  DELETE FROM public.user_profiles_extended WHERE user_id = target_user_id;
  DELETE FROM public.user_profiles WHERE user_id = target_user_id;
  DELETE FROM public.user_progression WHERE user_id = target_user_id;
  DELETE FROM public.user_roles WHERE user_id = target_user_id;
  DELETE FROM public.user_skills_progress WHERE user_id = target_user_id;
  DELETE FROM public.user_skills WHERE user_id = target_user_id;
  DELETE FROM public.user_subscriptions WHERE user_id = target_user_id;
  DELETE FROM public.user_test_progress WHERE user_id = target_user_id;
  DELETE FROM public.user_test_results WHERE user_id = target_user_id;
  DELETE FROM public.weekly_reports WHERE admin_id = target_user_id;
  DELETE FROM public.wiki_pages WHERE author_id = target_user_id;
  DELETE FROM public.learning_paths WHERE user_id = target_user_id;
  DELETE FROM public.consent_logs WHERE user_id = target_user_id;
  DELETE FROM public.job_applications WHERE candidate_id = target_user_id;
  DELETE FROM public.monthly_reports WHERE user_id = target_user_id;
  DELETE FROM public.personalized_plans WHERE user_id = target_user_id;
  DELETE FROM public.plans_personnalises WHERE user_id = target_user_id;
  DELETE FROM public.profiles WHERE id = target_user_id;
  -- Supprime l'utilisateur auth (sessions, identités... en cascade)
  DELETE FROM auth.users WHERE id = target_user_id;
END;
$function$;
