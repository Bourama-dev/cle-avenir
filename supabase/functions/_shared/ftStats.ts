// Accès commun aux API statistiques de France Travail (contrats OpenAPI officiels, catalogue francetravail.io) :
//  - « Marché du travail »                        : stats-offres-demandes-emploi
//  - « Accès à l'emploi des demandeurs d'emploi » : stats-perspectives-retour-emploi
// Les deux répondent au même format (IndicateurRetour > listeValeursParPeriode).

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

const AUTH_URL = "https://entreprise.francetravail.fr/connexion/oauth2/access_token?realm=/partenaire";
const API = "https://api.francetravail.io/partenaire";

export class FtError extends Error {
  constructor(public code: string) { super(code); }
}

export type Valeur = {
  codeNomenclature?: string; libNomenclature?: string;
  codePeriode?: string; libPeriode?: string;
  valeurPrincipaleNom?: string;
  valeurPrincipaleNombre?: number; valeurPrincipaleDecimale?: number; valeurPrincipaleRang?: number;
  valeurPrincipaleMontant?: number; valeurPrincipaleTaux?: number;
  valeurSecondaireNombre?: number; valeurSecondairePourcentage?: number; valeurSecondaireTaux?: number;
  listeValeurParCaract?: Array<Record<string, unknown>>;
};

const tokens = new Map<string, { token: string; expiresAt: number }>();

export async function getToken(scope: string): Promise<string> {
  const cached = tokens.get(scope);
  if (cached && cached.expiresAt > Date.now()) return cached.token;

  const id = Deno.env.get("FRANCE_TRAVAIL_CLIENT_ID") ?? Deno.env.get("POLE_EMPLOI_CLIENT_ID");
  const secret = Deno.env.get("FRANCE_TRAVAIL_SECRET") ?? Deno.env.get("POLE_EMPLOI_CLIENT_SECRET");
  if (!id || !secret) throw new FtError("credentials_missing");

  const res = await fetch(AUTH_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "client_credentials", client_id: id, client_secret: secret, scope }),
    signal: AbortSignal.timeout(8_000),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(`[ftStats] auth ${res.status} (${scope}): ${text.slice(0, 200)}`);
    // invalid_scope : l'API n'est pas ajoutée à l'application sur francetravail.io
    throw new FtError(text.includes("invalid_scope") ? "not_subscribed" : "auth_failed");
  }
  const data = await res.json();
  if (!data.access_token) throw new FtError("auth_failed");
  tokens.set(scope, { token: data.access_token, expiresAt: Date.now() + ((data.expires_in ?? 1500) - 60) * 1000 });
  return data.access_token;
}

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function call(path: string, token: string, body?: unknown): Promise<any> {
  for (let essai = 0; ; essai++) {
    const res = await fetch(`${API}/${path}`, {
      method: body ? "POST" : "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(10_000),
    });
    if (res.status === 204) return null;
    if (res.ok) return await res.json();

    const texte = await res.text().catch(() => "");
    // France Travail limite le nombre d'appels par seconde : on réessaie, avec un délai variable.
    if (res.status === 429 && essai < 4) {
      await pause(700 * (essai + 1) + Math.random() * 1000);
      continue;
    }
    console.error(`[ftStats] ${res.status} ${path}: ${texte.slice(0, 300)}`);
    throw new FtError(res.status === 403 ? "not_subscribed" : `api_error_${res.status}`);
  }
}

/** Dernières valeurs nationales d'un indicateur pour un métier (code ROME). */
export async function indicateur(path: string, token: string, rome: string, periode: string, nomenclature: string): Promise<Valeur[]> {
  const data = await call(path, token, {
    codeTypeTerritoire: "NAT",
    codeTerritoire: "FR",
    codeTypeActivite: "ROME",
    codeActivite: rome,
    codeTypePeriode: periode,
    codeTypeNomenclature: nomenclature,
    dernierePeriode: true,
    sansCaracteristiques: true,
  });
  return Array.isArray(data?.listeValeursParPeriode) ? data.listeValeursParPeriode : [];
}

export type Salaire = { famille: string; annee: string; moins35: number | null; plus35: number | null; ensemble: number | null };

/**
 * Salaires médians bruts mensuels en équivalent temps plein (Insee), par famille professionnelle du métier.
 * Codes vérifiés sur Data Emploi : SAL1 = moins de 35 ans, SAL2 = 35 ans et plus, SAL3 = tous âges.
 */
export async function salaires(token: string, rome: string): Promise<Salaire[]> {
  const data = await call(`stats-offres-demandes-emploi/v1/indicateur/salaire-rome-fap/NAT/FR?codeRome=${rome}`, token);
  // Ce service a son propre format : valeursParPeriode > salaireValeurMontant.
  const lignes: any[] = Array.isArray(data?.valeursParPeriode) ? data.valeursParPeriode : [];
  const derniere = lignes.map((l) => String(l.codePeriode ?? "")).sort().at(-1);
  return lignes.filter((l) => String(l.codePeriode ?? "") === derniere).map((l) => {
    const montant = (code: string) => {
      const v = (l.salaireValeurMontant ?? []).find((m: any) => m.codeNomenclature === code)?.valeurPrincipaleMontant;
      return typeof v === "number" && v > 0 ? v : null;
    };
    return {
      // L'API envoie un caractère invisible à la place de « œ » (« gros uvre »).
      famille: String(l.libActivite ?? "").replace(/\u009c/g, "œ"),
      annee: String(l.codePeriode ?? ""),
      moins35: montant("SAL1"), plus35: montant("SAL2"), ensemble: montant("SAL3"),
    };
  }).filter((s) => s.moins35 != null || s.plus35 != null || s.ensemble != null);
}

/** Code ROME valide (lettre A à N + 4 chiffres), sinon null. Il est inséré dans une URL. */
export function codeRome(value: unknown): string | null {
  const v = String(value ?? "").trim().toUpperCase();
  return /^[A-N]\d{4}$/.test(v) ? v : null;
}

const DUREE_CACHE = 7 * 24 * 3600 * 1000; // données trimestrielles

/**
 * Renvoie la réponse gardée en base (table api_cache, réservée au serveur) si elle a moins d'une semaine,
 * sinon la demande à France Travail. Si France Travail ne répond pas, l'ancienne réponse sert de secours.
 * `complet` à false : la réponse est renvoyée mais pas gardée.
 */
export async function avecCache<T>(cle: string, charger: () => Promise<{ valeur: T; complet: boolean }>): Promise<T> {
  const url = Deno.env.get("SUPABASE_URL");
  const srk = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const sb = url && srk ? createClient(url, srk) : null;

  const garde = sb ? (await sb.from("api_cache").select("data, expires_at").eq("key", cle).maybeSingle()).data : null;
  if (garde && new Date(garde.expires_at).getTime() > Date.now()) return garde.data as T;

  let recu: { valeur: T; complet: boolean };
  try {
    recu = await charger();
  } catch (err) {
    if (garde) return garde.data as T;
    throw err;
  }
  if (!recu.complet) return garde ? (garde.data as T) : recu.valeur;
  if (sb) {
    const { error } = await sb.from("api_cache").upsert({
      key: cle, data: recu.valeur, expires_at: new Date(Date.now() + DUREE_CACHE).toISOString(),
    });
    if (error) console.warn("[ftStats] cache:", error.message);
  }
  return recu.valeur;
}
