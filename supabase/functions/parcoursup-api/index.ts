// v1.5 — recherche ODSQL (`where`), rayon géographique, niveau et secteur côté serveur, fiche par identifiant
import { corsHeaders } from "./cors.ts";
import { guarded } from "../_shared/guard.ts";

const PARCOURSUP_API =
  "https://data.enseignementsup-recherche.gouv.fr/api/explore/v2.1/catalog/datasets/fr-esr-parcoursup/records";

interface Formation {
  id_formation: string;
  g_ea_lib_vx?: string;
  libelle_formation: string;
  description: string;
  ville: string;
  etablissements: { nom: string; ville: string; code_postal?: string }[];
  source: "parcoursup" | "apprentissage";
  lien?: string;
  niveau?: string;
  tags?: string[];
  parcoursup?: Record<string, unknown>;
}

function str(v: unknown): string {
  if (v === null || v === undefined) return "";
  return String(v).trim();
}

function pick(record: Record<string, unknown>, ...keys: string[]): string {
  for (const k of keys) {
    const v = str(record[k]);
    if (v) return v;
  }
  return "";
}

function slugId(prefix: string, s: string): string {
  return prefix + "_" + s.replace(/[^a-z0-9]/gi, "_").slice(0, 40);
}

// ── Parcoursup ────────────────────────────────────────────────────────────────
function isAlternanceFili(fili: string): boolean {
  const t = fili.toLowerCase();
  return (
    t.includes("apprentissage") ||
    t.includes("alternance") ||
    t.includes("contrat pro") ||
    t.includes("professionnalisation")
  );
}

function normalizeParcoursup(r: Record<string, unknown>): Formation {
  const title = pick(r,
    "lib_for_voe_ins",
    "form_lib_voe_acc",
    "libelle_formation",
    "intitule_formation",
    "g_ta_lib_vx",
    "lib_comp_voe_ins",
  ) || pick(r, "g_ea_lib_vx") || "Formation";

  const etab = pick(r, "g_ea_lib_vx", "etablissement", "nom_etablissement");
  const ville = pick(r, "ville_etab", "commune_etab", "commune", "ville", "libelle_commune");
  const uai = str(r["cod_uai"]);
  const fili = pick(r, "fili", "filiere", "type_formation");
  const lien = pick(r, "lien_form_psup", "url", "lien");

  const titleLower = title.toLowerCase();
  const isAlt = isAlternanceFili(fili) ||
    titleLower.includes("apprentissage") ||
    titleLower.includes("alternance");

  const source: Formation["source"] = isAlt ? "apprentissage" : "parcoursup";
  const tags = isAlt ? ["Alternance", "Apprentissage", "Parcoursup"] : ["Parcoursup"];

  const num = (k: string): number | null => {
    const v = r[k];
    if (v === null || v === undefined || v === "") return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  };
  const geo = r["g_olocalisation_des_formations"] as { lat?: number; lon?: number } | null | undefined;

  // Real figures from the Parcoursup open dataset (fr-esr-parcoursup; session = admission campaign year)
  const parcoursup = {
    session: str(r["session"]) || null,
    statut: pick(r, "contrat_etab") || null,
    selectivite: pick(r, "select_form") || null,
    filiere: fili || null,
    detail: pick(r, "detail_forma", "detail_forma2") || null,
    departement: pick(r, "dep_lib") || null,
    region: pick(r, "region_etab_aff", "reg_lib_affect") || null,
    academie: pick(r, "acad_mies") || null,
    capacite: num("capa_fin"),
    voeux: num("voe_tot"),
    propositions: num("prop_tot"),
    admis: num("acc_tot"),
    taux_acces: num("taux_acces_ens"),
    pct_femmes: num("pct_f"),
    pct_boursiers: num("pct_bours"),
    pct_neobacheliers: num("pct_neobac"),
    pct_bac_general: num("pct_bg"),
    pct_bac_techno: num("pct_bt"),
    pct_bac_pro: num("pct_bp"),
    pct_sans_mention: num("pct_sansmention"),
    pct_mention_ab: num("pct_ab"),
    pct_mention_b: num("pct_b"),
    pct_mention_tb: num("pct_tb"),
    pct_meme_academie: num("pct_aca_orig"),
    lat: geo?.lat ?? null,
    lon: geo?.lon ?? null,
  };

  return {
    parcoursup,
    // cod_aff_form est unique par formation ; UAI + filière confondait toutes les licences d'une université.
    id_formation: r["cod_aff_form"] ? `psup_${str(r["cod_aff_form"])}` : slugId("psup", `${uai}_${title}`),
    g_ea_lib_vx: etab,
    libelle_formation: title,
    description: buildPsupDesc(r, fili),
    ville,
    etablissements: [{ nom: etab, ville }],
    source,
    lien: lien || undefined,
    niveau: /^formation bac \+ 3/i.test(title) ? "BAC+3" : filiToNiveau(fili), // bachelors d'écoles d'ingénieurs
    tags,
  };
}

function filiToNiveau(f: string): string {
  const t = f.toUpperCase();
  if (t.includes("MASTER") || t.includes("ING")) return "BAC+5";
  if (t.includes("LICENCE") || t.includes("BUT") || t.includes("STAPS")) return "BAC+3";
  if (t.includes("BTS") || t.includes("CPGE") || t.includes("DEUST") || t.includes("DUT")) return "BAC+2";
  if (t.includes("CAP") || t.includes("BEP") || t.includes("BAC PRO") || t.includes("BREVET PRO")) return "CAP/BEP";
  if (t.includes("BAC") || t.includes("TERMINALE") || t.includes("MENTION COMPLEMENTAIRE")) return "BAC";
  return "BAC+3";
}

function buildPsupDesc(r: Record<string, unknown>, fili: string): string {
  const parts: string[] = [];
  if (fili) parts.push(`Filière : ${fili}`);
  const dep = pick(r, "dep_lib", "departement");
  if (dep) parts.push(`Dép. : ${dep}`);
  const reg = pick(r, "reg_lib_affect", "region");
  if (reg && reg !== dep) parts.push(reg);
  return parts.join(" — ") || "Formation supérieure disponible sur Parcoursup.";
}

// ── Construction de la requête ───────────────────────────────────────────────
// L'API v2.1 ignore le paramètre `search` : sans clause `where`, elle renvoie tout le catalogue.
const API_WINDOW = 10_000; // offset + limit maximum accepté par l'API

const STOPWORDS = new Set([
  "de", "du", "des", "le", "la", "les", "et", "ou", "en", "au", "aux", "un", "une", "par", "pour", "sur",
  "dans", "avec", "sans", "formation", "formations", "agent", "agente", "employe", "employee", "charge",
  "chargee", "responsable", "technicien", "technicienne", "metier", "metiers", "etude", "etudes", "accueil", "conseil",
]);

const SECTOR_TERMS: Record<string, string[]> = {
  informatique: ["informatique", "numérique", "web", "réseaux", "cybersécurité"],
  sante: ["santé", "infirmier", "sanitaire", "social", "orthophoniste", "pharmacie"],
  commerce: ["commerce", "commercial", "gestion", "management", "comptabilité", "marketing"],
  sciences: ["sciences", "ingénieur", "physique", "chimie", "mathématiques"],
  droit: ["droit", "juridique", "politique"],
  arts: ["art", "design", "communication", "audiovisuel"],
  education: ["éducation", "enseignement", "professorat"],
  tourisme: ["tourisme", "hôtellerie", "restauration"],
};

// Mêmes correspondances que filiToNiveau(), exprimées en valeurs du champ `fili`.
const NIVEAU_WHERE: Record<string, string> = {
  "BAC+2": 'fili in ("BTS","CPGE")',
  "BAC+3": '(not (fili in ("BTS","CPGE","Ecole d\'Ingénieur")) or startswith(lib_for_voe_ins, "Formation Bac + 3"))',
  "BAC+5": '(fili = "Ecole d\'Ingénieur" and not startswith(lib_for_voe_ins, "Formation Bac + 3"))',
};

const clean = (v: string) => v.replace(/["'\\%*?()]/g, " ").replace(/\s+/g, " ").trim().slice(0, 100);

function keywordsOf(q: string): string[] {
  const words = clean(q).split(/[\s/,;:.\-–]+/).filter((w) => {
    const n = w.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    return n.length >= 3 && !STOPWORDS.has(n);
  });
  return [...new Set(words.map((w) => w.toLowerCase()))].slice(0, 6);
}

interface Search {
  q: string; ville: string; sector: string; niveau: string; source: string;
  lat: number | null; lon: number | null; radius: number;
  limit: number; offset: number;
}

const APPRENTISSAGE_WHERE = '(search("apprentissage") or search("alternance"))';

function buildWhere(p: Search, words: string[], operator: "and" | "or"): { where: string; orderBy: string } {
  const clauses: string[] = [];
  const orderBy = "cod_aff_form"; // ordre stable : indispensable pour paginer sans doublon

  if (words.length > 0) clauses.push(`(${words.map((w) => `search("${w}")`).join(` ${operator} `)})`);
  if (SECTOR_TERMS[p.sector]) clauses.push(`(${SECTOR_TERMS[p.sector].map((t) => `search(lib_for_voe_ins, "${t}")`).join(" or ")})`);
  if (NIVEAU_WHERE[p.niveau]) clauses.push(NIVEAU_WHERE[p.niveau]);
  if (p.source === "apprentissage") clauses.push(APPRENTISSAGE_WHERE);

  if (p.lat !== null && p.lon !== null) {
    const point = `geom'POINT(${p.lon} ${p.lat})'`;
    clauses.push(`within_distance(g_olocalisation_des_formations, ${point}, ${p.radius}km)`);
  } else if (clean(p.ville)) {
    clauses.push(`search(ville_etab, "${clean(p.ville)}")`);
  }
  return { where: clauses.join(" and "), orderBy };
}

async function queryParcoursup(params: Record<string, string>) {
  const url = `${PARCOURSUP_API}?${new URLSearchParams({ timezone: "Europe/Paris", ...params })}`;
  let lastError = "";
  for (let attempt = 0; attempt < 2; attempt++) {
    if (attempt > 0) await new Promise((r) => setTimeout(r, 500));
    try {
      const res = await fetch(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(10_000) });
      if (res.ok) {
        const data = await res.json();
        const records: Record<string, unknown>[] = Array.isArray(data?.results) ? data.results : [];
        return { results: records.map(normalizeParcoursup), total: Number(data?.total_count ?? records.length) };
      }
      lastError = `HTTP ${res.status}: ${(await res.text().catch(() => "")).slice(0, 300)}`;
      if (res.status < 500 && res.status !== 429) break;
    } catch (e) {
      lastError = String(e);
    }
  }
  console.error("[psup] query failed", lastError, url);
  throw new Error("upstream_error");
}

async function searchFormations(p: Search) {
  // Le catalogue ne contient que du post-bac : aucun CAP/BEP ni bac à proposer.
  if (p.niveau && !NIVEAU_WHERE[p.niveau]) return { results: [] as Formation[], total: 0 };
  if (p.offset >= API_WINDOW) return { results: [] as Formation[], total: 0 };
  const limit = Math.min(p.limit, API_WINDOW - p.offset);
  const words = keywordsOf(p.q);

  const run = (terms: string[], operator: "and" | "or" = "and") => {
    const { where, orderBy } = buildWhere(p, terms, operator);
    return queryParcoursup({
      limit: String(limit),
      offset: String(p.offset),
      order_by: orderBy,
      ...(where ? { where } : {}),
    });
  };

  let found = await run(words);
  // Aucun intitulé ne contient tous les mots : on garde le mot principal (le premier, en français),
  // puis à défaut n'importe lequel d'entre eux.
  if (found.total === 0 && words.length > 1) found = await run([words[0]]);
  if (found.total === 0 && words.length > 1) found = await run(words, "or");
  return found;
}

// ── Main ──────────────────────────────────────────────────────────────────────
Deno.serve(guarded("parcoursup-api", async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  try {
    const body = req.method === "GET"
      ? Object.fromEntries(new URL(req.url).searchParams.entries())
      : await req.json().catch(() => ({}));

    const action = str(body.action) || "formations";

    if (action === "formation_details") {
      const code = str(body.id).replace(/^psup_/, "");
      if (!/^\d{1,8}$/.test(code)) return json({ success: false, error: "invalid_id" }, 400);
      const { results } = await queryParcoursup({ limit: "1", where: `cod_aff_form = "${code}"` });
      return results[0] ? json({ success: true, result: results[0] }) : json({ success: false, error: "not_found" });
    }
    if (action !== "formations") {
      return json({ success: false, error: 'unknown_action' }, 400);
    }

    const coord = (v: unknown, max: number) => {
      const n = Number(v);
      return v !== null && v !== undefined && v !== "" && Number.isFinite(n) && n !== 0 && Math.abs(n) <= max ? n : null;
    };
    const lat = coord(body.latitude, 90);
    const lon = coord(body.longitude, 180);

    const { results, total } = await searchFormations({
      q: str(body.q),
      ville: str(body.ville),
      sector: str(body.sector),
      niveau: str(body.niveau),
      source: str(body.source),
      lat: lat !== null && lon !== null ? lat : null,
      lon: lat !== null && lon !== null ? lon : null,
      radius: Math.min(Math.max(Number(body.radius) || 30, 1), 200),
      limit: Math.min(Math.max(Number(body.limit) || 50, 1), 100),
      offset: Math.max(Math.floor(Number(body.offset) || 0), 0),
    });

    const apprentissage = results.filter((f) => f.source === "apprentissage").length;
    return json({
      success: true,
      results,
      total,
      sources: { parcoursup: results.length - apprentissage, apprentissage },
    });

  } catch (err) {
    console.error("[parcoursup-api] unhandled", err);
    return json({ success: false, error: "server_error", results: [], total: 0 }, 500);
  }
}, { limit: 60 }));
