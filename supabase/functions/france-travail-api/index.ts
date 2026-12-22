import { corsHeaders } from "./cors.ts";
import { guarded } from "../_shared/guard.ts";

type TokenCache = { token: string; expiresAt: number };
let TOKEN_CACHE: TokenCache | null = null;

const API_MAX_PAGE_SIZE = 149;
const API_START_MAX = 3000;
const API_END_MAX = 3148;
const HARD_MAX_RESULTS = 400;
const MAX_CHUNKS = 4;

function parseTotalFromContentRange(h: string | null): number | null {
  if (!h) return null;
  const match = h.match(/\/(\d+)$/);
  return match ? Number(match[1]) : null;
}

function normalizeSort(value: unknown): 0 | 1 | 2 {
  const n = Number(value);
  return n === 0 || n === 1 || n === 2 ? (n as 0 | 1 | 2) : 1;
}

function normalizeString(value: unknown): string | null {
  if (value === undefined || value === null) return null;
  const v = String(value).trim();
  return v.length ? v : null;
}

async function getAccessToken(clientId: string, clientSecret: string): Promise<string> {
  const now = Date.now();
  if (TOKEN_CACHE && TOKEN_CACHE.expiresAt > now + 10_000) return TOKEN_CACHE.token;

  const AUTH_URLS = [
    "https://entreprise.francetravail.fr/connexion/oauth2/access_token?realm=/partenaire",
    "https://www.francetravail.io/connect/oauth2/access_token?realm=%2Fpartenaire",
  ];

  let lastErr = "unknown";
  for (const authUrl of AUTH_URLS) {
    try {
      const res = await fetch(authUrl, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          grant_type: "client_credentials",
          client_id: clientId,
          client_secret: clientSecret,
          scope: "api_offresdemploiv2 o2dsoffre",
        }).toString(),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.access_token) {
          TOKEN_CACHE = { token: data.access_token, expiresAt: now + Math.max(0, (data.expires_in ?? 1800) - 30) * 1000 };
          return TOKEN_CACHE.token;
        }
      }
      lastErr = `HTTP ${res.status}`;
    } catch (e) { lastErr = String(e); }
  }
  throw new Error(`France Travail auth failed: ${lastErr}`);
}

// 30 appels / minute / visiteur : chaque appel peut déclencher jusqu'à 4 requêtes vers France Travail.
Deno.serve(guarded("france-travail-api", async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const body = req.method === "GET"
      ? Object.fromEntries(new URL(req.url).searchParams.entries())
      : await req.json();

    // Support new credential names with fallback to old ones
    const clientId = Deno.env.get("FRANCE_TRAVAIL_CLIENT_ID") ?? Deno.env.get("POLE_EMPLOI_CLIENT_ID");
    const clientSecret = Deno.env.get("FRANCE_TRAVAIL_SECRET") ?? Deno.env.get("POLE_EMPLOI_CLIENT_SECRET");

    if (!clientId || !clientSecret) {
      return new Response(JSON.stringify({ error: "credentials_missing", results: [], total: 0 }),
        { status: 503, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const token = await getAccessToken(clientId, clientSecret);

    const page = Math.max(1, Number(body.page) || 1);
    const limitRequested = Math.max(1, Number(body.limit) || 20);
    const limit = Math.min(limitRequested, HARD_MAX_RESULTS);

    let globalStart = (page - 1) * limit;
    let remaining = limit;

    const paramsBase = new URLSearchParams();
    paramsBase.set("sort", String(normalizeSort(body.sort)));

    let keywords = normalizeString(body.search || body.query);
    const location = normalizeString(body.location);

    if (location) {
      if (/^\d{5}$/.test(location)) {
        paramsBase.set("commune", location);
        const dist = normalizeString(body.distance);
        if (dist) paramsBase.set("distance", dist);
      } else if (/^\d{2,3}$/.test(location)) {
        paramsBase.set("departement", location);
      } else {
        keywords = keywords ? `${keywords},${location}` : location;
      }
    }

    if (keywords) paramsBase.set("motsCles", keywords);

    const contrat = normalizeString(body.contract || body.contractType);
    if (contrat) paramsBase.set("typeContrat", contrat.toUpperCase());

    const experience = normalizeString(body.experience);
    if (experience && experience !== "all") paramsBase.set("experience", experience);

    const results: unknown[] = [];
    let total: number | null = null;
    let chunksFetched = 0;

    while (remaining > 0 && chunksFetched < MAX_CHUNKS && globalStart <= API_START_MAX) {
      const chunkSize = Math.min(API_MAX_PAGE_SIZE, remaining);
      let chunkEnd = globalStart + chunkSize - 1;
      if (chunkEnd > API_END_MAX) chunkEnd = API_END_MAX;

      const params = new URLSearchParams(paramsBase);
      params.set("range", `${globalStart}-${chunkEnd}`);

      const url = `https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search?${params}`;

      const res = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
          Range: `${globalStart}-${chunkEnd}`,
        },
      });

      if (res.status === 204) break;

      if (!res.ok) {
        console.error(`[france-travail-api] API error ${res.status}: ${await res.text()}`);
        break;
      }

      const json = await res.json();
      const chunk = Array.isArray(json?.resultats) ? json.resultats : [];

      if (total === null) {
        total = parseTotalFromContentRange(res.headers.get("Content-Range")) ?? chunk.length;
      }

      if (!chunk.length) break;

      results.push(...chunk);
      const fetched = chunkEnd - globalStart + 1;
      globalStart += fetched;
      remaining -= fetched;
      chunksFetched++;
    }

    // Map to the shape expected by franceTravail.js service
    const mapped = (results as any[]).map(job => ({
      id: job.id,
      intitule: job.intitule,
      libelle: job.intitule,
      title: job.intitule,
      company: job.entreprise?.nom || 'Entreprise confidentielle',
      entreprise: job.entreprise,
      location: job.lieuTravail?.libelle,
      lieuTravail: job.lieuTravail,
      typeContratLibelle: job.typeContratLibelle,
      contract_type: job.typeContratLibelle,
      salary_range: job.salaire?.libelle,
      salaire: job.salaire,
      url: job.origineOffre?.urlOrigine,
      description: job.description,
      published_at: job.dateCreation,
      romeCode: job.romeCode,
    }));

    return new Response(
      JSON.stringify({ results: mapped, data: { resultats: results }, total: total ?? results.length }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (err) {
    console.error("[france-travail-api] unhandled error:", err);
    // Message neutre : le détail (erreurs d'authentification, etc.) reste dans les logs serveur.
    return new Response(
      JSON.stringify({ error: "internal_error", results: [], total: 0 }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
}, { limit: 30 }));
