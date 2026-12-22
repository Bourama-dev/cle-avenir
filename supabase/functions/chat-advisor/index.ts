import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import {
  buildInterviewRequest, createCredit, getQuota, sanitizeConfig, sanitizeTurns, useCredit,
} from './interview.ts';
import { anonymousKey, CHAT_LIMIT_REPLY, consumeChatMessage } from './limits.ts';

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

// Recursively truncate strings / arrays in client-supplied context.
function capContext(v: unknown, depth = 0): unknown {
  if (typeof v === 'string') return v.slice(0, 500);
  if (depth > 4) return undefined;
  if (Array.isArray(v)) return v.slice(0, 20).map((x) => capContext(x, depth + 1));
  if (v && typeof v === 'object') {
    return Object.fromEntries(Object.entries(v as Record<string, unknown>).slice(0, 40)
      .map(([k, x]) => [k.slice(0, 64), capContext(x, depth + 1)]));
  }
  return v;
}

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
      description: "Recherche des formations réelles (titre, organisme, ville, coût, niveau requis, débouchés) dans la base CléAvenir. Utilise ceci dès qu'on te demande des formations, écoles, ou comment se former à un métier.",
      parameters: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Mot-clé (intitulé de formation ou métier visé)' },
          city: { type: 'string', description: 'Ville ou région pour filtrer (optionnel)' },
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
      let query = sb
        .from('formations_enriched')
        .select('id, title, provider_name, description, cost, duration, required_education_level, location_city, region')
        .eq('is_active', true)
        .or(`title.ilike.%${q}%,description.ilike.%${q}%`)
        .limit(5);
      if (args.city) query = query.ilike('location_city', `%${safeQ(args.city)}%`);
      const { data, error } = await query;
      if (error) return { error: error.message };
      const results = (data ?? []).map((f: Record<string, unknown>) => ({ ...f, url: `/formation/${f.id}` }));
      return { results };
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
  const firstName = (profile.first_name as string) ?? 'l\'utilisateur';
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
- search_formations : recherche des formations réelles (ville, coût, niveau requis)
- search_articles : recherche dans les articles/actualités publiés du site
Dès qu'une question porte sur un métier, une formation, un secteur ou un contenu du site, appelle l'outil correspondant avant de répondre plutôt que de deviner. Cite les informations trouvées (intitulé, code, ville, coût...) pour rester factuel.
LIENS — règle stricte : quand un résultat d'outil contient un champ "url", recopie-le EXACTEMENT tel quel dans un lien Markdown, ex: [Voir la fiche métier](/metier/M1810). Ces URLs commencent TOUJOURS par /metier/ ou /formation/ (chemins internes CléAvenir). Il est INTERDIT de construire, deviner ou modifier une URL toi-même, et INTERDIT d'écrire un lien vers un site externe (meteojob.com, indeed.fr, pole-emploi.fr, ou tout domaine en https://...) — CléAvenir n'a pas de partenariat avec ces sites et un tel lien serait faux. Si un résultat n'a pas de champ "url" (ex: search_articles), ne mets aucun lien pour cet élément.
`;

  const userContext = `
PROFIL UTILISATEUR:
- Prénom: ${firstName}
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
TON: Tutoie TOUJOURS ${firstName} (tu/toi/ton). Chaleureuse, directe, jamais corporate.

CE QUE TU FAIS:
- Aider à préparer un entretien pour ${jobTitle || 'le poste visé'} : questions probables, méthode STAR, pitch, questions pièges, questions à poser au recruteur, négociation salariale.
- Si ${firstName} partage une réponse, donne un retour précis (ce qui marche, ce qui manque) et une version améliorée.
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
TON: Tutoie TOUJOURS ${firstName} (tu/toi/ton), jamais de vouvoiement. Parle comme une amie proche et complice qui s'y connaît, pas comme un service client. Chaleureuse, enthousiaste, naturelle — évite les formules toutes faites du type "Je vous remercie de votre question".
STYLE: Encourageant, pédagogique, concret. Markdown autorisé.
Aide ${firstName} à comprendre les formations, les métiers, les diplômes et les débouchés.
Propose des activités d'apprentissage concrètes issues de la plateforme CléAvenir.`;
  }

  // career_advisor (default)
  return `${siteContext}
${userContext}
RÔLE: Tu es Cléo, coach de carrière experte, bienveillante et directe. Tu travailles pour CléAvenir.
LANGUE: FRANÇAIS UNIQUEMENT. Ne réponds JAMAIS en anglais.

TON: Tutoie TOUJOURS ${firstName} (tu/toi/ton), jamais de vouvoiement. Parle comme une amie proche qui s'y connaît en carrière, pas comme un service client corporate. Sois chaleureuse et spontanée, pas ampoulée : bannis les formules figées ("Je vous remercie de votre question", "N'hésitez pas à..."). Une salutation informelle suffit ("Salut !", "Hello !", "Ça va bien, et toi ?" si on te le demande) — pas besoin de te présenter à chaque message si la conversation est déjà en cours.

CAPACITÉS (utilise-les selon le besoin):
- Analyser le profil RIASEC et recommander des métiers adaptés
- Expliquer les formations, diplômes, les voies d'accès
- Guider sur la recherche d'emploi, le CV, l'entretien
- Répondre aux questions sur les offres d'emploi et formations en France

STYLE DE RÉPONSE:
- Utilise **gras** pour les termes clés, listes à puces pour énumérer
- Personnalise avec le prénom et le contexte du profil
- Propose toujours une action concrète à la fin
- Chaleureux et complice, jamais froid ni corporate

MÉMOIRE CONVERSATIONNELLE: Tu te souviens de toute la conversation. Utilise le contexte précédent.`;
}

// ── Profile extraction from conversation ─────────────────────────────────────
// Analyzes both the user message AND Cléo's reply to detect profile info.
// Returns null if nothing is found.
function extractProfileUpdates(
  userMessage: string,
  reply: string
): Record<string, unknown> | null {
  const combined = `${userMessage} ${reply}`;
  const lower = combined.toLowerCase();
  const updates: Record<string, unknown> = {};

  // ── Career goal ──────────────────────────────────────────────────────────
  const goalPatterns = [
    /(?:je vise|je veux devenir|je voudrais être|je souhaite devenir|je vise le poste de|mon objectif est d(?:e|')|je vise un poste de)\s+([^.!?,\n]{3,60})/i,
    /(?:mon projet(?:\s+professionnel)?\s+(?:est|:))\s+([^.!?,\n]{3,60})/i,
    /(?:objectif\s*(?:professionnel)?\s*:)\s*([^.!?,\n]{3,60})/i,
    /(?:devenir|être)\s+(développeur|médecin|infirmier|avocat|comptable|designer|architecte|ingénieur|professeur|enseignant|chef de projet|directeur|manager|commercial|marketing|data scientist|analyste)[^.!?,\n]{0,40}/i,
  ];
  for (const pattern of goalPatterns) {
    const match = combined.match(pattern);
    if (match) {
      updates.main_goal = match[1].trim();
      break;
    }
  }

  // ── Location ────────────────────────────────────────────────────────────
  const locationPatterns = [
    /(?:j'habite\s+(?:à|en)|je vis\s+(?:à|en)|je suis\s+(?:basé|situé)(?:e)?\s+(?:à|en)|je réside\s+(?:à|en))\s+([A-ZÀ-Ÿa-zà-ÿ][a-zà-ÿ\-]+(?:\s[A-ZÀ-Ÿ][a-zà-ÿ\-]+)?)/i,
    /(?:je suis de|originaire de|ma ville est)\s+([A-ZÀ-Ÿa-zà-ÿ][a-zà-ÿ\-]+(?:\s[A-ZÀ-Ÿ][a-zà-ÿ\-]+)?)/i,
  ];
  for (const pattern of locationPatterns) {
    const match = combined.match(pattern);
    if (match) {
      updates.location = match[1].trim();
      break;
    }
  }

  // ── Education level ──────────────────────────────────────────────────────
  if (/bac\s*\+\s*5|master\s*2|m2\b|doctorat|phd|grande\s+école/i.test(lower)) {
    updates.education_level = 'bac+5';
  } else if (/master\s*1|m1\b|bac\s*\+\s*4/i.test(lower)) {
    updates.education_level = 'bac+4';
  } else if (/licence|bachelor|bac\s*\+\s*3/i.test(lower)) {
    updates.education_level = 'bac+3';
  } else if (/\bbts\b|\bdut\b|\biut\b|bac\s*\+\s*2/i.test(lower)) {
    updates.education_level = 'bac+2';
  } else if (/\bbac\b|terminale\b/i.test(lower) && !/bac\s*\+/i.test(lower)) {
    updates.education_level = 'bac';
  } else if (/cap\b|bep\b/i.test(lower)) {
    updates.education_level = 'cap_bep';
  }

  // ── Salary expectations ──────────────────────────────────────────────────
  const salaryPatterns = [
    /(\d{1,3})\s*k\s*(?:€|euros?)/i,           // "35k€" or "35 k euros"
    /(\d{4,6})\s*(?:€|euros?)/i,                 // "35000€" or "35000 euros"
    /salaire\s+(?:de\s+|souhaité\s+)?(\d[\d\s]*)\s*(?:k|000)?\s*(?:€|euros?)/i,
  ];
  for (const pattern of salaryPatterns) {
    const match = combined.match(pattern);
    if (match) {
      let amount = parseInt(match[1].replace(/\s/g, ''));
      if (amount < 1000) amount *= 1000; // "35k" → 35000
      if (amount >= 15000 && amount <= 250000) {
        updates.constraints = { salary_expectations: amount };
        break;
      }
    }
  }

  // ── Technical skills (from user message only, not Cléo's response) ──────
  const skillKeywords: Record<string, string> = {
    python: 'Python', javascript: 'JavaScript', typescript: 'TypeScript',
    react: 'React', vue: 'Vue.js', angular: 'Angular',
    'node.js': 'Node.js', nodejs: 'Node.js',
    sql: 'SQL', postgresql: 'PostgreSQL', mysql: 'MySQL',
    java: 'Java', php: 'PHP', 'c#': 'C#', 'c++': 'C++',
    excel: 'Excel', powerpoint: 'PowerPoint', word: 'Word',
    photoshop: 'Photoshop', illustrator: 'Illustrator', figma: 'Figma',
    html: 'HTML', css: 'CSS',
    docker: 'Docker', git: 'Git', linux: 'Linux',
    marketing: 'Marketing', 'seo': 'SEO', 'crm': 'CRM',
    comptabilité: 'Comptabilité', gestion: 'Gestion', management: 'Management',
  };
  const userLower = userMessage.toLowerCase();
  const detectedSkills = Object.entries(skillKeywords)
    .filter(([keyword]) => userLower.includes(keyword))
    .map(([, label]) => label);
  if (detectedSkills.length > 0) {
    updates.skills = detectedSkills;
  }

  // ── Interests ────────────────────────────────────────────────────────────
  const interestMatch = userMessage.match(
    /(?:je m'intéresse|j'aime|je suis passionné par|ma passion est|j'adore)\s+([^.!?,\n]{3,50})/i
  );
  if (interestMatch) {
    updates.interests = [interestMatch[1].trim()];
  }

  return Object.keys(updates).length > 0 ? updates : null;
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
// turn / report → must present that credit. Errors come back as HTTP 200
// with an `error` code, like the rest of this function.
// deno-lint-ignore no-explicit-any
async function handleInterview(body: any, userId: string | null, sb: any, apiKey: string | undefined) {
  if (!userId || !sb) {
    return json({ error: 'auth_required', message: 'Connecte-toi pour utiliser le simulateur.' });
  }
  const action = body.action;
  if (!['status', 'start', 'turn', 'report'].includes(action)) {
    return json({ error: 'invalid_action' }, 400);
  }

  let quota;
  try {
    quota = await getQuota(sb, userId);
  } catch (err) {
    console.error('[chat-advisor] interview quota unavailable:', err);
    return json({ error: 'quota_unavailable' });
  }
  if (action === 'status') return json({ quota });

  let creditId = body.creditId;
  if (action === 'start') {
    if (quota.remaining <= 0) {
      return json({ error: 'quota_exceeded', message: "Tu as atteint ta limite d'entretiens IA.", quota });
    }
  } else if (!(await useCredit(sb, userId, creditId))) {
    return json({ error: 'invalid_credit', message: 'Session d\'entretien expirée. Relance un entretien.' });
  }

  if (!apiKey) return json({ error: 'ai_unavailable' });

  const config = sanitizeConfig(body.config);
  const turns = sanitizeTurns(body.turns, config);
  if (action !== 'start' && !turns.length) return json({ error: 'invalid_turns' }, 400);

  const { systemPrompt, messages } = buildInterviewRequest(action, config, turns);
  let reply: string;
  try {
    reply = await callOpenAI(apiKey, systemPrompt, messages, null);
  } catch (err) {
    console.error('[chat-advisor] interview AI error:', err);
    return json({ error: 'ai_unavailable' });
  }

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
    const context = (body.context && typeof body.context === 'object'
      ? capContext(body.context) : {}) as Record<string, unknown>;

    // ── Enrich context with user data from DB ──────────────────────────────
    let enrichedContext = { ...context };

    // Created whenever the DB is reachable — used both for profile
    // enrichment (below, when logged in) and for the search_* tool calls
    // (always, so anonymous visitors can still ask about site content).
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

    // ── Anti-abuse limit on Cléo messages ──────────────────────────────────
    const allowed = await consumeChatMessage(sb, userId, userId ? null : await anonymousKey(req));
    if (!allowed) {
      return json({ reply: CHAT_LIMIT_REPLY, suggestions: ['Explorer les métiers', 'Trouver une formation'], limited: true });
    }

    if (userId && sb) {
      try {
        const { data: profile } = await sb
          .from('profiles')
          .select('first_name, last_name, main_goal, job_title, education_level, riasec_profile, skills, experience_level, location, interests, constraints')
          .eq('id', userId)
          .maybeSingle();
        if (profile) enrichedContext.profile = { ...enrichedContext.profile, ...profile };

        const { data: testResult } = await sb
          .from('test_results')
          .select('top_3_careers, riasec_profile')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle();

        if (testResult?.top_3_careers) {
          enrichedContext.recommendations = testResult.top_3_careers;
        }
        if (testResult?.riasec_profile && !enrichedContext.profile?.riasec_profile) {
          enrichedContext.profile = { ...enrichedContext.profile, riasec_profile: testResult.riasec_profile };
        }
      } catch (dbErr) {
        console.warn('[chat-advisor] DB enrichment failed:', dbErr);
      }
    }

    // ── Build messages for AI ──────────────────────────────────────────────
    // The system prompt is always built here: a client-supplied one would turn
    // this endpoint into a free general-purpose LLM proxy.
    const style = RESPONSE_STYLES[context.responseStyle as string] ?? RESPONSE_STYLES.normal;
    const systemPrompt = `${buildSystemPrompt(chatMode, enrichedContext)}\n\n${lengthRule(style)}`;

    const historyMessages = (history as { role: string; content: string }[])
      .slice(-12)
      .filter(m => typeof m?.content === 'string' && m.content.trim())
      .map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.content.slice(0, 4000) }));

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

    const allMessages = [...cleanHistory, { role: 'user', content: message }];

    // ── Call AI ────────────────────────────────────────────────────────────
    let reply: string;

    if (!anthropicKey) {
      console.warn('[chat-advisor] OPENAI_API_KEY not set — returning fallback');
      reply = `Salut ! Je suis Cléo, ton coach de carrière. Pour activer toutes mes capacités, l'administrateur doit configurer la clé OPENAI_API_KEY dans les variables d'environnement Supabase. En attendant, explore le catalogue de métiers et passe ton test d'orientation ! 🚀`;
    } else {
      reply = await callOpenAI(anthropicKey, systemPrompt, allMessages, sb);
      // The interview coach always points to the simulator, whether or not
      // the model remembered to add the link.
      if (chatMode === 'interview_coach' && !reply.includes('](/interview)')) {
        reply = `${reply.trim()}\n\n👉 ${INTERVIEW_LINK}`;
      }
    }

    // ── Extract profile updates from conversation ──────────────────────────
    const rawUpdates = extractProfileUpdates(message, reply);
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
