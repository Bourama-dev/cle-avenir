// (Déploiement relancé après correction de supabase/config.toml : section [inbucket] retirée, refusée par le CLI récent.)
// Garde-fous pour les fonctions publiques (sans connexion) :
//  - guarded()  : limite de débit par visiteur (hash de l'IP) et par fonction ;
//  - safeToken(): valide un identifiant avant de l'insérer dans une URL d'API externe.
//
// La limite s'appuie sur la table ai_usage_events (kind = "api:<fonction>", client_key = hash de l'IP salé,
// aucune adresse IP n'est stockée). Si la base est injoignable, on laisse passer : le limiteur ne doit
// jamais mettre le site hors service.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
};

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function visitorKey(req: Request): Promise<string | null> {
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || req.headers.get('x-real-ip') || '';
  if (!ip) return null;
  const salt = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  return `ip:${(await sha256(`${salt}|${ip}`)).slice(0, 32)}`;
}

/** Renvoie la valeur si elle ne contient que lettres, chiffres, "_" et "-" (et respecte la longueur), sinon null. */
export function safeToken(value: unknown, maxLen = 32): string | null {
  const v = String(value ?? '').trim();
  return v.length > 0 && v.length <= maxLen && /^[A-Za-z0-9_-]+$/.test(v) ? v : null;
}

/**
 * Enveloppe un handler Deno.serve avec une limite de débit (par défaut 120 appels / minute / visiteur / fonction).
 * Les requêtes OPTIONS (préflight CORS) ne sont jamais comptées.
 */
export function guarded(
  name: string,
  handler: (req: Request) => Response | Promise<Response>,
  opts: { limit?: number; windowSec?: number } = {},
) {
  const limit = opts.limit ?? 120;
  const windowSec = opts.windowSec ?? 60;
  const kind = `api:${name}`;

  return async (req: Request): Promise<Response> => {
    if (req.method !== 'OPTIONS') {
      try {
        const key = await visitorKey(req);
        const url = Deno.env.get('SUPABASE_URL');
        const srk = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
        if (key && url && srk) {
          const sb = createClient(url, srk);
          const since = new Date(Date.now() - windowSec * 1000).toISOString();
          const { count, error } = await sb.from('ai_usage_events')
            .select('id', { count: 'exact', head: true })
            .eq('kind', kind).eq('client_key', key).gte('created_at', since);
          if (error) throw error;
          if ((count ?? 0) >= limit) {
            return new Response(JSON.stringify({ error: 'rate_limited', retry_after: windowSec }), {
              status: 429,
              headers: { ...CORS, 'Content-Type': 'application/json', 'Retry-After': String(windowSec) },
            });
          }
          await sb.from('ai_usage_events').insert({ kind, client_key: key });
          // Ménage occasionnel (1 appel sur 200) : on ne garde pas plus d'un jour d'historique pour ces compteurs.
          if (Math.random() < 0.005) {
            await sb.from('ai_usage_events').delete()
              .like('kind', 'api:%').lt('created_at', new Date(Date.now() - 86_400_000).toISOString());
          }
        }
      } catch (err) {
        console.warn(`[guard:${name}] limiter unavailable, request allowed:`, err);
      }
    }
    return handler(req);
  };
}
