import { corsHeaders } from "./cors.ts";
import { guarded } from "../_shared/guard.ts";

type TokenCache = { token: string; expiresAt: number };
let TOKEN_CACHE: TokenCache | null = null;

const API_PAGE_SIZE = 100; // France Travail accepte au plus 150 résultats par appel
const API_START_MAX = 3000; // France Travail refuse un début de plage au-delà de 3000
const DEFAULT_DISTANCE_KM = 25;
const JOBS_API = "https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search";

const AUTH_URLS = [
  "https://entreprise.francetravail.fr/connexion/oauth2/access_token?realm=/partenaire",
  "https://www.francetravail.io/connect/oauth2/access_token?realm=%2Fpartenaire",
];

function parseTotalFromContentRange(h: string | null): number | null {
  if (!h) return null;
  const match = h.match(/\/(\d+)$/);
  return match ? Number(match[1]) : null;
}

function str(v: unknown): string | null {
  if (v === undefined || v === null) return null;
  const s = String(v).trim();
  return s.length ? s : null;
}

async function getToken(clientId: string, secret: string): Promise<string> {
  const now = Date.now();
  if (TOKEN_CACHE && TOKEN_CACHE.expiresAt > now + 10_000) return TOKEN_CACHE.token;

  let lastErr = "unknown";
  for (const url of AUTH_URLS) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          grant_type: "client_credentials",
          client_id: clientId,
          client_secret: secret,
          scope: "api_offresdemploiv2 o2dsoffre",
        }).toString(),
      });
      if (res.ok) {
        const d = await res.json();
        if (d.access_token) {
          TOKEN_CACHE = {
            token: d.access_token,
            expiresAt: now + Math.max(0, (d.expires_in ?? 1800) - 30) * 1000,
          };
          return TOKEN_CACHE.token;
        }
      }
      lastErr = `HTTP ${res.status}: ${await res.text().catch(() => '')}`;
    } catch (e) {
      lastErr = String(e);
    }
  }
  throw new Error(`Auth failed: ${lastErr}`);
}

// Convertit un code postal ou un nom de ville en code INSEE via l'API Géo officielle :
// France Travail n'accepte que des codes INSEE ("33063"), ni code postal ni nom.
async function resolveInseeCode(input: string): Promise<string | null> {
  const criterion = /^\d{5}$/.test(input)
    ? `codePostal=${input}`
    : `nom=${encodeURIComponent(input)}&boost=population`;
  try {
    const url = `https://geo.api.gouv.fr/communes?${criterion}&fields=code&limit=1`;
    const res = await fetch(url, { signal: AbortSignal.timeout(4_000) });
    if (!res.ok) return null;
    const communes = await res.json() as Array<{ code: string }>;
    return communes[0]?.code ?? null;
  } catch {
    return null;
  }
}

// Les titres de métiers contiennent des signes que la recherche France Travail prend au pied de la
// lettre : "Infirmier(e) H/F" ne renvoie rien alors que "Infirmier" fonctionne.
function cleanKeywords(raw: string): string {
  return raw
    .replace(/\([^)]*\)/g, " ")
    .replace(/\b[HF]\s*\/\s*[HF]\b/gi, " ")
    .replace(/[()"«»\[\]{}<>|;:!?]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .slice(0, 7)
    .join(" ")
    .slice(0, 120);
}

type SearchResult = { ok: boolean; status: number; results: unknown[]; total: number };

// Une recherche France Travail, avec une seconde tentative en cas d'incident passager.
async function searchOffers(params: URLSearchParams, start: number, size: number, clientId: string, clientSecret: string): Promise<SearchResult> {
  const query = new URLSearchParams(params);
  // La pagination passe par le paramètre `range` ; l'en-tête HTTP Range est ignoré par l'API.
  query.set("range", `${start}-${start + size - 1}`);
  const url = `${JOBS_API}?${query}`;

  let status = 0;
  for (let attempt = 0; attempt < 2; attempt++) {
    if (attempt > 0) await new Promise((r) => setTimeout(r, 600));
    const token = await getToken(clientId, clientSecret);
    let res: Response;
    try {
      res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
        signal: AbortSignal.timeout(12_000),
      });
    } catch (e) {
      console.error("[get-jobs] network error:", e);
      status = 0;
      continue;
    }
    if (res.status === 204) return { ok: true, status: 204, results: [], total: 0 };
    if (res.ok) {
      const data = await res.json();
      const results = Array.isArray(data?.resultats) ? data.resultats : [];
      const total = parseTotalFromContentRange(res.headers.get("Content-Range")) ?? start + results.length;
      return { ok: true, status: res.status, results, total };
    }
    status = res.status;
    console.error(`[get-jobs] API error ${status}: ${(await res.text().catch(() => "")).slice(0, 300)} — ${url}`);
    if (status === 401) { TOKEN_CACHE = null; continue; } // jeton expiré : on en redemande un
    if (status !== 429 && status < 500) break;
  }
  return { ok: false, status, results: [], total: 0 };
}

Deno.serve(guarded("get-jobs", async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const empty = (reason: string) =>
    new Response(
      JSON.stringify({ data: { resultats: [] }, meta: { total: 0 }, warning: reason }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  try {
    const body = req.method === "GET"
      ? Object.fromEntries(new URL(req.url).searchParams.entries())
      : await req.json();

    const clientId =
      Deno.env.get("FRANCE_TRAVAIL_CLIENT_ID") ??
      Deno.env.get("POLE_EMPLOI_CLIENT_ID");
    const clientSecret =
      Deno.env.get("FRANCE_TRAVAIL_SECRET") ??
      Deno.env.get("POLE_EMPLOI_CLIENT_SECRET");

    if (!clientId || !clientSecret) {
      return empty("credentials_missing");
    }

    try {
      await getToken(clientId, clientSecret);
    } catch (e) {
      console.error("[get-jobs] auth error:", e);
      return empty(`auth_failed`);
    }

    // --- Build query params ---
    const params = new URLSearchParams();

    // Keywords / search
    const words: string[] = [];
    const keywords = cleanKeywords(str(body.search) ?? "");
    if (keywords) words.push(keywords);
    // L'API n'a pas de critère télétravail : on cherche le mot dans l'annonce.
    if (body.teletravauxOnly === true || body.teletravauxOnly === "true") words.push("télétravail");

    // Sort (0=relevance, 1=date, 2=distance)
    const sort = [0, 1, 2].includes(Number(body.sort)) ? Number(body.sort) : 1;
    params.set("sort", String(sort));

    // Lieu : code INSEE envoyé par le site, sinon code postal ou nom de ville à convertir.
    const directInsee = str(body.inseeCode);
    const rawCommune  = str(body.commune);

    if (directInsee || rawCommune) {
      const inseeCode = directInsee ?? await resolveInseeCode(rawCommune!);
      // Ville inconnue : mieux vaut le dire que renvoyer les offres de toute la France.
      if (!inseeCode) return empty("location_not_found");

      // Paris (75056), Lyon (69123) and Marseille (13055) are meta-communes in the INSEE
      // system. France Travail indexes jobs under arrondissement codes (75101, 69381, 13201).
      // Remap to the first arrondissement so distance-based search covers the full city.
      const PLM_REMAP: Record<string, string> = {
        "75056": "75101", // Paris → Paris 1er
        "69123": "69381", // Lyon → Lyon 1er
        "13055": "13201", // Marseille → Marseille 1er
      };
      const resolvedCode = PLM_REMAP[inseeCode] ?? inseeCode;

      params.set("commune", resolvedCode);
      const dist = Number(str(body.distance) ?? DEFAULT_DISTANCE_KM);
      // 0 km est une vraie valeur ("localisation exacte"), à ne pas confondre avec "non renseigné".
      params.set("distance", String(Number.isFinite(dist) ? Math.min(Math.max(dist, 0), 200) : DEFAULT_DISTANCE_KM));
    }

    // Contract types mapping:
    //   typeContrat: CDI, CDD, MIS (intérim), LIB (freelance)
    //   natureContrat: E2 (apprentissage), FS (professionnalisation) → alternance
    //   Stage : pas de code dédié, recherché par mot-clé
    const TYPE_CONTRAT_MAP: Record<string, string> = {
      cdi: "CDI",
      cdd: "CDD",
      intérim: "MIS", interim: "MIS", mission: "MIS",
      freelance: "LIB", "indépendant": "LIB", independant: "LIB",
    };
    // Codes that go into natureContrat instead of typeContrat
    const NATURE_CONTRAT_MAP: Record<string, string> = {
      alternance: "E2,FS",
      apprentissage: "E2",
    };

    const contractsRaw: string[] = Array.isArray(body.contracts) ? body.contracts
      : body.contract ? [body.contract] : [];

    const typeCodes: string[] = [];
    const natureCodes: string[] = [];
    let wantsStage = false;

    for (const c of contractsRaw) {
      const key = String(c).toLowerCase();
      if (key in NATURE_CONTRAT_MAP) {
        // Alternance → natureContrat (split comma values)
        NATURE_CONTRAT_MAP[key].split(",").forEach(n => natureCodes.push(n));
      } else if (key in TYPE_CONTRAT_MAP) {
        typeCodes.push(TYPE_CONTRAT_MAP[key]);
      } else if (key === "stage") {
        wantsStage = true;
      } else {
        typeCodes.push(String(c).toUpperCase());
      }
    }

    // Experience: UI sends '0'–'4', API expects '1' (débutant), '2' (1-3 ans), '3' (3+ ans)
    const EXPERIENCE_MAP: Record<string, string> = {
      "0": "1", "1": "2", "2": "3", "3": "3", "4": "3",
    };
    const experiencesRaw = Array.isArray(body.experiences) ? body.experiences
      : body.experience ? [body.experience] : [];
    if (experiencesRaw.length > 0) {
      const apiVals = [...new Set(
        experiencesRaw.map((e: unknown) => EXPERIENCE_MAP[String(e)]).filter(Boolean)
      )].sort();
      if (apiVals.length > 0) params.set("experience", apiVals.join(","));
    }

    // France Travail combine typeContrat et natureContrat par un ET : "CDI + Alternance" donnerait
    // seulement les alternances en CDI. On lance donc une recherche par famille de contrat, en parallèle.
    const variants: URLSearchParams[] = [];
    const addVariant = (extra: Record<string, string>, extraWord?: string) => {
      const v = new URLSearchParams(params);
      for (const [k, val] of Object.entries(extra)) v.set(k, val);
      const all = extraWord ? [...words, extraWord] : words;
      if (all.length > 0) v.set("motsCles", all.join(" "));
      variants.push(v);
    };
    if (typeCodes.length > 0) addVariant({ typeContrat: [...new Set(typeCodes)].join(",") });
    if (natureCodes.length > 0) addVariant({ natureContrat: [...new Set(natureCodes)].join(",") });
    if (wantsStage) addVariant({}, "stage");
    if (variants.length === 0) addVariant({});

    const limit = Math.min(Math.max(Number(body.limit) || 20, 1), API_PAGE_SIZE);
    const share = Math.ceil(limit / variants.length);
    const maxPage = Math.floor(API_START_MAX / share) + 1;
    const page = Math.min(Math.max(1, Math.floor(Number(body.page) || 1)), maxPage);

    const found = await Promise.all(
      variants.map((v) => searchOffers(v, (page - 1) * share, share, clientId, clientSecret)),
    );

    const failed = found.find((f) => !f.ok);
    if (failed && found.every((f) => !f.ok)) return empty(`api_error_${failed.status}`);

    // Alterne les familles de contrat et retire les doublons.
    const seen = new Set<string>();
    const resultats: unknown[] = [];
    for (let i = 0; i < share; i++) {
      for (const f of found) {
        const offer = f.results[i] as { id?: string } | undefined;
        if (!offer) continue;
        const id = String(offer.id ?? "");
        if (id && seen.has(id)) continue;
        seen.add(id);
        resultats.push(offer);
      }
    }

    const total = found.reduce((sum, f) => sum + f.total, 0);
    const totalPages = Math.min(maxPage, Math.ceil(Math.max(...found.map((f) => f.total)) / share));

    return new Response(
      JSON.stringify({ data: { resultats }, meta: { total, page, totalPages } }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (err) {
    console.error("[get-jobs] unhandled error:", err);
    return empty(`server_error`);
  }
}, { limit: 60 }));
