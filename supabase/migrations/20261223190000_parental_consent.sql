-- Accord parental avant 15 ans (RGPD art. 8, loi Informatique et Libertés art. 45).
--
-- profiles.parental_consent_status : null (âge inconnu), not_required, required, pending, approved, rejected.
-- Ni ce statut ni une date de naissance déjà enregistrée ne sont modifiables par l'utilisateur lui-même.
-- Le parent répond par son lien, sans compte, au moyen des deux fonctions ci-dessous.

-- 1) Le statut découle de la date de naissance et de la réponse du parent.
-- Fonction volontairement SECURITY INVOKER : current_user distingue une écriture directe de l'utilisateur
-- d'une écriture faite par le serveur ou par decide_parental_consent.
CREATE OR REPLACE FUNCTION public.protect_parental_consent()
RETURNS trigger LANGUAGE plpgsql SET search_path = '' AS $$
DECLARE
  v_birth_changed boolean;
BEGIN
  IF current_user IN ('anon', 'authenticated') AND NOT public.is_admin() THEN
    IF TG_OP = 'INSERT' THEN
      NEW.parental_consent_status := NULL;
    ELSE
      NEW.parental_consent_status := OLD.parental_consent_status;
      IF OLD.date_of_birth IS NOT NULL THEN
        NEW.date_of_birth := OLD.date_of_birth;
      END IF;
    END IF;
  END IF;

  v_birth_changed := TG_OP = 'INSERT';
  IF TG_OP = 'UPDATE' THEN
    v_birth_changed := NEW.date_of_birth IS DISTINCT FROM OLD.date_of_birth;
  END IF;

  IF v_birth_changed AND NEW.date_of_birth IS NOT NULL THEN
    IF NEW.date_of_birth > current_date - interval '13 years' OR NEW.date_of_birth < date '1900-01-01' THEN
      RAISE EXCEPTION 'date_of_birth_invalid' USING ERRCODE = '22023';
    END IF;
    IF NEW.date_of_birth <= current_date - interval '15 years' THEN
      NEW.parental_consent_status := 'not_required';
    ELSIF NEW.parental_consent_status IS NULL OR NEW.parental_consent_status = 'not_required' THEN
      NEW.parental_consent_status := 'required';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS protect_parental_consent ON public.profiles;
CREATE TRIGGER protect_parental_consent
  BEFORE INSERT OR UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_parental_consent();

-- 2) Les demandes, et surtout le code du lien, ne sont plus accessibles depuis le navigateur.
DROP POLICY IF EXISTS "Users can create their own parental consent request" ON public.parental_consent_requests;
DROP POLICY IF EXISTS "Users can view their own parental consent request" ON public.parental_consent_requests;
REVOKE ALL ON public.parental_consent_requests FROM anon, authenticated;

-- 3) Ce que le parent voit avec son lien : le prénom de l'enfant et l'état de la demande.
CREATE OR REPLACE FUNCTION public.get_parental_consent(p_token uuid)
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT jsonb_build_object(
    'first_name', p.first_name,
    'status', CASE
      WHEN r.status IN ('approved', 'rejected') THEN r.status
      WHEN r.status = 'pending' AND r.expires_at > now() THEN 'pending'
      ELSE 'expired' END)
  FROM public.parental_consent_requests r
  LEFT JOIN public.profiles p ON p.id = r.user_id
  WHERE r.token = p_token;
$$;

-- 4) Réponse du parent. Un accord donné peut être retiré à tout moment avec le même lien (RGPD art. 7).
CREATE OR REPLACE FUNCTION public.decide_parental_consent(p_token uuid, p_decision text)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  r public.parental_consent_requests%ROWTYPE;
BEGIN
  IF p_decision IS NULL OR p_decision NOT IN ('approved', 'rejected') THEN
    RAISE EXCEPTION 'invalid_decision' USING ERRCODE = '22023';
  END IF;
  SELECT * INTO r FROM public.parental_consent_requests WHERE token = p_token FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'invalid_link' USING ERRCODE = 'P0002';
  END IF;

  IF NOT ((r.status = 'pending' AND r.expires_at > now()) OR (r.status = 'approved' AND p_decision = 'rejected')) THEN
    RETURN CASE WHEN r.status IN ('approved', 'rejected') THEN r.status ELSE 'expired' END;
  END IF;

  UPDATE public.parental_consent_requests SET status = p_decision, decided_at = now() WHERE id = r.id;
  UPDATE public.profiles SET parental_consent_status = p_decision WHERE id = r.user_id;
  RETURN p_decision;
END;
$$;

REVOKE ALL ON FUNCTION public.protect_parental_consent() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.get_parental_consent(uuid) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.decide_parental_consent(uuid, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_parental_consent(uuid) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.decide_parental_consent(uuid, text) TO anon, authenticated;
