import { HfInference } from 'https://esm.sh/@huggingface/inference@2.6.4';
import { json } from '../_shared/auth.ts';
import { aiFunction } from '../_shared/aiGuard.ts';
import { redactorFor } from '../_shared/redact.ts';

const MODEL_ID = 'Qwen/Qwen3-Embedding-8B';
const MAX_TEXTS = 20;
const MAX_TEXT = 2000;

async function hashText(text: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

const parseVector = (v: unknown): number[] => (typeof v === 'string' ? JSON.parse(v) : v) as number[];

Deno.serve(aiFunction({ kind: 'embeddings', perDay: 50, maxBytes: 100_000 }, async ({ body, userId, admin, cors, consume }) => {
  const texts = body.texts;
  if (!Array.isArray(texts) || !texts.length || texts.length > MAX_TEXTS
    || texts.some((t) => typeof t !== 'string' || !t.trim() || t.length > MAX_TEXT)) {
    return json({ error: 'invalid_texts', message: `1 à ${MAX_TEXTS} textes de ${MAX_TEXT} caractères au plus.` }, 400, cors);
  }
  const hfToken = Deno.env.get('HF_TOKEN');
  if (!hfToken) return json({ error: 'Service IA non configuré' }, 503, cors);

  const { hide } = await redactorFor(admin, userId);

  const refused = await consume();
  if (refused) return refused;

  const hashes = await Promise.all(texts.map(hashText));
  const { data: rows } = await admin.from('embeddings_cache').select('text_hash, embedding')
    .in('text_hash', hashes).eq('model_version', MODEL_ID);
  const cache = new Map((rows ?? []).map((r: { text_hash: string; embedding: unknown }) => [r.text_hash, parseVector(r.embedding)]));
  const cached = hashes.map((h) => cache.has(h));
  const missing = [...new Set(hashes.filter((h) => !cache.has(h)))];

  if (missing.length) {
    const inputs = missing.map((h) => hide(texts[hashes.indexOf(h)]));
    // deno-lint-ignore no-explicit-any
    const response = await new HfInference(hfToken).featureExtraction({ model: MODEL_ID, inputs, provider: 'nebius' } as any);
    const vectors = (Array.isArray((response as unknown[])[0]) ? response : [response]) as number[][];
    if (vectors.length !== missing.length) throw new Error('nombre de vecteurs inattendu');
    missing.forEach((h, i) => cache.set(h, vectors[i]));
    // Le texte d'origine peut décrire une personne : seule son empreinte est gardée en cache.
    const { error } = await admin.from('embeddings_cache').upsert(
      missing.map((h, i) => ({ text_hash: h, text_content: '', embedding: JSON.stringify(vectors[i]), model_version: MODEL_ID })),
      { onConflict: 'text_hash' },
    );
    if (error) console.warn('[embeddings] cache non enregistré', error.message);
  }

  return json({ embeddings: hashes.map((h) => cache.get(h)), cached, hashes }, 200, cors);
}));
