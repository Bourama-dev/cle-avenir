-- L'alerte email couvre désormais aussi les messages de support, et plus seulement les demandes RGPD.
-- La fonction appelée (notify-privacy-request) choisit le texte selon le type et limite le nombre d'envois.
DROP TRIGGER IF EXISTS notify_privacy_request ON public.support_requests;
CREATE TRIGGER notify_privacy_request
  AFTER INSERT ON public.support_requests
  FOR EACH ROW EXECUTE FUNCTION public.notify_privacy_request();
