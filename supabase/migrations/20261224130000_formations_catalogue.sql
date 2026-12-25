-- Catalogue de formations de Cléo (table formations_enriched).
--  * avant le bac : ONISEP, « Idéo-Actions de formation initiale-Univers lycée » (licence ODbL) ;
--  * après le bac : ministère de l'Enseignement supérieur, « fr-esr-parcoursup » (Licence Ouverte).
-- Cette migration ne télécharge rien. Pour remplir ou mettre à jour le catalogue :
--     select public.formation_import_start();
--     select * from public.formation_import_status();
-- L'import avance ensuite tout seul, une vague par minute, et s'arrête à la fin.

ALTER TABLE public.formations_enriched
  ADD COLUMN IF NOT EXISTS source text,
  ADD COLUMN IF NOT EXISTS level text,
  ADD COLUMN IF NOT EXISTS department text,
  ADD COLUMN IF NOT EXISTS provider_url text,
  ADD COLUMN IF NOT EXISTS search_vec tsvector;

-- Texte sans accents, majuscules ni ponctuation (« Saint-Étienne » = « saint etienne »).
CREATE OR REPLACE FUNCTION public.formation_norm(v text)
RETURNS text LANGUAGE sql IMMUTABLE PARALLEL SAFE SET search_path = '' AS $$
  SELECT btrim(regexp_replace(
    lower(extensions.unaccent('extensions.unaccent'::regdictionary, coalesce(v, ''))), '[^a-z0-9+]+', ' ', 'g'));
$$;

-- Même chose pour les mots à indexer ou à chercher, avec le féminin ramené au masculin (infirmière = infirmier).
CREATE OR REPLACE FUNCTION public.formation_words(v text)
RETURNS text LANGUAGE sql IMMUTABLE PARALLEL SAFE SET search_path = '' AS $$
  SELECT regexp_replace(public.formation_norm(v), 'iere(s?)\M', 'ier\1', 'g');
$$;

CREATE OR REPLACE FUNCTION public.formation_index()
RETURNS trigger LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
  NEW.search_vec :=
    setweight(to_tsvector('pg_catalog.french', public.formation_words(NEW.title)), 'A') ||
    setweight(to_tsvector('pg_catalog.french', public.formation_words(array_to_string(NEW.tags, ' '))), 'B') ||
    setweight(to_tsvector('pg_catalog.french', public.formation_words(NEW.provider_name)), 'D');
  RETURN NEW;
END;
$$;
DROP TRIGGER IF EXISTS formation_index ON public.formations_enriched;
CREATE TRIGGER formation_index BEFORE INSERT OR UPDATE ON public.formations_enriched
  FOR EACH ROW EXECUTE FUNCTION public.formation_index();

CREATE INDEX IF NOT EXISTS idx_formations_search ON public.formations_enriched USING gin (search_vec);
CREATE INDEX IF NOT EXISTS idx_formations_city
  ON public.formations_enriched (public.formation_norm(location_city) text_pattern_ops);

-- ── Recherche utilisée par Cléo ─────────────────────────────────────────────
-- zone  : ville | departement | region | france (jusqu'où il a fallu élargir)
-- match : exact (tous les mots) | proche (une partie des mots)
CREATE OR REPLACE FUNCTION public.search_formations(
  p_query text, p_place text DEFAULT NULL, p_level text DEFAULT NULL, p_limit integer DEFAULT 6)
RETURNS TABLE (id text, title text, provider_name text, description text, cost numeric, duration text,
               level text, location_city text, department text, zone text, match text)
LANGUAGE plpgsql STABLE SET search_path = '' AS $$
DECLARE
  v_words text;
  v_all tsquery;
  v_any tsquery;
  v_query tsquery;
  v_place text := public.formation_norm(p_place);
  v_dep text;
  v_reg text;
  v_mode text;
  v_zone text;
BEGIN
  -- Mots trop généraux : ils feraient remonter n'importe quelle école.
  v_words := regexp_replace(public.formation_words(p_query),
    '\m(formations?|ecoles?|etudes?|metiers?|devenir|cursus|diplomes?|cours)\M', ' ', 'g');
  IF btrim(v_words) = '' THEN v_words := public.formation_words(p_query); END IF;
  v_all := plainto_tsquery('pg_catalog.french', v_words);
  IF numnode(v_all) = 0 THEN RETURN; END IF;
  v_any := replace(v_all::text, '&', '|')::tsquery;

  IF v_place <> '' THEN
    SELECT f.department, f.region INTO v_dep, v_reg FROM public.formations_enriched f
     WHERE f.is_active AND (public.formation_norm(f.location_city) = v_place
        OR public.formation_norm(f.location_city) LIKE v_place || ' %')
     GROUP BY 1, 2 ORDER BY count(*) DESC LIMIT 1;
    IF v_reg IS NULL THEN  -- pas une ville connue : département ou région ?
      SELECT f.department, f.region INTO v_dep, v_reg FROM public.formations_enriched f
       WHERE f.is_active AND public.formation_norm(f.department) = v_place LIMIT 1;
    END IF;
    IF v_reg IS NULL THEN
      SELECT f.region INTO v_reg FROM public.formations_enriched f
       WHERE f.is_active AND public.formation_norm(f.region) = v_place LIMIT 1;
    END IF;
  END IF;

  FOREACH v_mode IN ARRAY ARRAY['exact', 'proche'] LOOP
    v_query := CASE v_mode WHEN 'exact' THEN v_all ELSE v_any END;
    FOREACH v_zone IN ARRAY ARRAY['ville', 'departement', 'region', 'france'] LOOP
      CONTINUE WHEN v_zone <> 'france' AND v_reg IS NULL;
      CONTINUE WHEN v_zone = 'departement' AND v_dep IS NULL;
      RETURN QUERY
        SELECT f.id, f.title, f.provider_name, f.description, f.cost, f.duration,
               f.level, f.location_city, f.department, v_zone, v_mode
          FROM public.formations_enriched f
         WHERE f.is_active AND f.search_vec @@ v_query
           AND (nullif(p_level, '') IS NULL OR f.level = p_level)
           AND CASE v_zone
                 WHEN 'ville' THEN public.formation_norm(f.location_city) = v_place
                                OR public.formation_norm(f.location_city) LIKE v_place || ' %'
                 WHEN 'departement' THEN f.department = v_dep
                 WHEN 'region' THEN public.formation_norm(f.region) = public.formation_norm(v_reg)
                 ELSE true END
         ORDER BY ts_rank(f.search_vec, v_query) DESC, length(f.title), f.id
         LIMIT least(greatest(coalesce(p_limit, 6), 1), 20);
      IF FOUND THEN RETURN; END IF;
    END LOOP;
    EXIT WHEN v_any::text = v_all::text;
  END LOOP;
END;
$$;

-- ── Import ──────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.formation_import_jobs (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  source text NOT NULL CHECK (source IN ('onisep', 'parcoursup')),
  kind text NOT NULL CHECK (kind IN ('plan', 'page')),
  department text,
  start_at integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'done', 'failed')),
  tries integer NOT NULL DEFAULT 0,
  request_id bigint,
  sent_at timestamptz,
  received integer,  -- lignes reçues de la source
  kept integer,      -- lignes gardées dans le catalogue
  error text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.formation_import_jobs ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.formation_import_jobs FROM anon, authenticated;

-- « 0 euros en 2027 » → 0. Tout texte plus complexe (fourchette, conditions) → NULL.
CREATE OR REPLACE FUNCTION public.formation_cost(v text)
RETURNS numeric LANGUAGE sql IMMUTABLE SET search_path = '' AS $$
  SELECT replace(replace((regexp_match(btrim(v), '^(\d[\d ]{0,8}(?:[.,]\d{1,2})?) ?(?:€|euros?)(?: en \d{4})?$'))[1], ' ', ''), ',', '.')::numeric;
$$;

CREATE OR REPLACE FUNCTION public.formation_import_save_onisep(p_rows jsonb, p_department text)
RETURNS integer LANGUAGE plpgsql SET search_path = '' AS $$
DECLARE n integer;
BEGIN
  -- La source ignore en silence un filtre qu'elle ne connaît pas : on refuse la page plutôt que de mal classer.
  IF EXISTS (SELECT 1 FROM jsonb_array_elements(p_rows) r WHERE r->>'ens_departement' IS DISTINCT FROM p_department) THEN
    RAISE EXCEPTION 'filtre par département ignoré par la source';
  END IF;
  INSERT INTO public.formations_enriched AS f
    (id, source, title, provider_name, description, cost, duration, level, modality, tags, diplomas_obtained,
     provider_url, location_city, postal_code, department, region, location_lat, location_lng, is_active, updated_at)
  SELECT DISTINCT ON (r->>'action_de_formation_af_identifiant_onisep')
    'onisep_' || replace(r->>'action_de_formation_af_identifiant_onisep', '.', ''),
    'onisep',
    upper(left(r->>'formation_for_libelle', 1)) || substr(r->>'formation_for_libelle', 2),
    r->>'lieu_denseignement_ens_libelle',
    concat_ws(' ; ', 'Établissement ' || nullif(r->>'ens_statut', ''),
      nullif(r->>'af_modalites_scolarite', ''), 'frais de scolarité : ' || nullif(r->>'af_cout_scolarite', '')),
    public.formation_cost(r->>'af_cout_scolarite'),
    nullif(r->>'af_duree_cycle_standard', ''),
    CASE WHEN r->>'for_niveau_de_sortie' ILIKE 'CAP%' THEN 'CAP'
         WHEN r->>'for_niveau_de_sortie' ILIKE 'bac ou%' THEN 'BAC'
         ELSE upper(replace(substring(r->>'for_niveau_de_sortie' FROM '^bac ?\+ ?\d'), ' ', '')) END,
    nullif(r->>'af_modalites_scolarite', ''),
    (SELECT array_agg(DISTINCT btrim(t)) FROM regexp_split_to_table(
       concat_ws('|', r->>'for_type', r->>'for_indexation_domaine_web_onisep'), '[|/]') t WHERE btrim(t) <> ''),
    ARRAY[upper(left(r->>'formation_for_libelle', 1)) || substr(r->>'formation_for_libelle', 2)],
    coalesce(substring(r->>'af_page_web' FROM '^https?://\S+$'), substring(r->>'ens_site_web' FROM '^https?://\S+$'),
             r->>'for_url_et_id_onisep'),
    r->>'ens_commune', r->>'ens_code_postal', r->>'ens_departement', r->>'ens_region',
    (r->>'ens_latitude')::double precision, (r->>'ens_longitude')::double precision, true, clock_timestamp()
  FROM jsonb_array_elements(p_rows) r
  WHERE r->>'action_de_formation_af_identifiant_onisep' <> '' AND r->>'formation_for_libelle' <> ''
    -- Les classes de 2de et de 1re sont des étapes : le bac ou le CAP préparé figure déjà au catalogue.
    AND r->>'for_type' NOT ILIKE 'classe de 2de%' AND r->>'for_type' NOT ILIKE 'classe de 1re%'
  ON CONFLICT (id) DO UPDATE SET
    (source, title, provider_name, description, cost, duration, level, modality, tags, diplomas_obtained,
     provider_url, location_city, postal_code, department, region, location_lat, location_lng, is_active, updated_at)
  = (excluded.source, excluded.title, excluded.provider_name, excluded.description, excluded.cost, excluded.duration,
     excluded.level, excluded.modality, excluded.tags, excluded.diplomas_obtained, excluded.provider_url,
     excluded.location_city, excluded.postal_code, excluded.department, excluded.region,
     excluded.location_lat, excluded.location_lng, true, excluded.updated_at);
  GET DIAGNOSTICS n = ROW_COUNT;
  RETURN n;
END;
$$;

CREATE OR REPLACE FUNCTION public.formation_import_save_parcoursup(p_rows jsonb)
RETURNS integer LANGUAGE plpgsql SET search_path = '' AS $$
DECLARE n integer;
BEGIN
  INSERT INTO public.formations_enriched AS f
    (id, source, title, provider_name, description, level, tags, diplomas_obtained, provider_url,
     location_city, department, region, location_lat, location_lng, number_places, is_active, updated_at)
  SELECT DISTINCT ON (r->>'cod_aff_form')
    'psup_' || (r->>'cod_aff_form'), 'parcoursup', r->>'lib_for_voe_ins', r->>'g_ea_lib_vx',
    concat_ws(' ; ', 'Parcoursup, session ' || (r->>'session'), r->>'contrat_etab', r->>'select_form',
      (r->>'capa_fin') || ' places', 'taux d''accès ' || (r->>'taux_acces_ens') || ' %'),
    CASE WHEN r->>'lib_for_voe_ins' ~* 'bac ?\+ ?\d'
           THEN 'BAC+' || substring(r->>'lib_for_voe_ins' FROM '(?i)bac ?\+ ?(\d)')
         WHEN r->>'fili' ILIKE 'BTS%' OR r->>'fili' = 'CPGE' THEN 'BAC+2'
         WHEN r->>'fili' ILIKE 'BUT%' OR r->>'fili' ILIKE 'Licence%' OR r->>'fili' = 'IFSI' THEN 'BAC+3' END,
    array_remove(ARRAY[r->>'fili', r->>'form_lib_voe_acc', r->>'fil_lib_voe_acc', r->>'detail_forma'], NULL),
    ARRAY[r->>'lib_for_voe_ins'], r->>'lien_form_psup',
    r->>'ville_etab', r->>'dep_lib', r->>'region_etab_aff',
    (r->'g_olocalisation_des_formations'->>'lat')::double precision,
    (r->'g_olocalisation_des_formations'->>'lon')::double precision,
    (r->>'capa_fin')::numeric::integer, true, clock_timestamp()
  FROM jsonb_array_elements(p_rows) r
  WHERE r->>'cod_aff_form' <> '' AND r->>'lib_for_voe_ins' <> ''
  ON CONFLICT (id) DO UPDATE SET
    (source, title, provider_name, description, level, tags, diplomas_obtained, provider_url,
     location_city, department, region, location_lat, location_lng, number_places, is_active, updated_at)
  = (excluded.source, excluded.title, excluded.provider_name, excluded.description, excluded.level, excluded.tags,
     excluded.diplomas_obtained, excluded.provider_url, excluded.location_city, excluded.department, excluded.region,
     excluded.location_lat, excluded.location_lng, excluded.number_places, true, excluded.updated_at);
  GET DIAGNOSTICS n = ROW_COUNT;
  RETURN n;
END;
$$;

CREATE OR REPLACE FUNCTION public.formation_import_send(p_job bigint)
RETURNS void LANGUAGE plpgsql SET search_path = '' AS $$
DECLARE
  j public.formation_import_jobs;
  v_url text;
  v_params jsonb;
BEGIN
  SELECT * INTO j FROM public.formation_import_jobs WHERE id = p_job;
  IF j.source = 'onisep' THEN
    v_url := 'https://data.onisep.fr/api/v1/dataset/605340ddc19a9/search';
    v_params := CASE j.kind WHEN 'plan' THEN '{"size": "1"}'::jsonb
      ELSE jsonb_build_object('size', '1000', 'from', j.start_at::text, 'facet.ens_departement', j.department) END;
  ELSE
    v_url := 'https://data.enseignementsup-recherche.gouv.fr/api/explore/v2.1/catalog/datasets/fr-esr-parcoursup/'
      || CASE j.kind WHEN 'plan' THEN 'records' ELSE 'exports/json' END;
    v_params := CASE j.kind
      WHEN 'plan' THEN '{"select": "dep_lib, count(*) as n", "group_by": "dep_lib", "limit": "200"}'::jsonb
      ELSE jsonb_build_object(
        'where', CASE WHEN j.department IS NULL THEN 'dep_lib is null' ELSE format('dep_lib = "%s"', j.department) END,
        'select', 'session,contrat_etab,g_ea_lib_vx,dep_lib,region_etab_aff,ville_etab,lib_for_voe_ins,select_form,fili,'
          'form_lib_voe_acc,fil_lib_voe_acc,detail_forma,g_olocalisation_des_formations,capa_fin,cod_aff_form,'
          'lien_form_psup,taux_acces_ens') END;
  END IF;
  UPDATE public.formation_import_jobs
     SET status = 'sent', tries = tries + 1, sent_at = now(), error = NULL,
         request_id = net.http_get(url := v_url, params := v_params,
           headers := '{"Accept": "application/json"}'::jsonb, timeout_milliseconds := 60000)
   WHERE id = p_job;
END;
$$;

CREATE OR REPLACE FUNCTION public.formation_import_receive(p_job bigint, p_body jsonb)
RETURNS void LANGUAGE plpgsql SET search_path = '' AS $$
DECLARE
  j public.formation_import_jobs;
  v_rows jsonb;
  v_step integer;
  v_kept integer := 0;
BEGIN
  SELECT * INTO j FROM public.formation_import_jobs WHERE id = p_job;
  v_rows := CASE WHEN j.source = 'parcoursup' AND j.kind = 'page' THEN p_body ELSE p_body->'results' END;
  IF jsonb_typeof(v_rows) IS DISTINCT FROM 'array' THEN RAISE EXCEPTION 'réponse inattendue'; END IF;

  IF j.kind = 'plan' THEN
    IF j.source = 'onisep' THEN
      INSERT INTO public.formation_import_jobs (source, kind, department)
        SELECT 'onisep', 'page', d->>'key' FROM jsonb_array_elements(p_body->'facets'->'ens_departement') d;
      -- La liste des départements doit couvrir tout le jeu de données.
      IF (SELECT sum((d->>'doc_count')::integer) FROM jsonb_array_elements(p_body->'facets'->'ens_departement') d)
         < 0.98 * (p_body->>'total')::integer THEN
        RAISE EXCEPTION 'liste des départements incomplète';
      END IF;
    ELSE
      INSERT INTO public.formation_import_jobs (source, kind, department)
        SELECT 'parcoursup', 'page', d->>'dep_lib' FROM jsonb_array_elements(v_rows) d;
    END IF;
    IF NOT FOUND THEN RAISE EXCEPTION 'aucun département reçu'; END IF;
  ELSIF j.source = 'onisep' THEN
    v_kept := public.formation_import_save_onisep(v_rows, j.department);
    v_step := jsonb_array_length(v_rows);  -- la source peut plafonner la taille demandée
    IF j.start_at = 0 AND v_step > 0 THEN
      INSERT INTO public.formation_import_jobs (source, kind, department, start_at)
        SELECT 'onisep', 'page', j.department, s
          FROM generate_series(v_step, (p_body->>'total')::integer - 1, v_step) s;
    END IF;
  ELSE
    v_kept := public.formation_import_save_parcoursup(v_rows);
  END IF;
  UPDATE public.formation_import_jobs
     SET status = 'done', received = jsonb_array_length(v_rows), kept = v_kept WHERE id = p_job;
END;
$$;

CREATE OR REPLACE FUNCTION public.formation_import_tick(p_parallel integer DEFAULT 6)
RETURNS void LANGUAGE plpgsql SET search_path = '' AS $$
DECLARE
  r record;
  s text;
  v_run timestamptz;
BEGIN
  IF NOT pg_try_advisory_xact_lock(hashtext('formation_import')) THEN RETURN; END IF;

  FOR r IN SELECT j.id, j.tries, j.sent_at, h.id AS response, h.status_code, h.content, h.error_msg
             FROM public.formation_import_jobs j LEFT JOIN net._http_response h ON h.id = j.request_id
            WHERE j.status = 'sent' ORDER BY j.id LOOP
    CONTINUE WHEN r.response IS NULL AND r.sent_at > now() - interval '3 minutes';
    BEGIN
      IF r.status_code IS DISTINCT FROM 200 THEN
        RAISE EXCEPTION 'HTTP % %', r.status_code, coalesce(r.error_msg, left(r.content, 200));
      END IF;
      PERFORM public.formation_import_receive(r.id, r.content::jsonb);
    EXCEPTION WHEN OTHERS THEN
      UPDATE public.formation_import_jobs
         SET status = CASE WHEN r.tries >= 3 AND r.status_code IS DISTINCT FROM 429 THEN 'failed' ELSE 'pending' END,
             tries = CASE WHEN r.status_code = 429 THEN greatest(tries - 1, 0) ELSE tries END,
             error = SQLERRM WHERE id = r.id;
    END;
    DELETE FROM net._http_response WHERE id = r.response;
  END LOOP;

  -- Sans compte, ONISEP n'accepte que quelques requêtes par jour : une seule à la fois et, dès que la source
  -- dit « limite atteinte » (429), on la laisse tranquille 6 heures. L'import reprend seul où il en était.
  FOR r IN SELECT p.id FROM public.formation_import_jobs p WHERE p.status = 'pending'
              AND NOT EXISTS (SELECT 1 FROM public.formation_import_jobs q WHERE q.source = p.source
                AND q.error LIKE 'HTTP 429%' AND q.sent_at > now() - interval '6 hours')
              AND (p.source <> 'onisep' OR (
                NOT EXISTS (SELECT 1 FROM public.formation_import_jobs q WHERE q.source = 'onisep' AND q.status = 'sent')
                AND p.id = (SELECT q.id FROM public.formation_import_jobs q WHERE q.source = 'onisep' AND q.status = 'pending'
                             ORDER BY q.department IS DISTINCT FROM 'Loiret', q.start_at, q.id LIMIT 1)))
            ORDER BY p.id
            LIMIT greatest(0, p_parallel - (SELECT count(*) FROM public.formation_import_jobs WHERE status = 'sent')) LOOP
    PERFORM public.formation_import_send(r.id);
  END LOOP;

  IF EXISTS (SELECT 1 FROM public.formation_import_jobs WHERE status IN ('pending', 'sent')) THEN RETURN; END IF;

  -- Fin : une formation disparue de la source est masquée, mais seulement si l'import de cette source est complet.
  SELECT min(created_at) INTO v_run FROM public.formation_import_jobs;
  FOREACH s IN ARRAY ARRAY['onisep', 'parcoursup'] LOOP
    CONTINUE WHEN EXISTS (SELECT 1 FROM public.formation_import_jobs WHERE source = s AND status = 'failed')
      OR (SELECT count(*) FROM public.formations_enriched WHERE source = s AND updated_at >= v_run)
         < 0.95 * (SELECT coalesce(sum(kept), 0) FROM public.formation_import_jobs WHERE source = s);
    UPDATE public.formations_enriched SET is_active = false WHERE source = s AND is_active AND updated_at < v_run;
  END LOOP;
  PERFORM cron.unschedule(jobname) FROM cron.job WHERE jobname = 'formation-import';
END;
$$;

CREATE OR REPLACE FUNCTION public.formation_import_start()
RETURNS void LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
  IF EXISTS (SELECT 1 FROM public.formation_import_jobs WHERE status IN ('pending', 'sent')) THEN
    RAISE EXCEPTION 'Un import est déjà en cours.';
  END IF;
  DELETE FROM public.formation_import_jobs;
  INSERT INTO public.formation_import_jobs (source, kind) VALUES ('onisep', 'plan'), ('parcoursup', 'plan');
  PERFORM cron.schedule('formation-import', '* * * * *', 'select public.formation_import_tick()');
END;
$$;

CREATE OR REPLACE FUNCTION public.formation_import_status()
RETURNS TABLE (source text, pages bigint, faites bigint, en_echec bigint, recues bigint, gardees bigint,
               au_catalogue bigint, derniere_erreur text)
LANGUAGE sql STABLE SET search_path = '' AS $$
  SELECT j.source, count(*), count(*) FILTER (WHERE status = 'done'), count(*) FILTER (WHERE status = 'failed'),
         sum(received) FILTER (WHERE kind = 'page'), sum(kept),
         (SELECT count(*) FROM public.formations_enriched f WHERE f.source = j.source AND f.is_active), max(j.error)
    FROM public.formation_import_jobs j GROUP BY j.source;
$$;

-- Rien de tout cela n'est appelable depuis le site ; Cléo passe par la clé serveur.
DO $$
DECLARE f regprocedure;
BEGIN
  FOR f IN SELECT oid::regprocedure FROM pg_proc WHERE pronamespace = 'public'::regnamespace
            AND (proname LIKE 'formation\_import\_%' OR proname IN ('search_formations', 'formation_cost', 'formation_index')) LOOP
    EXECUTE format('REVOKE ALL ON FUNCTION %s FROM PUBLIC, anon, authenticated', f);
  END LOOP;
END;
$$;
GRANT EXECUTE ON FUNCTION public.search_formations(text, text, text, integer) TO service_role;
