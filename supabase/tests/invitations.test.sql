\set QUIET on
-- Deux lycées (A et B), une équipe chacun, un admin, des élèves.
insert into auth.users(id, email) select ('00000000-0000-0000-0000-0000000000'||n)::uuid, 'u'||n||'@test.fr' from unnest(array['01','02','10','11','12','13','14','99']) n;
insert into educational_institutions(id, name, type, code, uai, status) values
  ('aaaaaaaa-0000-0000-0000-000000000000','Lycée A','lycee','CODEAAAA','0750001A','active'),
  ('bbbbbbbb-0000-0000-0000-000000000000','Lycée B','lycee','CODEBBBB','0750002B','active');
insert into profiles(id) values ('00000000-0000-0000-0000-000000000001'),('00000000-0000-0000-0000-000000000002');
insert into establishment_users(user_id, establishment_id, role, status) values
  ('00000000-0000-0000-0000-000000000001','aaaaaaaa-0000-0000-0000-000000000000','admin','active'),
  ('00000000-0000-0000-0000-000000000002','bbbbbbbb-0000-0000-0000-000000000000','admin','active');
insert into user_roles(user_id, role) values ('00000000-0000-0000-0000-000000000099','admin');

create function tap(ok boolean, what text) returns void language plpgsql as $$
begin if ok is not true then raise exception 'ECHEC : %', what; end if; end $$;
create function refused(q text) returns boolean language plpgsql as $$
begin execute q; return false; exception when insufficient_privilege or invalid_parameter_value then return true; end $$;
create function link(u text) returns uuid language sql security definer as $$ select establishment_id from public.profiles where id = ('00000000-0000-0000-0000-0000000000'||u)::uuid $$;
create table codes(k text, code text); grant all on codes to authenticated;

-- Élève rattaché AVANT la migration par l'ancien code : il garde son rattachement.
alter table profiles disable trigger profiles_resolve_establishment;
insert into profiles(id, institution_code, establishment_id) values ('00000000-0000-0000-0000-000000000014','CODEAAAA','aaaaaaaa-0000-0000-0000-000000000000');
alter table profiles enable trigger profiles_resolve_establishment;
set role authenticated;
set test.uid = '00000000-0000-0000-0000-000000000014';
update profiles set first_name = 'x', institution_code = 'CODEAAAA' where id = auth.uid();
select tap(link('14') = 'aaaaaaaa-0000-0000-0000-000000000000', 'rattachement existant conservé');

-- L'UAI et le code interne ne rattachent plus.
set test.uid = '00000000-0000-0000-0000-000000000010';
insert into profiles(id, institution_code) values (auth.uid(), '0750001A');
select tap(link('10') is null, 'UAI refusé à la création');
update profiles set institution_code = 'CODEAAAA' where id = auth.uid();
select tap(link('10') is null, 'code interne refusé');
update profiles set establishment_id = 'aaaaaaaa-0000-0000-0000-000000000000' where id = auth.uid();
select tap(link('10') is null, 'lien direct refusé');
select tap((select count(*) from verify_establishment_code('0750001A')) = 0, 'vérification : UAI inconnu');

-- Un élève ne crée, ne liste et ne lit aucun code.
select tap(refused($$select create_establishment_invitation('aaaaaaaa-0000-0000-0000-000000000000')$$), 'élève : création refusée');
select tap(refused($$select * from list_establishment_invitations('aaaaaaaa-0000-0000-0000-000000000000')$$), 'élève : liste refusée');
select tap(refused($$select * from establishment_invitations$$), 'table fermée');
select tap(refused($$select find_establishment_invitation('X', null)$$), 'fonction interne fermée');

-- L'équipe de A crée un code pour 2 élèves, mais pas pour B.
set test.uid = '00000000-0000-0000-0000-000000000001';
insert into codes select 'A', create_establishment_invitation('aaaaaaaa-0000-0000-0000-000000000000', 2, 30, 'Seconde 1');
select tap((select code ~ '^[A-HJ-NP-Z2-9]{5}-[A-HJ-NP-Z2-9]{5}$' from codes), 'forme du code');
select tap(refused($$select create_establishment_invitation('bbbbbbbb-0000-0000-0000-000000000000')$$), 'A ne crée pas pour B');
select tap(refused($$select create_establishment_invitation('aaaaaaaa-0000-0000-0000-000000000000', 100000)$$), 'limite de places');

-- Rattachement par le code, avec ou sans tiret, en minuscules ; limite d'usage.
set test.uid = '00000000-0000-0000-0000-000000000010';
select tap((select name from verify_establishment_code((select lower(code) from codes))) = 'Lycée A', 'code vérifié');
update profiles set institution_code = (select lower(replace(code,'-','')) from codes) where id = auth.uid();
select tap(link('10') = 'aaaaaaaa-0000-0000-0000-000000000000', 'élève rattaché');
update profiles set institution_code = null where id = auth.uid();
select tap(link('10') is null, 'élève détaché');
update profiles set institution_code = (select code from codes) where id = auth.uid();
select tap(link('10') is not null, 'même élève, même place');
-- Inscription : le code vient des métadonnées du compte.
reset role; reset test.uid;
update auth.users set raw_user_meta_data = jsonb_build_object('establishment_code', (select code from codes)) where email in ('u11@test.fr','u12@test.fr');
insert into profiles(id) values ('00000000-0000-0000-0000-000000000011');
select tap(link('11') is not null, 'rattaché à l''inscription');
insert into profiles(id) values ('00000000-0000-0000-0000-000000000012');
select tap(link('12') is null, 'troisième élève refusé : code épuisé, inscription non bloquée');

-- Révocation, expiration, établissement en pause.
set role authenticated; set test.uid = '00000000-0000-0000-0000-000000000001';
insert into codes select 'R', create_establishment_invitation('aaaaaaaa-0000-0000-0000-000000000000', 5);
insert into codes select 'E', create_establishment_invitation('aaaaaaaa-0000-0000-0000-000000000000', 5);
insert into codes select 'P', create_establishment_invitation('aaaaaaaa-0000-0000-0000-000000000000', 5);
select tap((select uses from list_establishment_invitations('aaaaaaaa-0000-0000-0000-000000000000') where max_uses = 2) = 2, 'compteur');
set test.uid = '00000000-0000-0000-0000-000000000002';
create temp table ids as select null::uuid id;
reset role; update ids set id = (select i.id from establishment_invitations i join codes c on c.code = i.code and k = 'R'); grant all on ids to authenticated;
set role authenticated;
select tap(refused($$select revoke_establishment_invitation((select id from ids))$$), 'B ne révoque pas un code de A');
set test.uid = '00000000-0000-0000-0000-000000000001';
select revoke_establishment_invitation((select id from ids)) \g /dev/null
reset role; update establishment_invitations set expires_at = now() - interval '1 day' where code = (select code from codes where k = 'E');
select tap((select count(*) from codes, verify_establishment_code(code) where k in ('R','E')) = 0, 'révoqué et expiré refusés');
select tap((select count(*) from codes, verify_establishment_code(code) where k = 'P') = 1, 'code valide');
update educational_institutions set paused_at = now() where name = 'Lycée A';
select tap((select count(*) from codes, verify_establishment_code(code) where k = 'P') = 0, 'établissement en pause');
update educational_institutions set paused_at = null where name = 'Lycée A';

-- Cloisonnement : chacun ne voit que son établissement.
insert into profiles(id) values ('00000000-0000-0000-0000-000000000013');
insert into event_log(actor_user_id, event_type, school_id) values ('00000000-0000-0000-0000-000000000010','x','aaaaaaaa-0000-0000-0000-000000000000');
insert into authorized_emails(email, establishment_id) values ('prof@a.fr','aaaaaaaa-0000-0000-0000-000000000000');
set role authenticated;
set test.uid = '00000000-0000-0000-0000-000000000013';
select tap((select count(*) from profiles) = 1, 'élève : son seul profil');
select tap((select count(*) from event_log)+(select count(*) from establishment_users)+(select count(*) from authorized_emails) = 0, 'élève : rien d''un établissement');
set test.uid = '00000000-0000-0000-0000-000000000002';
select tap((select count(*) from profiles where establishment_id = 'aaaaaaaa-0000-0000-0000-000000000000') = 0, 'équipe B : aucun élève de A');
select tap((select count(*) from event_log)+(select count(*) from authorized_emails) = 0, 'équipe B : ni journal ni emails de A');
set test.uid = '00000000-0000-0000-0000-000000000001';
select tap((select count(*) from profiles where establishment_id = 'aaaaaaaa-0000-0000-0000-000000000000') = 3, 'équipe A : ses 3 élèves');
