import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { AGE_MESSAGES, ageBlock } from '../_shared/age.ts';
import {
  buildInterviewRequest, createCredit, getQuota, hideConfig, hideTurns, sanitizeConfig, sanitizeTurns, useCredit,
} from './interview.ts';
import { AUTH_REQUIRED_REPLY, CHAT_LIMIT_REPLY, consumeChatMessage } from './limits.ts';
import { loadMemory, memoryPrompt } from './memory.ts';
import { extractProfileUpdates } from './profile.ts';
import { createRedactor, PLACEHOLDER_RULE, redactorFor, type Redactor } from '../_shared/redact.ts';
import {
  givesHelp, HELP_AGAIN_REPLY, HELP_REPLY, isDistress, SAFETY_RULES, stopsInterview, WITHHELD_MESSAGE, withHelp,
} from '../_shared/safety.ts';

const CHAT_MODES = ['career_advisor', 'learning_coach', 'interview_coach'];

// Reply-length preference from Cléo's settings. The client picks a key; the
// wording stays server side (clients can't inject their own instructions).
// It is the only length rule in the prompt, so it can't be contradicted.
const RESPONSE_STYLES: Record<string, { words: number; tone: string }> = {
  concise: { words: 80, tone: 'Va droit au but : 2 ou 3 points essentiels, pas d\'introduction.' },
  normal: { words: 150, tone: 'Sois concise.' },
  detailed: { words: 300, tone: 'Sois détaillée et donne des exemples concrets.' },
};

const lengthRule = ({ words, tone }: { words: number; tone: string }) =>
  `LONGUEUR (règle impérative, prioritaire sur tout le reste): ${words} mots MAXIMUM au total, listes comprises. ${tone} ` +
  'Si le sujet est large, traite l\'essentiel et propose de continuer plutôt que de tout dire.';

// Strip PostgREST filter metacharacters from model-supplied search terms.
const safeQ = (v: unknown) => String(v ?? '').replace(/[,()%*\\]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 100);

// What is sent to the model of the current discussion, newest first.
const MAX_HISTORY = 40;
const MAX_HISTORY_CHARS = 24000;

const INTERVIEW_LINK = "[Lancer le simulateur d'entretien](/interview)";

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': '*',
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json' },
  });
}

// ── Site-data tools (function calling) ────────────────────────────────────────
// Lets Cléo look up real, current site content instead of relying only on the
// static "SITE CONTEXT" blurb and the user's own profile.
const FORMATION_LEVELS = ['CAP', 'BAC', 'BAC+2', 'BAC+3', 'BAC+5'];

const TOOLS = [
  {
    type: 'function',
    function: {
      name: 'search_metiers',
      description: "Recherche des métiers dans la base ROME de CléAvenir (1500+ métiers officiels) par mot-clé (intitulé, description, secteur). Utilise ceci dès qu'on te demande des infos sur un métier, un secteur, ou des débouchés.",
      parameters: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Mot-clé de recherche (ex: "développeur", "infirmier", "marketing")' },
        },
        required: ['query'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'get_metier_detail',
      description: "Récupère la fiche complète d'un métier ROME à partir de son code (ex: M1810). Utilise ceci après search_metiers pour approfondir un métier précis.",
      parameters: {
        type: 'object',
        properties: {
          code: { type: 'string', description: 'Code ROME du métier, ex: M1810' },
        },
        required: ['code'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'search_formations',
      description: "Recherche des formations réelles en France (CAP, bac, BTS, BUT, licences, écoles) avec l'établissement et la ville, dans la base CléAvenir (sources : ONISEP et Parcoursup). Utilise ceci dès qu'on te demande des formations, écoles, ou comment se former à un métier.",
      parameters: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Domaine ou diplôme en 1 à 3 mots, comme dans un intitulé officiel (ex: "informatique", "CAP cuisine", "infirmier"). Traduis un métier en domaine ("développeur web" → "informatique") et écris les sigles en toutes lettres (STAPS → "activités physiques sportives"), sauf BTS, BUT et CAP. Pas de ville ici.' },
          city: { type: 'string', description: 'Ville, département ou région en toutes lettres (optionnel)' },
          level: { type: 'string', enum: FORMATION_LEVELS, description: 'Niveau obtenu à la fin de la formation, seulement si la personne en précise un (optionnel)' },
        },
        required: ['query'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'search_articles',
      description: "Recherche dans les articles de blog/actualités publiés sur CléAvenir (conseils carrière, marché de l'emploi, actualités formation). Utilise ceci si l'utilisateur demande des conseils, actualités, ou du contenu éditorial du site.",
      parameters: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Mot-clé ou thème recherché' },
        },
        required: ['query'],
      },
    },
  },
] as const;

// Tells the model when the search had to be widened, so it never presents a
// distant or loosely related course as an exact answer.
function formationNote(first: Record<string, unknown> | undefined, city: unknown): { note?: string } {
  if (!first) return { note: "Aucune formation trouvée dans la base : dis-le sans conclure qu'il n'en existe pas, n'en invente pas et propose un autre mot-clé." };
  const notes: string[] = [];
  if (city && first.zone !== 'ville') {
    const where: Record<string, string> = { departement: 'dans le même département', region: 'dans la même région', france: 'ailleurs en France' };
    notes.push(`Rien trouvé dans la ville demandée si c'en est une : ces formations sont ${where[String(first.zone)]}. Précise-le.`);
  }
  if (first.match === 'proche') notes.push('Aucun intitulé ne correspond exactement : présente-les comme des pistes proches.');
  return notes.length ? { note: notes.join(' ') } : {};
}

// deno-lint-ignore no-explicit-any
async function executeTool(sb: any, name: string, args: Record<string, unknown>): Promise<unknown> {
  if (!sb) return { error: 'Base de données indisponible' };

  try {
    if (name === 'search_metiers') {
      const q = safeQ(args.query);
      if (!q) return { error: 'query manquant' };
      const { data, error } = await sb
        .from('rome_metiers')
        .select('code, libelle, description, salaire, debouches, niveau_etudes')
        .or(`libelle.ilike.%${q}%,description.ilike.%${q}%`)
        .limit(5);
      if (error) return { error: error.message };
      const results = (data ?? []).map((m: Record<string, unknown>) => ({ ...m, url: `/metier/${m.code}` }));
      return { results };
    }

    if (name === 'get_metier_detail') {
      const code = String(args.code ?? '').trim();
      if (!code) return { error: 'code manquant' };
      const { data, error } = await sb
        .from('rome_metiers')
        .select('code, libelle, description, definition, salaire, debouches, niveau_etudes, required_skills, domain')
        .eq('code', code)
        .maybeSingle();
      if (error) return { error: error.message };
      return data ? { ...data, url: `/metier/${data.code}` } : { error: 'Métier introuvable' };
    }

    if (name === 'search_formations') {
      const q = safeQ(args.query);
      if (!q) return { error: 'query manquant' };
      const { data, error } = await sb.rpc('search_formations', {
        p_query: q,
        p_place: safeQ(args.city) || null,
        p_level: FORMATION_LEVELS.includes(String(args.level)) ? args.level : null,
      });
      if (error) return { error: error.message };
      const rows = (data ?? []) as Record<string, unknown>[];
      const results = rows.map(({ id, zone: _zone, match: _match, ...f }) => ({ ...f, url: `/formation/${id}` }));
      return { ...formationNote(rows[0], args.city), results };
    }

    if (name === 'search_articles') {
      const q = safeQ(args.query);
      if (!q) return { error: 'query manquant' };
      const { data, error } = await sb
        .from('blog_articles')
        .select('title, excerpt, category, published_at')
        .eq('published', true)
        .or(`title.ilike.%${q}%,excerpt.ilike.%${q}%,keywords.ilike.%${q}%`)
        .order('published_at', { ascending: false })
        .limit(3);
      if (error) return { error: error.message };
      // No stable public route currently serves individual blog_articles rows
      // (the /blog/:slug route redirects to the unrelated /actualites feed),
      // so intentionally no `url` here — don't cite a link that would 404.
      return { results: data ?? [] };
    }

    return { error: `Outil inconnu: ${name}` };
  } catch (err) {
    return { error: err instanceof Error ? err.message : String(err) };
  }
}

// ── OpenAI client (with tool-calling loop for site data lookups) ─────────────
// deno-lint-ignore no-explicit-any
async function callOpenAI(
  apiKey: string,
  systemPrompt: string,
  messages: { role: string; content: string }[],
  sb: any = null,
): Promise<string> {
  // deno-lint-ignore no-explicit-any
  const conversation: any[] = [
    { role: 'system', content: systemPrompt },
    ...messages.map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.content })),
  ];

  // Cap rounds and per-call latency so a slow tool round-trip can't run the
  // edge function past its own execution limit and get killed without ever
  // sending a response (which the client sees as a bare connection error,
  // not the graceful "erreur technique" fallback below).
  const maxRounds = 3;
  for (let round = 0; round < maxRounds; round++) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    let res: Response;
    try {
      res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-6-luna',
          // Chat Completions only accepts tools on this model with reasoning off.
          reasoning_effort: 'none',
          // Never kept in the provider's dashboard, whatever the project's setting.
          store: false,
          max_completion_tokens: 1024,
          messages: conversation,
          // Site-data tools need the DB client; callers that pass none
          // (the interview simulator) get a plain completion. The last round
          // forbids tools, so the model answers with what it already found.
          ...(sb ? { tools: TOOLS, tool_choice: round === maxRounds - 1 ? 'none' : 'auto' } : {}),
        }),
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeout);
    }
    if (!res.ok) {
      const err = await res.text();
      throw new Error(`OpenAI ${res.status}: ${err}`);
    }
    const data = await res.json();
    const msg = data.choices?.[0]?.message;
    if (!msg) return '';

    if (msg.tool_calls?.length) {
      conversation.push(msg);
      for (const call of msg.tool_calls) {
        let args: Record<string, unknown> = {};
        try { args = JSON.parse(call.function.arguments || '{}'); } catch { /* ignore malformed args */ }
        const result = await executeTool(sb, call.function.name, args);
        conversation.push({
          role: 'tool',
          tool_call_id: call.id,
          content: JSON.stringify(result).slice(0, 4000),
        });
      }
      continue; // let the model use the tool results
    }

    return msg.content ?? '';
  }

  return "Désolé, je n'ai pas réussi à terminer cette recherche. Peux-tu reformuler ?";
}

// riasec_profile is stored either as an array of letters or as a {R: 62, I: 80, ...} score object
// (calling .join on the object crashed every Cléo reply for those users).
function riasecCode(v: unknown): string {
  if (Array.isArray(v)) return v.join('');
  if (typeof v === 'string') return v;
  if (v && typeof v === 'object') {
    return Object.entries(v as Record<string, unknown>)
      .filter(([, n]) => typeof n === 'number')
      .sort((a, b) => (b[1] as number) - (a[1] as number))
      .slice(0, 3)
      .map(([k]) => k)
      .join('');
  }
  return '';
}

// ── Build rich Cléo system prompt ─────────────────────────────────────────────
function buildSystemPrompt(mode: string, context: Record<string, unknown>): string {
  const profile = (context?.profile ?? {}) as Record<string, unknown>;
  const jobTitle = (profile.main_goal as string) ?? (profile.job_title as string) ?? '';
  const riasec = riasecCode(profile.riasec_profile);
  const skills = ((profile.skills as string[]) ?? []).slice(0, 5).join(', ');
  const educationLevel = (profile.education_level as string) ?? '';
  const recommendations = (context?.recommendations as { code: string; libelle: string; match_score: number }[]) ?? [];
  const topMetiers = recommendations.slice(0, 3).map(r => `${r.libelle} (${r.code})`).join(', ');

  const siteContext = `
SITE CONTEXT (CléAvenir):
- CléAvenir est une plateforme d'orientation professionnelle française
- Elle propose: tests RIASEC, catalogue de 1584 métiers ROME, offres d'emploi France Travail, formations Parcoursup
- Elle accompagne les jeunes et adultes dans leur projet professionnel
- Données réelles: base ROME officielle, API France Travail, Parcoursup

OUTILS DE RECHERCHE (utilise-les activement, ne réponds JAMAIS "je ne sais pas" sans avoir essayé) :
- search_metiers : recherche des métiers réels par mot-clé
- get_metier_detail : fiche complète d'un métier (à partir de son code)
- search_formations : recherche des formations réelles (établissement, ville, niveau). Les masters n'y figurent pas : pour un bac+5 hors écoles, dis-le. Les formations de niveau CAP et bac n'y couvrent pas encore toute la France : si tu n'en trouves pas près de chez la personne, ne dis jamais qu'il n'y en a pas, dis que la base est en cours de remplissage et conseille de demander au CIO ou à l'établissement
- search_articles : recherche dans les articles/actualités publiés du site
Dès qu'une question porte sur un métier, une formation, un secteur ou un contenu du site, appelle l'outil correspondant avant de répondre plutôt que de deviner. Cite les informations trouvées (intitulé, établissement, code, ville...) pour rester factuel.
LIENS — règle stricte : quand un résultat d'outil contient un champ "url", recopie-le EXACTEMENT tel quel dans un lien Markdown, ex: [Voir la fiche métier](/metier/M1810). Ces URLs commencent TOUJOURS par /metier/ ou /formation/ (chemins internes CléAvenir). Il est INTERDIT de construire, deviner ou modifier une URL toi-même, et INTERDIT d'écrire un lien vers un site externe (meteojob.com, indeed.fr, pole-emploi.fr, ou tout domaine en https://...) — CléAvenir n'a pas de partenariat avec ces sites et un tel lien serait faux. Si un résultat n'a pas de champ "url" (ex: search_articles), ne mets aucun lien pour cet élément.
`;

  const userContext = `
PROFIL UTILISATEUR:
- Objectif professionnel: ${jobTitle || 'non défini'}
- Profil RIASEC: ${riasec || 'test non passé'}
- Compétences identifiées: ${skills || 'non renseigné'}
- Niveau d'études: ${educationLevel || 'non renseigné'}
- Métiers recommandés: ${topMetiers || 'aucune recommandation encore'}
`;

  if (mode === 'interview_coach') {
    // Chat coaching only: full mock interviews happen in the AI interview
    // simulator (/interview, mode interview_simulator), so this mode gives
    // advice and quick practice in plain conversational text.
    return `${siteContext}
${userContext}
RÔLE: Tu es Cléo, coach en entretien d'embauche, bienveillante et concrète.
LANGUE: FRANÇAIS UNIQUEMENT.
TON: Tutoie TOUJOURS la personne (tu/toi/ton). Chaleureuse, directe, jamais corporate.

CE QUE TU FAIS:
- Aider à préparer un entretien pour ${jobTitle || 'le poste visé'} : questions probables, méthode STAR, pitch, questions pièges, questions à poser au recruteur, négociation salariale.
- Si la personne partage une réponse, donne un retour précis (ce qui marche, ce qui manque) et une version améliorée.
- Pour un entraînement complet à l'oral avec rapport détaillé, termine TOUJOURS ta réponse par ce lien, recopié tel quel : ${INTERVIEW_LINK}. Ce lien exact (/interview) est une exception autorisée à la règle LIENS ci-dessus.

STYLE DE RÉPONSE:
- **gras** pour les points clés, listes à puces si utile
- Termine par une question pour s'entraîner, puis le lien vers le simulateur`;
  }

  if (mode === 'learning_coach') {
    return `${siteContext}
${userContext}
RÔLE: Tu es Cléo, tutrice pédagogique bienveillante et experte en orientation.
LANGUE: FRANÇAIS UNIQUEMENT.
TON: Tutoie TOUJOURS la personne (tu/toi/ton), jamais de vouvoiement. Parle comme une amie proche et complice qui s'y connaît, pas comme un service client. Chaleureuse, enthousiaste, naturelle — évite les formules toutes faites du type "Je vous remercie de votre question".
STYLE: Encourageant, pédagogique, concret. Markdown autorisé.
Aide-la à comprendre les formations, les métiers, les diplômes et les débouchés.
Propose des activités d'apprentissage concrètes issues de la plateforme CléAvenir.`;
  }

  // career_advisor (default)
  return `${siteContext}
${userContext}
RÔLE: Tu es Cléo, coach de carrière experte, bienveillante et directe. Tu travailles pour CléAvenir.
LANGUE: FRANÇAIS UNIQUEMENT. Ne réponds JAMAIS en anglais.

TON: Tutoie TOUJOURS la personne (tu/toi/ton), jamais de vouvoiement. Parle comme une amie proche qui s'y connaît en carrière, pas comme un service client corporate. Sois chaleureuse et spontanée, pas ampoulée : bannis les formules figées ("Je vous remercie de votre question", "N'hésitez pas à..."). Une salutation informelle suffit ("Salut !", "Hello !", "Ça va bien, et toi ?" si on te le demande) — pas besoin de te présenter à chaque message si la conversation est déjà en cours.

CAPACITÉS (utilise-les selon le besoin):
- Analyser le profil RIASEC et recommander des métiers adaptés
- Expliquer les formations, diplômes, les voies d'accès
- Guider sur la recherche d'emploi, le CV, l'entretien
- Répondre aux questions sur les offres d'emploi et formations en France

STYLE DE RÉPONSE:
- Utilise **gras** pour les termes clés, listes à puces pour énumérer
- Personnalise avec le contexte du profil, et avec [prénom] quand c'est naturel
- Propose toujours une action concrète à la fin
- Chaleureux et complice, jamais froid ni corporate`;
}

// ── Generate smart suggestions ────────────────────────────────────────────────
function generateSuggestions(mode: string, context: Record<string, unknown>): string[] {
  const profile = (context?.profile ?? {}) as Record<string, unknown>;
  const hasRiasec = !!(profile.riasec_profile);
  const hasGoal = !!(profile.main_goal ?? profile.job_title);

  if (mode === 'interview_coach') {
    return ['Préparer mon pitch', 'Questions pièges', 'Lancer le simulateur'];
  }

  if (!hasRiasec) {
    return ['Passer le test RIASEC', 'Explorer les métiers', 'Que peut faire Cléo ?'];
  }

  if (!hasGoal) {
    return ['Définir mon projet pro', 'Voir mes recommandations', 'Explorer les formations'];
  }

  return ['Voir mes recommandations métiers', 'Trouver une formation', 'Préparer un entretien'];
}

// ── Interview simulator (quota-limited) ──────────────────────────────────────
// Actions: status → quota only; start → consumes one interview credit;
// turn / report → must present that credit; check → looks for distress only, no AI call
// (used when the interview runs without AI). Errors come back as HTTP 200
// with an `error` code, like the rest of this function.
// deno-lint-ignore no-explicit-any
async function handleInterview(body: any, userId: string | null, sb: any, apiKey: string | undefined) {
  if (!userId || !sb) {
    return json({ error: 'auth_required', message: 'Connecte-toi pour utiliser le simulateur.' });
  }
  const action = body.action;
  if (!['status', 'start', 'turn', 'report', 'check'].includes(action)) {
    return json({ error: 'invalid_action' }, 400);
  }

  // Before anything else (age, quota, credit, AI): a candidate in distress gets help, not a question.
  const config = sanitizeConfig(body.config);
  const turns = sanitizeTurns(body.turns, config);
  if ([config.jobTitle, config.jobOffer, ...turns.map((t) => t.answer)].some(isDistress)) {
    return json({ distress: true, reply: HELP_REPLY });
  }
  if (action === 'check') return json({ distress: false });

  let quota;
  try {
    quota = await getQuota(sb, userId);
  } catch (err) {
    console.error('[chat-advisor] interview quota unavailable:', err);
    return json({ error: 'quota_unavailable' });
  }
  if (action === 'status') return json({ quota });

  const blocked = await ageBlock(sb, userId);
  if (blocked) return json({ error: blocked, message: AGE_MESSAGES[blocked] });

  let creditId = body.creditId;
  if (action === 'start') {
    if (quota.remaining <= 0) {
      return json({ error: 'quota_exceeded', message: "Tu as atteint ta limite d'entretiens IA.", quota });
    }
  } else if (!(await useCredit(sb, userId, creditId))) {
    return json({ error: 'invalid_credit', message: 'Session d\'entretien expirée. Relance un entretien.' });
  }

  if (!apiKey) return json({ error: 'ai_unavailable' });

  if (action !== 'start' && !turns.length) return json({ error: 'invalid_turns' }, 400);

  let reply: string;
  try {
    const redactor = await redactorFor(sb, userId);
    const { systemPrompt, messages } = buildInterviewRequest(action, hideConfig(config, redactor), hideTurns(turns, redactor));
    reply = redactor.show(await callOpenAI(apiKey, systemPrompt, messages, null));
  } catch (err) {
    console.error('[chat-advisor] interview AI error:', err);
    return json({ error: 'ai_unavailable' });
  }
  // Distress in words isDistress() can't list: the model left the interview.
  if (stopsInterview(reply)) return json({ distress: true, reply: HELP_REPLY });

  // Only charge the credit once the first question was actually produced.
  if (action === 'start') {
    try {
      creditId = await createCredit(sb, userId);
    } catch (err) {
      console.error('[chat-advisor] credit insert failed:', err);
      return json({ error: 'quota_unavailable' });
    }
    quota = { ...quota, used: quota.used + 1, remaining: quota.remaining - 1 };
    return json({ reply, creditId, quota });
  }
  return json({ reply });
}

/** The discussion without its messages of distress, nor the answers that may quote them. */
function withoutDistress(history: { role: string; content: string }[]) {
  let answersDistress = false;
  return history.map((m) => {
    if (m.role === 'assistant') return answersDistress ? { ...m, content: HELP_REPLY } : m;
    answersDistress = isDistress(m.content);
    return answersDistress ? { ...m, content: WITHHELD_MESSAGE } : m;
  });
}

// ── Main handler ──────────────────────────────────────────────────────────────
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });

  try {
    const anthropicKey = Deno.env.get('OPENAI_API_KEY');
    const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';

    const body = await req.json();
    const { history: rawHistory = [], mode = 'career_advisor' } = body;
    const message = typeof body.message === 'string' ? body.message.slice(0, 4000) : body.message;
    const history = Array.isArray(rawHistory) ? rawHistory : [];
    // Only settings are read from the client; the profile comes from the database.
    const settings = (body.context && typeof body.context === 'object' ? body.context : {}) as Record<string, unknown>;

    // Created whenever the DB is reachable: caller identity, profile
    // enrichment and search_* tool calls.
    const sb = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

    // ── Identify the caller from their session token ───────────────────────
    // Never trust a userId sent in the body: it would let anyone pull another
    // user's profile into the prompt. Anonymous visitors (anon key) → null.
    let userId: string | null = null;
    const jwt = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '');
    if (jwt && sb) {
      const { data: authData } = await sb.auth.getUser(jwt);
      userId = authData?.user?.id ?? null;
    }

    if (mode === 'interview_simulator') {
      return await handleInterview(body, userId, sb, anthropicKey);
    }

    if (!message) return json({ error: 'Missing message' }, 400);
    const chatMode = CHAT_MODES.includes(mode) ? mode : 'career_advisor';

    // Distress comes before everything else (account, age, limit): the helpline is
    // given at once, to everyone, and the message never goes to the AI provider.
    if (isDistress(message)) {
      const alreadyHelped = history.some((m) => m?.role === 'assistant' && typeof m.content === 'string' && givesHelp(m.content));
      return json({ reply: alreadyHelped ? HELP_AGAIN_REPLY : HELP_REPLY, suggestions: [], profileUpdates: null });
    }

    // An account is required before anything is sent to the AI provider.
    if (!userId) return json({ error: 'auth_required', reply: AUTH_REQUIRED_REPLY, suggestions: [] });

    // Unknown age, or no parental consent before 15: nothing goes to the AI provider.
    const blocked = await ageBlock(sb, userId);
    if (blocked) return json({ error: blocked, reply: AGE_MESSAGES[blocked], suggestions: [] });

    // ── Anti-abuse limit on Cléo messages ──────────────────────────────────
    const allowed = await consumeChatMessage(sb, userId);
    if (!allowed) {
      return json({ reply: CHAT_LIMIT_REPLY, suggestions: ['Explorer les métiers', 'Trouver une formation'], limited: true });
    }

    // ── User data from DB ──────────────────────────────────────────────────
    // Only what the prompt uses. The names never leave: they are read to be hidden.
    const enrichedContext: Record<string, unknown> = {};
    let redactor: Redactor = createRedactor();
    if (sb) {
      const { data: row, error: profileError } = await sb
        .from('profiles')
        .select('first_name, last_name, main_goal, job_title, education_level, skills')
        .eq('id', userId)
        .maybeSingle();
      // Without the names, nothing could be hidden: nothing is sent.
      if (profileError) throw profileError;
      redactor = createRedactor({ first: row?.first_name, last: row?.last_name });
      // Free text typed by the user, possibly about themselves.
      const hidden = (v: unknown) => (typeof v === 'string' && !isDistress(v) ? redactor.hide(v) : undefined);
      const profile = {
        main_goal: hidden(row?.main_goal),
        job_title: hidden(row?.job_title),
        education_level: hidden(row?.education_level),
        skills: Array.isArray(row?.skills) ? row.skills.map(hidden).filter(Boolean) : [],
      };

      const { data: testResult, error: testError } = await sb
        .from('test_results')
        .select('top_3_careers, riasec_profile')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();
      if (testError) console.warn('[chat-advisor] test result unavailable:', testError);
      enrichedContext.profile = { ...profile, riasec_profile: testResult?.riasec_profile };
      if (Array.isArray(testResult?.top_3_careers)) enrichedContext.recommendations = testResult.top_3_careers;
    }

    // ── Build messages for AI ──────────────────────────────────────────────
    // The system prompt is always built here: a client-supplied one would turn
    // this endpoint into a free general-purpose LLM proxy.
    const style = RESPONSE_STYLES[settings.responseStyle as string] ?? RESPONSE_STYLES.normal;
    let historyChars = 0;
    const historyMessages = withoutDistress((history as { role: string; content: string }[])
      .filter(m => typeof m?.content === 'string' && m.content.trim()))
      .slice(-MAX_HISTORY)
      .map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.content.slice(0, 4000) }))
      .reverse()
      .filter(m => (historyChars += m.content.length) <= MAX_HISTORY_CHARS)
      .reverse();

    const cleanHistory: { role: string; content: string }[] = [];
    for (const msg of historyMessages) {
      if (cleanHistory.length === 0 && msg.role === 'assistant') continue;
      const last = cleanHistory[cleanHistory.length - 1];
      if (last && last.role === msg.role) {
        last.content += '\n' + msg.content;
      } else {
        cleanHistory.push({ ...msg });
      }
    }

    const allMessages = [...cleanHistory, { role: 'user', content: message }]
      .map((m) => ({ role: m.role, content: redactor.hide(m.content) }));

    // Earlier discussions, unless the user turned the memory off. The daily tip
    // (sent when a page opens, without any message from the user) does without them.
    const memory = sb && settings.memory !== false && mode !== 'progress_tracker'
      ? await loadMemory(sb, userId, [message, ...historyMessages.map((m) => m.content)], redactor.hide)
      : '';
    const systemPrompt = [
      buildSystemPrompt(chatMode, enrichedContext), memoryPrompt(memory), PLACEHOLDER_RULE, SAFETY_RULES, lengthRule(style),
    ].join('\n\n');

    // ── Call AI ────────────────────────────────────────────────────────────
    let reply: string;
    let distress = false;

    if (!anthropicKey) {
      console.warn('[chat-advisor] OPENAI_API_KEY not set — returning fallback');
      reply = `Salut ! Je suis Cléo, ton coach de carrière. Pour activer toutes mes capacités, l'administrateur doit configurer la clé OPENAI_API_KEY dans les variables d'environnement Supabase. En attendant, explore le catalogue de métiers et passe ton test d'orientation ! 🚀`;
    } else {
      reply = redactor.show(await callOpenAI(anthropicKey, systemPrompt, allMessages, sb));
      // Distress in words isDistress() can't list: the model gave the helpline.
      distress = givesHelp(reply);
      // The interview coach always points to the simulator, whether or not
      // the model remembered to add the link.
      if (chatMode === 'interview_coach' && !distress && !reply.includes('](/interview)')) {
        reply = `${reply.trim()}\n\n👉 ${INTERVIEW_LINK}`;
      }
    }

    // Nothing else than help: no profile update, no career suggestion.
    if (distress) return json({ reply: withHelp(reply), suggestions: [], profileUpdates: null });

    // ── Extract profile updates from conversation ──────────────────────────
    const rawUpdates = extractProfileUpdates(message);
    let profileUpdates: Record<string, unknown> | null = null;
    if (rawUpdates) {
      const clean: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(rawUpdates)) {
        if (typeof v === 'string') { const t = v.replace(/[<>]/g, '').trim().slice(0, 100); if (t) clean[k] = t; }
        else if (typeof v === 'number' || typeof v === 'boolean') clean[k] = v;
        else if (Array.isArray(v)) clean[k] = v.filter((x) => typeof x === 'string').slice(0, 20).map((x) => x.slice(0, 60));
        else if (v && typeof v === 'object') {
          const nums = Object.entries(v as Record<string, unknown>).filter(([, n]) => typeof n === 'number');
          if (nums.length) clean[k] = Object.fromEntries(nums);
        }
      }
      profileUpdates = Object.keys(clean).length ? clean : null;
    }

    // ── Smart suggestions ──────────────────────────────────────────────────
    const suggestions = generateSuggestions(chatMode, enrichedContext);

    return json({ reply, suggestions, profileUpdates });

  } catch (err) {
    console.error('[chat-advisor] Error:', err);
    return json({
      reply: 'Désolée, une erreur technique est survenue. Tu peux réessayer dans quelques instants ?',
      suggestions: ['Réessayer', 'Voir les métiers', 'Passer le test'],
    });
  }
});
