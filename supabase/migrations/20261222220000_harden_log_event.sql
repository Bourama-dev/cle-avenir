-- log_event était exécutable par anon avec des paramètres entièrement choisis par l'appelant :
-- n'importe qui pouvait écrire de faux événements au nom d'un autre utilisateur (p_actor_user_id),
-- rattachés à n'importe quel établissement (p_school_id), avec des types et des métadonnées
-- arbitraires (taille illimitée). Les visiteurs anonymes doivent pouvoir journaliser (page_view,
-- échecs de connexion) : on garde donc l'accès anon, mais on ne fait plus confiance aux paramètres.
--  - l'acteur est TOUJOURS auth.uid() (NULL pour un visiteur), p_actor_user_id est ignoré ;
--  - p_school_id n'est retenu que pour un admin ou un responsable de cet établissement ;
--  - le type d'événement doit être de la forme [a-z0-9_.:-]{1,64}, sinon l'appel est ignoré ;
--  - les métadonnées sont limitées à 4 Ko (sinon remplacées par {"truncated": true}).
CREATE OR REPLACE FUNCTION public.log_event(
  p_event_type text,
  p_actor_user_id uuid DEFAULT NULL::uuid,
  p_school_id uuid DEFAULT NULL::uuid,
  p_metadata jsonb DEFAULT '{}'::jsonb
) RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_id uuid;
  v_school uuid := NULL;
  v_meta jsonb := COALESCE(p_metadata, '{}'::jsonb);
BEGIN
  IF p_event_type IS NULL OR p_event_type !~ '^[a-z0-9_.:-]{1,64}$' THEN
    RETURN NULL;
  END IF;

  IF p_school_id IS NOT NULL AND auth.uid() IS NOT NULL
     AND (public.is_admin() OR public.is_establishment_admin(p_school_id)) THEN
    v_school := p_school_id;
  END IF;

  IF octet_length(v_meta::text) > 4096 THEN
    v_meta := '{"truncated": true}'::jsonb;
  END IF;

  INSERT INTO public.event_log (event_type, actor_user_id, school_id, metadata)
  VALUES (p_event_type, auth.uid(), v_school, v_meta)
  RETURNING id INTO v_id;
  RETURN v_id;
END;
$function$;

-- Droits directs inutiles sur la table (la RLS "Deny public access" bloque déjà tout accès direct).
REVOKE ALL ON public.event_log FROM anon;
REVOKE TRUNCATE, DELETE, UPDATE, REFERENCES, TRIGGER ON public.event_log FROM authenticated;
