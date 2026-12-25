-- Tableau de bord établissement : données des graphiques.
-- Ajoute pour chaque élève la date du premier test, l'écart entre ses deux
-- premiers profils RIASEC et les grands domaines ROME de ses métiers recommandés.
-- Les champs existants sont inchangés.

CREATE OR REPLACE FUNCTION public.get_establishment_overview(p_establishment_id uuid)
RETURNS json
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $$
DECLARE
  v_result json;
BEGIN
  IF NOT (public.is_establishment_admin(p_establishment_id) OR public.is_admin()) THEN
    RAISE EXCEPTION 'not authorized' USING ERRCODE = '42501';
  END IF;

  WITH students AS (
    SELECT p.id, p.first_name, p.last_name, p.email, p.education_level, p.created_at
    FROM public.profiles p
    WHERE p.establishment_id = p_establishment_id
  ),
  tests AS (
    SELECT
      tr.user_id,
      count(*) AS n,
      min(tr.created_at) AS first_at,
      max(tr.created_at) AS last_at,
      (array_agg(tr.top_3_careers -> 0 ->> 'name' ORDER BY tr.created_at DESC)
        FILTER (WHERE jsonb_typeof(tr.top_3_careers) = 'array' AND jsonb_array_length(tr.top_3_careers) > 0))[1] AS top_career,
      (array_agg(tr.top_3_careers ORDER BY tr.created_at DESC)
        FILTER (WHERE jsonb_typeof(tr.top_3_careers) = 'array' AND jsonb_array_length(tr.top_3_careers) > 0))[1] AS careers,
      (array_agg(tr.riasec_profile ORDER BY tr.created_at DESC)
        FILTER (WHERE jsonb_typeof(tr.riasec_profile) = 'object'))[1] AS riasec
    FROM public.test_results tr
    JOIN students s ON s.id = tr.user_id
    GROUP BY tr.user_id
  ),
  tests_ranked AS (
    SELECT t.*, ranked.keys[1] AS riasec_top, ranked.scores[1] - ranked.scores[2] AS riasec_gap,
      (
        SELECT array_agg(DISTINCT left(c.value ->> 'code', 1))
        FROM jsonb_array_elements(t.careers) c
        WHERE c.value ->> 'code' ~ '^[A-N][0-9]{4}$'
      ) AS career_domains
    FROM tests t
    LEFT JOIN LATERAL (
      SELECT
        array_agg(r.key ORDER BY (r.value)::text::numeric DESC, r.key) AS keys,
        array_agg((r.value)::text::numeric ORDER BY (r.value)::text::numeric DESC, r.key) AS scores
      FROM jsonb_each(t.riasec) r
      WHERE jsonb_typeof(r.value) = 'number'
    ) ranked ON true
  )
  SELECT json_build_object(
    'establishment', (
      SELECT json_build_object('id', id, 'name', name, 'uai', uai, 'code', code, 'city', city, 'type', type)
      FROM public.educational_institutions WHERE id = p_establishment_id
    ),
    'stats', json_build_object(
      'students', (SELECT count(*) FROM students),
      'new_students_30d', (SELECT count(*) FROM students WHERE created_at > now() - interval '30 days'),
      'students_tested', (SELECT count(*) FROM tests_ranked),
      'tests', (SELECT COALESCE(sum(n), 0) FROM tests_ranked),
      'programs', (SELECT count(*) FROM public.institution_programs WHERE institution_id = p_establishment_id)
    ),
    'students', COALESCE((
      SELECT json_agg(json_build_object(
        'id', s.id,
        'first_name', s.first_name,
        'last_name', s.last_name,
        'email', s.email,
        'education_level', s.education_level,
        'created_at', s.created_at,
        'tests', COALESCE(t.n, 0),
        'first_test_at', t.first_at,
        'last_test_at', t.last_at,
        'top_career', t.top_career,
        'riasec_top', t.riasec_top,
        'riasec_gap', t.riasec_gap,
        'career_domains', t.career_domains
      ) ORDER BY s.last_name NULLS LAST, s.first_name)
      FROM students s LEFT JOIN tests_ranked t ON t.user_id = s.id
    ), '[]'::json),
    'top_careers', COALESCE((
      SELECT json_agg(x) FROM (
        SELECT top_career AS name, count(*) AS students
        FROM tests_ranked WHERE top_career IS NOT NULL
        GROUP BY top_career ORDER BY count(*) DESC, top_career LIMIT 5
      ) x
    ), '[]'::json),
    'riasec', COALESCE((
      SELECT json_object_agg(riasec_top, n) FROM (
        SELECT riasec_top, count(*) AS n FROM tests_ranked WHERE riasec_top IS NOT NULL GROUP BY riasec_top
      ) r
    ), '{}'::json),
    'programs', COALESCE((
      SELECT json_agg(json_build_object('id', id, 'name', program_name, 'level', level, 'sector', sector) ORDER BY program_name)
      FROM public.institution_programs WHERE institution_id = p_establishment_id
    ), '[]'::json),
    'staff', COALESCE((
      SELECT json_agg(json_build_object(
        'id', ae.id,
        'email', ae.email,
        'status', COALESCE(ae.status, 'active'),
        'joined', EXISTS (
          SELECT 1 FROM public.establishment_users eu JOIN auth.users u ON u.id = eu.user_id
          WHERE eu.establishment_id = p_establishment_id AND lower(u.email) = lower(ae.email)
        )
      ) ORDER BY ae.created_at)
      FROM public.authorized_emails ae WHERE ae.establishment_id = p_establishment_id
    ), '[]'::json)
  ) INTO v_result;

  RETURN v_result;
END;
$$;
