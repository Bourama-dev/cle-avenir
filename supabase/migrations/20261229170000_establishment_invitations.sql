-- Rattachement à un établissement : l'UAI (public) et le code interne ne suffisent plus.
-- L'élève saisit un code d'invitation secret, créé par l'équipe de l'établissement,
-- limité en nombre d'élèves et dans le temps, et révocable.
-- Les rattachements existants sont conservés.

CREATE TABLE IF NOT EXISTS public.establishment_invitations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  establishment_id uuid NOT NULL REFERENCES public.educational_institutions(id) ON DELETE CASCADE,
  code text NOT NULL UNIQUE,
  label text,
  max_uses integer NOT NULL CHECK (max_uses BETWEEN 1 AND 500),
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz,
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS establishment_invitations_establishment_idx
  ON public.establishment_invitations (establishment_id, created_at DESC);

-- Un élève ne compte qu'une fois par code, même s'il se détache puis revient.
CREATE TABLE IF NOT EXISTS public.establishment_invitation_uses (
  invitation_id uuid NOT NULL REFERENCES public.establishment_invitations(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  used_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (invitation_id, user_id)
);

-- Aucun accès direct : tout passe par les fonctions ci-dessous.
ALTER TABLE public.establishment_invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.establishment_invitation_uses ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.establishment_invitations, public.establishment_invitation_uses FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.create_establishment_invitation(
  p_establishment_id uuid, p_max_uses integer DEFAULT 40, p_valid_days integer DEFAULT 30, p_label text DEFAULT NULL
) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public', 'pg_temp'
AS $$
DECLARE
  -- 32 caractères sans ambiguïté (ni I, O, 0, 1) : 10 tirages, soit 50 bits.
  v_alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  v_random bytea := decode(replace(gen_random_uuid()::text, '-', ''), 'hex');
  v_code text := '';
  v_byte integer;
BEGIN
  IF NOT (public.is_establishment_admin(p_establishment_id) OR public.is_admin()) THEN
    RAISE EXCEPTION 'not authorized' USING ERRCODE = '42501';
  END IF;
  IF p_max_uses IS NULL OR p_max_uses NOT BETWEEN 1 AND 500 OR p_valid_days IS NULL OR p_valid_days NOT BETWEEN 1 AND 365 THEN
    RAISE EXCEPTION 'invalid invitation' USING ERRCODE = '22023';
  END IF;

  -- Octets 6 et 8 d'un UUID v4 partiellement fixes : on ne les utilise pas.
  FOREACH v_byte IN ARRAY ARRAY[0, 1, 2, 3, 4, 10, 11, 12, 13, 14] LOOP
    v_code := v_code || substr(v_alphabet, (get_byte(v_random, v_byte) & 31) + 1, 1);
  END LOOP;
  v_code := left(v_code, 5) || '-' || right(v_code, 5);

  INSERT INTO public.establishment_invitations (establishment_id, code, label, max_uses, expires_at, created_by)
  VALUES (p_establishment_id, v_code, NULLIF(left(trim(p_label), 80), ''), p_max_uses, now() + make_interval(days => p_valid_days), auth.uid());
  RETURN v_code;
END;
$$;

CREATE OR REPLACE FUNCTION public.list_establishment_invitations(p_establishment_id uuid)
RETURNS TABLE (id uuid, code text, label text, max_uses integer, uses bigint, expires_at timestamptz, revoked_at timestamptz, created_at timestamptz)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public', 'pg_temp'
AS $$
BEGIN
  IF NOT (public.is_establishment_admin(p_establishment_id) OR public.is_admin()) THEN
    RAISE EXCEPTION 'not authorized' USING ERRCODE = '42501';
  END IF;
  RETURN QUERY
  SELECT i.id, i.code, i.label, i.max_uses,
    (SELECT count(*) FROM public.establishment_invitation_uses u WHERE u.invitation_id = i.id),
    i.expires_at, i.revoked_at, i.created_at
  FROM public.establishment_invitations i
  WHERE i.establishment_id = p_establishment_id
  ORDER BY i.created_at DESC
  LIMIT 50;
END;
$$;

CREATE OR REPLACE FUNCTION public.revoke_establishment_invitation(p_invitation_id uuid)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public', 'pg_temp'
AS $$
DECLARE
  v_establishment uuid;
BEGIN
  SELECT establishment_id INTO v_establishment FROM public.establishment_invitations WHERE id = p_invitation_id;
  IF v_establishment IS NULL OR NOT (public.is_establishment_admin(v_establishment) OR public.is_admin()) THEN
    RAISE EXCEPTION 'not authorized' USING ERRCODE = '42501';
  END IF;
  UPDATE public.establishment_invitations SET revoked_at = COALESCE(revoked_at, now()) WHERE id = p_invitation_id;
END;
$$;

-- Invitation utilisable par cet utilisateur (ou par un nouvel inscrit si p_user_id est nul). Usage interne.
CREATE OR REPLACE FUNCTION public.find_establishment_invitation(p_code text, p_user_id uuid)
RETURNS uuid
LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public', 'pg_temp'
AS $$
  SELECT i.id
  FROM public.establishment_invitations i
  JOIN public.educational_institutions ei ON ei.id = i.establishment_id
  WHERE replace(i.code, '-', '') = regexp_replace(upper(p_code), '[^A-Z0-9]', '', 'g')
    AND i.revoked_at IS NULL
    AND i.expires_at > now()
    AND ei.deleted_at IS NULL AND ei.paused_at IS NULL AND COALESCE(ei.status, 'active') = 'active'
    AND (
      (SELECT count(*) FROM public.establishment_invitation_uses u WHERE u.invitation_id = i.id) < i.max_uses
      OR EXISTS (SELECT 1 FROM public.establishment_invitation_uses u WHERE u.invitation_id = i.id AND u.user_id = p_user_id)
    )
  LIMIT 1;
$$;
REVOKE ALL ON FUNCTION public.find_establishment_invitation(text, uuid) FROM PUBLIC, anon, authenticated;

-- Vérification à l'inscription : même signature qu'avant, mais seules les invitations valides répondent.
CREATE OR REPLACE FUNCTION public.verify_establishment_code(p_code text)
RETURNS TABLE (id uuid, name text, city text, uai text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public', 'pg_temp'
AS $$
  SELECT ei.id, ei.name, ei.city, ei.uai
  FROM public.establishment_invitations i
  JOIN public.educational_institutions ei ON ei.id = i.establishment_id
  WHERE i.id = public.find_establishment_invitation(p_code, auth.uid());
$$;

CREATE OR REPLACE FUNCTION public.resolve_profile_establishment()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public', 'pg_temp'
AS $$
DECLARE
  v_code text;
  v_invitation uuid;
  v_est public.educational_institutions%ROWTYPE;
  v_trusted boolean := auth.uid() IS NULL OR public.is_admin();
BEGIN
  IF TG_OP = 'UPDATE' AND NEW.institution_code IS NOT DISTINCT FROM OLD.institution_code THEN
    -- The link itself can't be edited directly by the user.
    IF NOT v_trusted THEN
      NEW.establishment_id := OLD.establishment_id;
      NEW.institution_id := OLD.institution_id;
      NEW.institution_name := OLD.institution_name;
    END IF;
    RETURN NEW;
  END IF;

  -- Profile created at signup: the code entered in the form is kept in the
  -- auth metadata (the profile can't be updated before email confirmation).
  IF TG_OP = 'INSERT' AND NEW.institution_code IS NULL THEN
    SELECT u.raw_user_meta_data ->> 'establishment_code' INTO NEW.institution_code
    FROM auth.users u WHERE u.id = NEW.id;
  END IF;

  v_code := upper(trim(COALESCE(NEW.institution_code, '')));

  IF v_code = '' THEN
    IF TG_OP = 'UPDATE' OR NOT v_trusted THEN
      NEW.institution_code := NULL;
      NEW.establishment_id := NULL;
      NEW.institution_id := NULL;
      NEW.institution_name := NULL;
    END IF;
    RETURN NEW;
  END IF;

  -- Une seule transaction à la fois compte une place pour un même code.
  PERFORM 1 FROM public.establishment_invitations i
  WHERE replace(i.code, '-', '') = regexp_replace(v_code, '[^A-Z0-9]', '', 'g')
  FOR UPDATE;
  v_invitation := public.find_establishment_invitation(v_code, NEW.id);

  IF v_invitation IS NOT NULL THEN
    SELECT ei.* INTO v_est
    FROM public.establishment_invitations i JOIN public.educational_institutions ei ON ei.id = i.establishment_id
    WHERE i.id = v_invitation;
    INSERT INTO public.establishment_invitation_uses (invitation_id, user_id)
    VALUES (v_invitation, NEW.id) ON CONFLICT DO NOTHING;
    NEW.institution_code := v_code;
    NEW.establishment_id := v_est.id;
    NEW.institution_id := v_est.id;
    NEW.institution_name := v_est.name;
  ELSE
    NEW.establishment_id := NULL;
    NEW.institution_id := NULL;
    NEW.institution_name := NULL;
  END IF;
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.create_establishment_invitation(uuid, integer, integer, text) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.list_establishment_invitations(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.revoke_establishment_invitation(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.create_establishment_invitation(uuid, integer, integer, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.list_establishment_invitations(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.revoke_establishment_invitation(uuid) TO authenticated;

-- Colonnes internes d'un établissement (code, contacts, compteurs) : administrateurs et équipe de l'établissement.
-- La fermeture des colonnes elle-même est dans 20261229180000, à appliquer une fois le site mis à jour.
CREATE OR REPLACE FUNCTION public.get_establishments_private(p_ids uuid[])
RETURNS TABLE (id uuid, code text, director_name text, contact_email text, email_count integer, last_access timestamptz, code_updated_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public', 'pg_temp'
AS $$
  SELECT ei.id, ei.code::text, ei.director_name, ei.contact_email, ei.email_count, ei.last_access, ei.code_updated_at
  FROM public.educational_institutions ei
  WHERE ei.id = ANY (p_ids) AND (public.is_admin() OR public.is_establishment_admin(ei.id));
$$;
REVOKE ALL ON FUNCTION public.get_establishments_private(uuid[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_establishments_private(uuid[]) TO authenticated;
