-- Une ligne dans chaque table qui peut désigner une personne, puis suppression, puis recherche dans TOUTE la base.
reset role; reset test.uid;
\set u '''cccccccc-0000-0000-0000-00000000000c'''
\set v '''dddddddd-0000-0000-0000-00000000000d'''
insert into auth.users(id, email, email_confirmed_at) values (:u, 'Partant@Test.fr', now()), (:v, 'restant@test.fr', now());
insert into profiles(id, email) values (:u, 'partant@test.fr'), (:v, 'restant@test.fr');

create function fill(p uuid, p_email text, p_row uuid) returns void language plpgsql as $$
declare t record; c record; cols text; vals text; v text;
begin
  for t in select k.oid, k.relname from pg_class k where relnamespace = 'public'::regnamespace and relkind = 'r'
    and relname not in ('profiles','codes','educational_institutions','establishment_invitations','establishment_invitation_uses','payment_history','user_roles') loop
    cols := ''; vals := '';
    for c in select attname, format_type(atttypid, null) ty, attnotnull or attname = 'id' req from pg_attribute where attrelid = t.oid and attnum > 0 and not attisdropped loop
      v := case
        when c.ty = 'uuid' and c.attname in ('user_id','actor_user_id','added_by','author_id','admin_id','created_by','completed_by','assigned_to','executed_by','updated_by','candidate_id','sender_id','receiver_id') then quote_literal(p)
        when c.ty = 'uuid' and c.attname in ('id','session_id','cv_id','result_id') and t.relname not in ('cookie_policies','rgpd_policies','institution_programs') then quote_literal(p_row)
        when c.attname in ('email','user_email','contact_email') then quote_literal(p_email)
        when c.attname = 'resource_id' then quote_literal(p)
        when c.attname in ('metadata','details') and c.ty = 'jsonb' then quote_literal(json_build_object('email', p_email))
        when not c.req then null
        when c.ty = 'uuid' then quote_literal(gen_random_uuid())
        when c.ty ~ '\[\]$' then '''{}'''
        when c.ty in ('integer','bigint','numeric','smallint','double precision','real') then (1 + floor(random()*1e6))::int::text
        when c.ty = 'boolean' then 'true'
        when c.ty ~ '^timestamp|^date' then 'now()'
        when c.ty in ('json','jsonb') then '''{}'''
        when c.ty = 'inet' then '''127.0.0.1'''
        else quote_literal('x' || floor(random()*1e6))
      end;
      if v is not null then cols := cols || ',' || quote_ident(c.attname); vals := vals || ',' || v; end if;
    end loop;
    execute format('insert into public.%I(%s) values (%s)', t.relname, substr(cols, 2), substr(vals, 2));
  end loop;
end $$;
-- Où trouve-t-on encore cette personne ?
create function traces(p_needles text[]) returns text[] language plpgsql security definer as $$
declare t record; n bigint; found text[] := '{}';
begin
  for t in select k.oid::regclass::text tab from pg_class k where relnamespace in ('public'::regnamespace,'auth'::regnamespace,'storage'::regnamespace) and relkind = 'r' loop
    execute format('select count(*) from %s x where exists (select 1 from unnest($1) k where lower(x::text) like ''%%''||lower(k)||''%%'')', t.tab) into n using p_needles;
    if n > 0 then found := found || t.tab; end if;
  end loop;
  return found;
end $$;

set session_replication_role = replica;
select fill(:u, 'Partant@test.fr', 'cccccccc-1111-0000-0000-00000000000c') \g /dev/null
select fill(:v, 'restant@test.fr', 'dddddddd-1111-0000-0000-00000000000d') \g /dev/null
set session_replication_role = origin;
insert into event_log(event_type, metadata) values ('auth_signin_failed', '{"email":"PARTANT@test.fr"}'), ('page_view', '{"path":"/profil/cccccccc-0000-0000-0000-00000000000c"}');
insert into payment_history(id, user_id, amount, status, invoice_url) values (gen_random_uuid(), :u, 9, 'paid', 'https://x'), (gen_random_uuid(), :u, 9, 'failed', null);
insert into storage.objects(bucket_id, name, owner_id) values ('cv-uploads', 'cccccccc-0000-0000-0000-00000000000c/cv.pdf', 'cccccccc-0000-0000-0000-00000000000c');
create table before as select traces(array['dddddddd-0000','dddddddd-1111','restant@test.fr']) t;
select tap((select array_length(t, 1) from before) > 80, 'données de départ en place');

create function fails(q text) returns text language plpgsql as $$ begin execute q; return null; exception when others then return sqlerrm; end $$;
set role authenticated;
set test.uid = 'dddddddd-0000-0000-0000-00000000000d';
select tap(fails('select delete_user_completely(''cccccccc-0000-0000-0000-00000000000c'')') = 'not authorized', 'pas le compte d''un autre');
set test.uid = 'cccccccc-0000-0000-0000-00000000000c';
select tap(fails('select delete_user_completely(''cccccccc-0000-0000-0000-00000000000c'')') = 'files_remaining', 'refus tant qu''il reste un CV');
reset role; delete from storage.objects; set role authenticated;
select tap(fails('select delete_user_completely(''cccccccc-0000-0000-0000-00000000000c'')') is null, 'suppression');
reset role;
do $$ declare r text[] := traces(array['cccccccc-0000','cccccccc-1111','partant@test.fr']);
begin if r <> '{}' then raise exception 'ECHEC : restes dans %', r; end if; end $$;
select tap((select count(*) = 1 and bool_and(user_id is null and invoice_url is null) from payment_history), 'paiement encaissé gardé, détaché');
select tap(traces(array['dddddddd-0000','dddddddd-1111','restant@test.fr']) = (select t from before), 'l''autre compte est intact');
