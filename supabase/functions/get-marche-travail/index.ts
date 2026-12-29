import { corsHeaders } from "./cors.ts";
import { guarded } from "../_shared/guard.ts";
import { avecCache, codeRome, FtError, getToken, indicateur, salaires, type Salaire, type Valeur } from "../_shared/ftStats.ts";

// API « Marché du travail » de France Travail : difficulté de recrutement, offres diffusées, salaires.
// Documentation : https://francetravail.io/produits-partages/catalogue/marche-travail
// Chiffres nationaux. Mêmes données que https://dataemploi.francetravail.fr

const SCOPE = "api_stats-offres-demandes-emploiv1 offresetdemandesemploi";
const BASE = "stats-offres-demandes-emploi/v1/indicateur";

type Indicateurs = {
  tension: { niveau: number; periode: string } | null;
  formationSpecifique: number | null;
  conditionsTravail: number | null;
  offres: { nombre: number; periode: string } | null;
  salaires: Salaire[];
};

// Niveaux de 1 (très faible) à 5 (très élevé)
const niveau = (l: Valeur[], code: string) => {
  const n = l.find((v) => v.codeNomenclature === code)?.valeurPrincipaleNombre;
  return typeof n === "number" && n >= 1 && n <= 5 ? n : null;
};

async function charger(rome: string): Promise<{ valeur: Indicateurs; complet: boolean }> {
  const token = await getToken(SCOPE);
  const resultats = await Promise.allSettled([
    indicateur(`${BASE}/stat-perspective-employeur`, token, rome, "ANNEE", "TYPE_TENSION"),
    indicateur(`${BASE}/stat-offres`, token, rome, "TRIMESTRE", "ORIGINEOFF"),
    salaires(token, rome),
  ]);
  const echecs = resultats.filter((r) => r.status === "rejected") as PromiseRejectedResult[];
  if (echecs.length === resultats.length) throw echecs[0].reason;

  const [t, o, s] = resultats;
  const tension = t.status === "fulfilled" ? t.value : [];
  const offres = o.status === "fulfilled" ? o.value.find((v) => v.codeNomenclature === "TOFF-CUMUL12MOIS") : undefined;
  const principal = niveau(tension, "PERSPECTIVE");
  return {
    complet: echecs.length === 0,
    valeur: {
      tension: principal ? { niveau: principal, periode: String(tension[0]?.codePeriode ?? "") } : null,
      formationSpecifique: niveau(tension, "SPECIF_FORM_EMPL"),
      conditionsTravail: niveau(tension, "COND_TRAVAIL"),
      offres: offres?.valeurPrincipaleNombre ? { nombre: offres.valeurPrincipaleNombre, periode: offres.libPeriode ?? "" } : null,
      salaires: s.status === "fulfilled" ? s.value : [],
    },
  };
}

Deno.serve(guarded("get-marche-travail", async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const respond = (body: unknown) =>
    new Response(JSON.stringify(body), { headers: { ...corsHeaders, "Content-Type": "application/json" } });

  try {
    const body = req.method === "GET"
      ? Object.fromEntries(new URL(req.url).searchParams.entries())
      : await req.json();
    const rome = codeRome(body.romeCode ?? body.rome);
    if (!rome) return respond({ marche: null, warning: "invalid_params" });
    return respond({ marche: await avecCache(`ft_marche_v2_${rome}`, () => charger(rome)) });
  } catch (err) {
    console.error("[get-marche-travail]", err);
    return respond({ marche: null, warning: err instanceof FtError ? err.code : "server_error" });
  }
}));
