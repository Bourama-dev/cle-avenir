-- Suppression d'un compte : ce que la version du 22/12/2026 laissait en base.
--  - journal event_log (colonne actor_user_id, ou identifiant / email dans metadata) ;
--  - lignes retrouvées par l'email seul (messages de contact, rapports de bug, demandes d'assistance, abonnements...) ;
--  - références restantes (assigned_to, updated_by) ;
--  - fichiers : la fonction refuse d'effacer le compte tant qu'il reste un CV dans cv-uploads. Les fichiers
--    s'effacent par l'API Storage, ce que font delete-account et gdpr-ops juste avant l'appel.
-- Conservé volontairement : les paiements encaissés, détachés de la personne (pièces comptables, 10 ans,
-- art. L123-22 du code de commerce).

ALTER TABLE public.payment_history ALTER COLUMN user_id DROP NOT NULL;

CREATE OR REPLACE FUNCTION public.delete_user_completely(target_user_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
  r record;
  v_email text;
BEGIN
  IF target_user_id IS NULL THEN
    RAISE EXCEPTION 'target_user_id cannot be null';
  END IF;
  IF auth.uid() IS NULL OR (auth.uid() != target_user_id AND NOT public.is_admin()) THEN
    RAISE EXCEPTION 'not authorized';
  END IF;

  IF EXISTS (
    SELECT 1 FROM storage.objects
    WHERE bucket_id = 'cv-uploads' AND name LIKE target_user_id::text || '/%'
  ) THEN
    RAISE EXCEPTION 'files_remaining' USING HINT = 'Effacer les fichiers par l''API Storage avant le compte';
  END IF;

  -- Email confirmé uniquement : sinon, s'inscrire avec l'adresse d'un tiers permettrait d'effacer ses messages.
  SELECT lower(email) INTO v_email FROM auth.users WHERE id = target_user_id AND email_confirmed_at IS NOT NULL;

  UPDATE public.payment_history SET user_id = NULL, invoice_url = NULL
  WHERE user_id = target_user_id AND status = 'paid';

  -- Toute table publique ayant une colonne uuid user_id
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

  DELETE FROM public.event_log
  WHERE actor_user_id = target_user_id
    OR metadata::text LIKE '%' || target_user_id::text || '%'
    OR lower(metadata ->> 'email') = v_email;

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
  DELETE FROM public.audit_logs WHERE resource_id = target_user_id::text;

  -- Contenus qui appartiennent à d'autres ou au site : on retire seulement la référence
  UPDATE public.bug_reports SET assigned_to = NULL WHERE assigned_to = target_user_id;
  UPDATE public.cookie_policies SET updated_by = NULL WHERE updated_by = target_user_id;
  UPDATE public.rgpd_policies SET updated_by = NULL WHERE updated_by = target_user_id;

  -- Lignes sans identifiant de compte, retrouvées par l'email
  IF v_email IS NOT NULL THEN
    DELETE FROM public.bug_reports WHERE lower(user_email) = v_email OR lower(contact_email) = v_email;
    DELETE FROM public.support_requests WHERE lower(email) = v_email;
    DELETE FROM public.contact_messages WHERE lower(email) = v_email;
    DELETE FROM public.contacts WHERE lower(email) = v_email;
    DELETE FROM public.partnerships WHERE lower(email) = v_email;
    DELETE FROM public.subscriptions WHERE lower(user_email) = v_email;
    DELETE FROM public.authorized_emails WHERE lower(email) = v_email;
    DELETE FROM public.establishment_emails WHERE lower(email) = v_email;
    DELETE FROM public.admin_users WHERE lower(email) = v_email;
    DELETE FROM public.establishment_activity_logs WHERE lower(details ->> 'email') = v_email;
  END IF;

  DELETE FROM public.profiles WHERE id = target_user_id;
  DELETE FROM auth.users WHERE id = target_user_id;
END;
$function$;

REVOKE ALL ON FUNCTION public.delete_user_completely(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.delete_user_completely(uuid) TO authenticated;

-- Ancienne suppression, incomplète et plus appelée par le site
REVOKE ALL ON FUNCTION public.delete_user(uuid) FROM PUBLIC, anon, authenticated;
