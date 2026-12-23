-- Alerte email à chaque nouvelle demande RGPD (fonction notify-privacy-request).
-- Seul l'identifiant est transmis. L'appel est asynchrone et un échec n'empêche jamais le dépôt de la demande.
CREATE OR REPLACE FUNCTION public.notify_privacy_request()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  PERFORM net.http_post(
    url := 'https://dppalhbzyglfesbiozsr.supabase.co/functions/v1/notify-privacy-request',
    body := jsonb_build_object('id', NEW.id),
    headers := '{"Content-Type": "application/json"}'::jsonb
  );
  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RAISE WARNING 'notify_privacy_request: %', SQLERRM;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.notify_privacy_request() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS notify_privacy_request ON public.support_requests;
CREATE TRIGGER notify_privacy_request
  AFTER INSERT ON public.support_requests
  FOR EACH ROW WHEN (NEW.type LIKE 'rgpd\_%')
  EXECUTE FUNCTION public.notify_privacy_request();
