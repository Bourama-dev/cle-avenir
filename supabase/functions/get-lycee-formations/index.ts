import { corsHeaders } from "./cors.ts";
import { guarded } from "../_shared/guard.ts";

// ONISEP — Idéo-Actions de formation initiale-Univers lycée
const ONISEP_FORMATIONS_API =
  "https://api.opendata.onisep.fr/api/1.0/dataset/605340ddc19a9/search";

function str(v: unknown): string {
  return v != null ? String(v).trim() : "";
}

interface Formation {
  id: string;
  libelle: string;
  diplome: string;
  niveau: string;
  type: string;
  url_onisep: string;
  domaine: string;
}

function normaliseFormation(r: Record<string, unknown>): Formation | null {
  const libelle = str(r.formation_for_libelle ?? r.for_libelle ?? "");
  const diplome = str(r.for_nature_du_certificat ?? r.for_type ?? "");
  if (!libelle && !diplome) return null;

  return {
    id: str(r.action_de_formation_af_identifiant_onisep ?? r.af_identifiant_onisep ?? ""),
    libelle,
    diplome,
    niveau: str(r.for_niveau_de_sortie ?? ""),
    type: str(r.for_type ?? ""),
    url_onisep: str(r.for_url_et_id_onisep ?? ""),
    domaine: str(r.for_indexation_domaine_web_onisep ?? ""),
  };
}

async function fetchFormations(uai: string): Promise<{ formations: Formation[]; total: number }> {
  // L'API ignore le filtre `facet.ens_code_uai` et renvoie alors tout le catalogue national :
  // on cherche le code UAI en plein texte, puis on ne garde que les lignes de cet établissement.
  const urlParams = new URLSearchParams({ size: "200", from: "0", q: uai });

  const url = `${ONISEP_FORMATIONS_API}?${urlParams}`;
  console.log(`[get-lycee-formations] v2 GET ${url}`);

  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(12_000),
  });

  const responseText = await res.text().catch(() => "");

  if (!res.ok) {
    const msg = `API ${res.status}: ${responseText.slice(0, 300)}`;
    console.error(`[get-lycee-formations] FAIL ${msg}`);
    throw new Error("upstream_error"); // une panne ne doit pas passer pour "aucune formation"
  }

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(responseText) as Record<string, unknown>;
  } catch (_e) {
    throw new Error("upstream_invalid_json");
  }

  const records = (Array.isArray(data?.results) ? (data.results as Record<string, unknown>[]) : [])
    .filter((r) => str(r.ens_code_uai).toUpperCase() === uai);

  if (records.length === 0) {
    console.warn(`[get-lycee-formations] 0 formations for UAI=${uai}`);
  }

  const formations = records
    .map(normaliseFormation)
    .filter((f): f is Formation => f !== null);

  return { formations, total: formations.length };
}

// ── Main Handler ──────────────────────────────────────────────────────────────

Deno.serve(guarded("get-lycee-formations", async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  const respond = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  try {
    const body =
      req.method === "GET"
        ? Object.fromEntries(new URL(req.url).searchParams.entries())
        : await req.json().catch(() => ({}));

    const uai = str(body.uai ?? "").toUpperCase();
    if (!/^\d{7}[A-Z]$/.test(uai)) return respond({ formations: [], total: 0, error: "uai required" }, 400);

    const { formations, total } = await fetchFormations(uai);
    return respond({ uai, formations, total });
  } catch (err) {
    console.error("[get-lycee-formations] error:", err);
    return respond({ formations: [], total: 0, error: "server_error" });
  }
}));
