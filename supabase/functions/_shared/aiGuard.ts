// Entrée commune des fonctions IA appelées directement par le site : compte obligatoire,
// âge vérifié, taille de requête limitée, quota par utilisateur et par jour.
//
// La clé publique du site passe la vérification JWT de Supabase : seul getAuthedUser() prouve
// qu'un vrai compte appelle. En cas de doute (quota illisible), on refuse : rien ne part chez le fournisseur.
import { createClient } from '@supabase/supabase-js';
import { AGE_MESSAGES, ageBlock } from './age.ts';
import { HELP_REPLY, isDistress } from './safety.ts';
import { corsFor, getAuthedUser, json } from './auth.ts';

const DAY_MS = 86_400_000;

export interface AiGuardOptions {
  /** Nom du compteur dans ai_usage_events. */
  kind: string;
  /** Nombre d'appels autorisés par utilisateur sur 24 heures glissantes. */
  perDay: number;
  /** Taille maximale du corps de la requête, en octets. */
  maxBytes: number;
  /** L'utilisateur y écrit librement : un message de détresse reçoit les numéros d'aide, sans appel à l'IA. */
  freeText?: boolean;
}

const mentionsDistress = (v: unknown): boolean =>
  typeof v === 'object' && v !== null ? Object.values(v).some(mentionsDistress) : isDistress(v);

export interface AiCall {
  // deno-lint-ignore no-explicit-any
  body: any;
  userId: string;
  // deno-lint-ignore no-explicit-any
  admin: any;
  cors: Record<string, string>;
  /** Compte l'appel, ou renvoie la réponse de refus. À appeler après validation, juste avant le fournisseur. */
  consume: () => Promise<Response | null>;
}

/** Lit le corps sans jamais dépasser maxBytes en mémoire. */
async function readLimited(req: Request, maxBytes: number): Promise<string | null> {
  if (Number(req.headers.get('content-length') ?? 0) > maxBytes) return null;
  if (!req.body) return '';
  const chunks: Uint8Array[] = [];
  let size = 0;
  for await (const chunk of req.body) {
    size += chunk.length;
    if (size > maxBytes) return null;
    chunks.push(chunk);
  }
  return await new Blob(chunks as BlobPart[]).text();
}

/** Enveloppe une fonction IA : le handler n'est exécuté que pour un compte réel et un corps JSON valide. */
export function aiFunction(opts: AiGuardOptions, handler: (call: AiCall) => Promise<Response>) {
  return async (req: Request): Promise<Response> => {
    const cors = corsFor(req);
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405, cors);

    try {
      const user = await getAuthedUser(req);
      if (!user) return json({ error: 'auth_required', message: 'Connecte-toi pour utiliser cette fonction.' }, 401, cors);

      const raw = await readLimited(req, opts.maxBytes);
      if (raw === null) return json({ error: 'too_large', message: 'Le texte envoyé est trop long.' }, 413, cors);
      let body: unknown;
      try { body = JSON.parse(raw); } catch { body = null; }
      if (!body || typeof body !== 'object' || Array.isArray(body)) return json({ error: 'invalid_body' }, 400, cors);

      if (opts.freeText && mentionsDistress(body)) return json({ error: 'distress', message: HELP_REPLY }, 422, cors);

      const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
      const blocked = await ageBlock(admin, user.id);
      if (blocked) return json({ error: blocked, message: AGE_MESSAGES[blocked] }, 403, cors);

      const consume = async () => {
        const since = new Date(Date.now() - DAY_MS).toISOString();
        const { count, error } = await admin.from('ai_usage_events').select('id', { count: 'exact', head: true })
          .eq('kind', opts.kind).eq('user_id', user.id).gte('created_at', since);
        if (error) throw error;
        if ((count ?? 0) >= opts.perDay) {
          return json({ error: 'quota_exceeded', message: 'Tu as atteint la limite du jour. Reviens demain !' }, 429, cors);
        }
        const { error: insertError } = await admin.from('ai_usage_events').insert({ kind: opts.kind, user_id: user.id });
        if (insertError) throw insertError;
        return null;
      };

      return await handler({ body, userId: user.id, admin, cors, consume });
    } catch (err) {
      // Le détail reste dans les journaux : il peut contenir le message du fournisseur.
      console.error(`[${opts.kind}]`, err);
      return json({ error: 'internal_error', message: 'Service indisponible pour le moment.' }, 500, cors);
    }
  };
}
