import { json } from '../_shared/auth.ts';
import { aiFunction } from '../_shared/aiGuard.ts';
import { redactorFor } from '../_shared/redact.ts';

const HUGGING_FACE_API_URL = 'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2';
const MIN_TEXT = 10;
const MAX_TEXT = 3000;

Deno.serve(aiFunction({ kind: 'improve-cv', perDay: 20, maxBytes: 16_000, freeText: true }, async ({ body, userId, admin, cors, consume }) => {
  const text = typeof body.text === 'string' ? body.text.trim() : '';
  const section = String(body.section ?? '').replace(/[^\p{L}\p{N} '-]/gu, '').slice(0, 60);
  if (text.length < MIN_TEXT) return json({ success: false, error: 'Le texte est trop court pour être amélioré.' }, 400, cors);
  if (text.length > MAX_TEXT) return json({ success: false, error: `Le texte dépasse ${MAX_TEXT} caractères.` }, 413, cors);

  const hfToken = Deno.env.get('HUGGING_FACE_ACCESS_TOKEN');
  if (!hfToken) return json({ success: false, error: 'Service IA non configuré' }, 503, cors);

  const { hide, show } = await redactorFor(admin, userId);

  const refused = await consume();
  if (refused) return refused;

  const prompt = `<s>[INST] You are an expert career coach and resume writer. Rewrite the following text for a "${section}" section of a CV.
    Make it more professional, impactful, concise, and use strong action verbs.
    Keep the language French. Do not add any conversational filler, just output the improved text.
    Copy any marker in square brackets, such as [téléphone], exactly as it is.

    Original Text: "${hide(text.replace(/\[\/?INST\]|<\/?s>/gi, ''))}" [/INST]`;

  const response = await fetch(HUGGING_FACE_API_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${hfToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      inputs: prompt,
      parameters: { max_new_tokens: 500, temperature: 0.7, return_full_text: false },
    }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`Hugging Face ${response.status}: ${await response.text()}`);

  const result = await response.json();
  const improvedText = show(String(result?.[0]?.generated_text ?? '').replace(/\[\/INST\]/g, '')).trim();
  if (!improvedText) throw new Error('Hugging Face : réponse vide');
  return json({ improvedText, success: true }, 200, cors);
}));
