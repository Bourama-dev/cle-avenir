import { corsHeaders } from "./cors.ts";
import { guarded } from "../_shared/guard.ts";
import { avecCache, codeRome, FtError, getToken, indicateur } from "../_shared/ftStats.ts";

// API « Accès à l'emploi des demandeurs d'emploi » de France Travail : part des personnes inscrites
// (catégories A et B) sur ce métier qui ont retrouvé un emploi de plus d'un mois dans les 6 mois.
// Documentation : https://francetravail.io/produits-partages/catalogue/acces-emploi-demandeurs-emploi
//
// L'API voisine « Sortants de formation et accès à l'emploi » n'accepte pas les codes ROME
// (erreur 400 « Le code type activite choisi n'est pas disponible ») : elle ne peut pas servir par métier.

const SCOPE = "api_stats-perspectives-retour-emploiv1 retouremploi";

type Acces = { taux: number; effectif: number | null; periode: string };

async function charger(rome: string): Promise<{ valeur: { acces: Acces | null }; complet: boolean }> {
  const token = await getToken(SCOPE);
  const valeurs = await indicateur(
    "stats-perspectives-retour-emploi/v1/indicateur/stat-acces-emploi", token, rome, "TRIMESTRE", "DUREEEMP");
  const v = valeurs.find((x) => x.codeNomenclature === "SUP1M");
  const taux = v?.valeurSecondaireTaux;
  return {
    complet: true,
    valeur: {
      acces: typeof taux === "number" && taux > 0 && taux <= 100
        ? { taux, effectif: v?.valeurPrincipaleNombre ?? null, periode: v?.libPeriode ?? "" }
        : null,
    },
  };
}

Deno.serve(guarded("get-sortants-formation", async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const respond = (body: unknown) =>
    new Response(JSON.stringify(body), { headers: { ...corsHeaders, "Content-Type": "application/json" } });

  try {
    const body = req.method === "GET"
      ? Object.fromEntries(new URL(req.url).searchParams.entries())
      : await req.json();
    const rome = codeRome(body.romeCode ?? body.rome);
    if (!rome) return respond({ acces: null, warning: "invalid_params" });

    return respond(await avecCache(`ft_acces_v1_${rome}`, () => charger(rome)));
  } catch (err) {
    console.error("[get-sortants-formation]", err);
    return respond({ acces: null, warning: err instanceof FtError ? err.code : "server_error" });
  }
}));
