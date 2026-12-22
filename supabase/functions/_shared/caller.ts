// Identifie l'appelant d'une fonction : utilisateur connecté, clé de service (appel interne) ou visiteur anonyme.
// La clé publique du site (« anon ») passe la vérification JWT de Supabase : elle ne prouve donc rien.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4';

export type Caller = { kind: 'user'; id: string; email: string | null } | { kind: 'service' } | { kind: 'anon' };

export async function identifyCaller(req: Request): Promise<Caller> {
  const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '').trim();
  if (!token) return { kind: 'anon' };
  const srk = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (srk && token === srk) return { kind: 'service' };
  try {
    const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!);
    const { data, error } = await sb.auth.getUser(token);
    if (error || !data?.user) return { kind: 'anon' };
    return { kind: 'user', id: data.user.id, email: data.user.email ?? null };
  } catch {
    return { kind: 'anon' };
  }
}

export function esc(v: unknown, max = 120): string {
  return String(v ?? '').slice(0, max)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
