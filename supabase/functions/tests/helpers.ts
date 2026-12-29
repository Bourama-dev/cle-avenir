// Fait tourner une fonction sans réseau : Supabase et les fournisseurs sont simulés.
// Lancer : deno test -A --no-lock --config supabase/functions/tests/deno.json supabase/functions/tests

export const USER = '11111111-1111-4111-8111-111111111111';
export const SCHOOL = '22222222-2222-4222-8222-222222222222';

const ENV = {
  SUPABASE_URL: 'https://db.test',
  SUPABASE_SERVICE_ROLE_KEY: 'service',
  SUPABASE_ANON_KEY: 'anon',
  OPENAI_API_KEY: 'k', HUGGING_FACE_ACCESS_TOKEN: 'k', HF_TOKEN: 'k', ELEVENLABS_API_KEY: 'k',
  SLACK_WEBHOOK_NOUVELLE_UTILISATEUR: 'https://slack.test/hook',
};
for (const [k, v] of Object.entries(ENV)) Deno.env.set(k, v);

export type Handler = (req: Request) => Response | Promise<Response>;

const loaded = new Map<string, Handler>();

/** Importe une fonction (une seule fois) et renvoie son handler. */
export async function load(name: string): Promise<Handler> {
  if (loaded.has(name)) return loaded.get(name)!;
  let handler: Handler | undefined;
  const serve = Deno.serve;
  // deno-lint-ignore no-explicit-any
  (Deno as any).serve = (h: Handler) => { handler = h; };
  try {
    await import(`../${name}/index.ts`);
  } finally {
    // deno-lint-ignore no-explicit-any
    (Deno as any).serve = serve;
  }
  loaded.set(name, handler!);
  return handler!;
}

/** Sauf indication contraire, l'utilisateur est majeur. */
const DEFAULT_TABLES: Record<string, unknown[]> = { profiles: [{ date_of_birth: '2000-01-01' }] };

export interface World {
  /** Lignes renvoyées par table (GET). */
  tables?: Record<string, unknown[]>;
  /** Nombre renvoyé pour un comptage. */
  counts?: Record<string, number>;
  rpc?: Record<string, unknown>;
  /** Réponse d'un fournisseur (OpenAI, Hugging Face, ElevenLabs, Slack). */
  provider?: (url: string, body: string) => Response;
  storage?: (method: string, path: string, body: string) => unknown;
}

export interface Call { url: string; method: string; body: string }

/** Remplace fetch pendant fn et renvoie les appels sortants. « user » est le seul jeton d'un vrai compte. */
export async function withWorld(world: World, fn: (calls: { all: Call[]; provider: Call[]; writes: Call[] }) => Promise<void>) {
  const original = globalThis.fetch;
  const calls = { all: [] as Call[], provider: [] as Call[], writes: [] as Call[] };
  const reply = (body: unknown, status = 200, headers = {}) =>
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...headers } });

  globalThis.fetch = async (input: string | URL | Request, init?: RequestInit) => {
    const req = new Request(input, init);
    const url = new URL(req.url);
    const call = { url: req.url, method: req.method, body: await req.text() };
    calls.all.push(call);
    if (url.host !== 'db.test') {
      calls.provider.push(call);
      return world.provider?.(req.url, call.body) ?? reply({});
    }
    const token = (req.headers.get('Authorization') ?? '').replace('Bearer ', '');
    if (url.pathname === '/auth/v1/user') {
      return token === 'user' ? reply({ id: USER, email: 'x@test.fr', aud: 'authenticated' }) : reply({ msg: 'invalid' }, 401);
    }
    if (url.pathname.startsWith('/storage/v1/')) return reply(world.storage?.(req.method, url.pathname, call.body) ?? []);
    const name = url.pathname.split('/').pop()!;
    if (url.pathname.includes('/rpc/')) {
      calls.writes.push(call);
      return reply(world.rpc?.[name] ?? null);
    }
    const single = (req.headers.get('Accept') ?? '').includes('pgrst.object');
    if (req.method === 'POST' || req.method === 'PATCH' || req.method === 'DELETE') {
      calls.writes.push(call);
      return single ? reply({ id: 'new' }, 201) : reply([{ id: 'new' }], 201);
    }
    const rows = world.tables?.[name] ?? DEFAULT_TABLES[name] ?? [];
    const count = world.counts?.[name] ?? rows.length;
    if (req.method === 'HEAD') return new Response(null, { headers: { 'Content-Range': `*/${count}` } });
    return single && rows.length ? reply(rows[0]) : reply(rows, 200, { 'Content-Range': `0-0/${count}` });
  };
  try {
    await fn(calls);
  } finally {
    globalThis.fetch = original;
  }
}

export const post = (body: unknown, token = 'user') =>
  new Request('https://fn.test/', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

export const openAi = (content: string) => () =>
  new Response(JSON.stringify({ choices: [{ message: { content } }] }), { headers: { 'Content-Type': 'application/json' } });
