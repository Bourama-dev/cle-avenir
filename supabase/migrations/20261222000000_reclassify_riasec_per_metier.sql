-- Reclassification RIASEC par métier (au lieu d'un profil unique par domaine ROME).
--
-- Constat : majeur/mineur et riasec_profile de 1576 métiers sont des valeurs par défaut du DOMAINE
-- (1re lettre du code ROME) : p. ex. tout le domaine K = S/E, donc « Mécanicien de systèmes d'armes » = S/E.
-- Les descriptions étant générées (« X — un métier accessible avec… »), seul le libellé est exploitable.
--
-- Méthode : lexique de mots-clés sur le libellé -> vecteur kv (somme = 100), mélangé au profil du domaine :
--   nouveau = 0.5 * domaine + 0.5 * kv   (signal fort : >= 2 points)
--   nouveau = 0.7 * domaine + 0.3 * kv   (signal faible)
-- Les 8 métiers déjà calibrés à la main (adjusted_weights non nul) et les métiers sans mot-clé ne changent pas.
-- Sauvegarde complète avant écriture (table rome_metiers_riasec_backup_20261222) => retour arrière possible.

create table if not exists public.rome_metiers_riasec_backup_20261222 as
  select id, code, riasecmajeur, riasecmineur, riasec_profile, updated_at from public.rome_metiers;
alter table public.rome_metiers_riasec_backup_20261222 enable row level security; -- aucune policy : accès service uniquement

with kw(dim,pat,w) as (values
('R','\y(mécanicien|électricien|électromécanicien|plombier|soudeur|maçon|couvreur|charpentier|menuisier|conducteur|chauffeur|engins?|agricole|ouvrier|opérateur|monteur|ajusteur|usineur|tourneur|fraiseur|installateur|réparateur|carrossier|cariste|manutentionnaire|jardinier|paysagiste|bûcheron|forestier|pêcheur|éleveur|boucher|boulanger|chaudronnier|serrurier|vitrier|carreleur|plaquiste|canalisateur|grutier|machiniste|armes|mécanique|maintenance|chantier|coffreur|ferrailleur|zingueur|câbleur|affûteur|polisseur|fondeur|forgeron|tuyauteur|terrassier)\y',2),
('I','\y(ingénieur|chercheur|analyste|scientifique|biologiste|chimiste|physicien|géologue|laborantin|laboratoire|data|informatique|développeur|programmeur|statisticien|économiste|médecin|pharmacien|vétérinaire|expert|diagnostic\w*|métrolog\w*|géomètre|topographe|cybersécurité|réseaux?|recherche|essais?|hydrogène|nucléaire|ingénierie|études?|conception|concepteur|spécialiste|radiolog\w*|astronome|météorolog\w*)\y',2),
('A','\y(artiste|designer|graphiste|dessinateur|illustrateur|photographe|musicien|chanteur|comédien|danseur|acteur|réalisateur|scénariste|décorateur|styliste|couturier|modéliste|créateur|rédacteur|journaliste|écrivain|infographiste|sculpteur|peintre|luthier|ébéniste|joaillier|bijoutier|horloger|souffleur de verre|céramiste|fleuriste|coiffeur|maquilleur|esthéticien|cirque|ingénieur du son|chef opérateur|éclairagiste|metteur en scène|chorégraphe|costumier|tapissier|conservateur|libraire|cadreur|vidéaste|brodeur|tisserand|graveur|doreur|verrier|maroquinier|cordonnier|tailleur)\y',2),
('S','\y(infirmier|infirmière|aide-soignant|éducateur|éducatrice|enseignant|professeur|formateur|assistant social|assistante sociale|animateur|animatrice|moniteur|puériculteur|puéricultrice|psychologue|accompagnant|aide à domicile|aide médico|sage-femme|kinésithérapeute|orthophoniste|ergothérapeute|médiateur|travailleur social|assistant maternel|coach|soignant|ambulancier|secouriste|pompier|policier|gendarme|surveillant|garde d''enfants|accompagnateur|intervenant social|animation|éducation|sophrologue|diététicien|podologue|dentiste|chirurgien|ostéopathe|masseur)\y',2),
('S','\y(conseiller|conseillère|auxiliaire)\y',1),
('E','\y(directeur|directrice|manager|commercial|commerciale|vendeur|vendeuse|gérant|entrepreneur|négociateur|courtier|agent immobilier|chargé d''affaires|business|marketing|acheteur|promoteur|avocat|juriste|chef d''entreprise|consultant|représentant|commerçant|hôtelier|trader|financier|stratégie|diplomate)\y',2),
('C','\y(comptable|secrétaire|assistant administratif|assistante administrative|gestionnaire|employé administratif|agent administratif|caissier|caissière|standardiste|archiviste|documentaliste|contrôleur de gestion|auditeur|trésorier|paie|facturation|saisie|logisticien|magasinier|banque|bancaire|assurance|greffier|huissier|technicien administratif|agent d''accueil|chargé d''accueil|accueil|secrétariat|bureautique|gestion administrative|contrôleur|inspecteur|actuaire|expert-comptable|préparateur de commandes|approvisionneur|planificateur|ordonnancement|conformité|douane|douanier)\y',2),
('E','\y(responsable|chef|restaurateur)\y',1)),
hits as (select m.id,k.dim,sum(k.w) s from public.rome_metiers m join kw k on lower(m.libelle) ~* k.pat where m.adjusted_weights is null group by 1,2),
tot as (select id,sum(s) t from hits group by id),
kv as (select h.id,t.t,
 coalesce(max(h.s) filter (where h.dim='R'),0)/t.t*100 r, coalesce(max(h.s) filter (where h.dim='I'),0)/t.t*100 i,
 coalesce(max(h.s) filter (where h.dim='A'),0)/t.t*100 a, coalesce(max(h.s) filter (where h.dim='S'),0)/t.t*100 s,
 coalesce(max(h.s) filter (where h.dim='E'),0)/t.t*100 e, coalesce(max(h.s) filter (where h.dim='C'),0)/t.t*100 c
 from hits h join tot t using(id) group by h.id,t.t),
np as (select m.id,
 round(pw*(m.riasec_profile->>'R')::numeric+(1-pw)*kv.r) R, round(pw*(m.riasec_profile->>'I')::numeric+(1-pw)*kv.i) I,
 round(pw*(m.riasec_profile->>'A')::numeric+(1-pw)*kv.a) A, round(pw*(m.riasec_profile->>'S')::numeric+(1-pw)*kv.s) S,
 round(pw*(m.riasec_profile->>'E')::numeric+(1-pw)*kv.e) E, round(pw*(m.riasec_profile->>'C')::numeric+(1-pw)*kv.c) C
 from public.rome_metiers m join kv on kv.id=m.id
 cross join lateral (select case when kv.t>=2 then 0.5 else 0.7 end pw) w),
rk as (select np.*, (select string_agg(d,'' order by v desc, d) from (values ('R',R),('I',I),('A',A),('S',S),('E',E),('C',C)) x(d,v)) ord from np)
update public.rome_metiers m set
  riasec_profile = jsonb_build_object('R',rk.R,'I',rk.I,'A',rk.A,'S',rk.S,'E',rk.E,'C',rk.C),
  riasecmajeur = left(rk.ord,1),
  riasecmineur = substr(rk.ord,2,1),
  updated_at = now()
from rk where rk.id = m.id;

-- Retour arrière :
--   update public.rome_metiers m set riasecmajeur=b.riasecmajeur, riasecmineur=b.riasecmineur,
--     riasec_profile=b.riasec_profile, updated_at=b.updated_at
--   from public.rome_metiers_riasec_backup_20261222 b where b.id=m.id;
