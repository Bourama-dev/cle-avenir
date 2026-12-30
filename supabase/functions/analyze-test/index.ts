import { json } from '../_shared/auth.ts';
import { aiFunction } from '../_shared/aiGuard.ts';
import { PLACEHOLDER_RULE, redactorFor } from '../_shared/redact.ts';

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

const str = (v: unknown, max: number) => String(v ?? '').slice(0, max);

// Le site peut envoyer tout le profil : seuls ces champs, utiles à l'analyse, partent chez le fournisseur.
const PROFILE_FIELDS = ['main_goal', 'education_level', 'skills', 'interests', 'values', 'riasec_profile'];
const pick = (v: unknown, keep: (key: string, value: unknown) => boolean) =>
  JSON.stringify(Object.fromEntries(Object.entries(v && typeof v === 'object' ? v : {}).filter(([k, x]) => keep(k, x)))).slice(0, 6000);
const profileData = (v: unknown) => pick(v, (k) => PROFILE_FIELDS.includes(k));
/** Scores du test et métier le mieux classé. */
const testData = (v: unknown) => pick(v, (k, x) => typeof x === 'number' || k === 'top_career' || PROFILE_FIELDS.includes(k));

Deno.serve(aiFunction({ kind: 'analyze-test', perDay: 20, maxBytes: 20_000, freeText: true }, async ({ body, userId, admin, cors, consume }) => {
  const { answers, profile, type } = body;
  if (!answers || typeof answers !== 'object') return json({ error: 'invalid_answers' }, 400, cors);

  const apiKey = Deno.env.get('OPENAI_API_KEY');
  if (!apiKey) return json({ error: 'ai_unavailable' }, 503, cors);

  let systemPrompt = "Tu es un expert en orientation professionnelle.";
  let userPrompt = '';

  if (type === 'enhance_match') {
    systemPrompt += " Ton but est d'expliquer pourquoi un métier correspond au profil d'un utilisateur.";
    userPrompt = `
        Métier: ${str(answers.jobTitle, 200)} (${str(answers.jobDesc, 2000)})
        Traits utilisateur: ${testData(answers.userTraits)}
        
        Génère 3 points courts (max 1 phrase chacun) expliquant pourquoi c'est un bon match. 
        Sois encourageant et précis. Réponds en JSON: { "points": ["point 1", "point 2", "point 3"] }
      `;
  } else {
    // General analysis
    systemPrompt += " Analyse les réponses au test d'orientation pour déduire le profil psychologique.";
    userPrompt = `
        Réponses ou Vecteur: ${testData(answers)}
        Profil: ${profileData(profile)}
        
        Génère une analyse concise :
        1. "superpower": La plus grande force (ex: Créativité débridée).
        2. "blindspot": Un point de vigilance.
        3. "advice": Un conseil pour la carrière.
        
        Réponds en JSON uniquement : { "superpower": "...", "blindspot": "...", "advice": "..." }
      `;
  }

  const { hide, show } = await redactorFor(admin, userId);

  const refused = await consume();
  if (refused) return refused;

  const response = await fetch(OPENAI_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: 'gpt-6-luna',
      // temperature is only accepted on this model with reasoning off.
      reasoning_effort: 'none',
      store: false,
      max_completion_tokens: 600,
      messages: [
        { role: 'system', content: systemPrompt + PLACEHOLDER_RULE },
        { role: 'user', content: hide(userPrompt) },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`OpenAI ${response.status}: ${await response.text()}`);

  const result = await response.json();
  return json(JSON.parse(show(result.choices[0].message.content)), 200, cors);
}));
