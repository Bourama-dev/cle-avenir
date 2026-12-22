-- La table feedback était lisible par tout le monde (policy "Public read feedback", using true),
-- ce qui exposait user_id + commentaires (lien identité <-> avis), et anon/authenticated avaient
-- des droits TRUNCATE/DELETE/TRIGGER/REFERENCES inutiles (TRUNCATE ignore la RLS).

-- 1) Vue publique sans user_id (exécutée avec les droits du propriétaire : volontaire).
create or replace view public.feedback_public with (security_invoker = false) as
  select f.id, f.job_code, f.rating, f.comment, f.created_at,
         nullif(trim(p.first_name), '') as author_first_name
  from public.feedback f
  left join public.profiles p on p.id = f.user_id;
revoke all on public.feedback_public from public, anon, authenticated;
grant select on public.feedback_public to anon, authenticated;

-- 2) Table : plus de lecture publique ; chacun lit uniquement ses propres avis (l'admin garde "ALL").
drop policy if exists "Public read feedback" on public.feedback;
create policy "Users read own feedback" on public.feedback
  for select to authenticated using ((select auth.uid()) = user_id);

-- 3) Droits minimaux : anon n'a plus aucun accès direct ; authenticated = select/insert/update (RLS filtre).
revoke all on public.feedback from anon;
revoke truncate, delete, references, trigger on public.feedback from authenticated;
