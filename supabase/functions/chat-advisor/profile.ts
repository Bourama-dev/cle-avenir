// ── Profile extraction from conversation ─────────────────────────────────────
// Reads the user's message only, never Cléo's reply: when she quotes a master's
// degree or a salary, that says nothing about the user.
// Returns null if nothing is found.

const PLACE = "([A-ZÀ-Ÿa-zà-ÿ][a-zà-ÿ\\-]+(?:\\s[A-ZÀ-Ÿ][a-zà-ÿ\\-]+)?)";

const GOAL_PATTERNS = [
  /(?:je veux devenir|je voudrais (?:être|devenir)|j'aimerais devenir|je souhaite devenir|je vise (?:le|un) poste de|je vise(?!\s*\d)|mon objectif est (?:de |d'))\s*([^.!?,\n]{3,60})/i,
  /(?:mon projet(?:\s+professionnel)?\s+(?:est|:))\s+([^.!?,\n]{3,60})/i,
  /(?:objectif\s*(?:professionnel)?\s*:)\s*([^.!?,\n]{3,60})/i,
];

const LOCATION_PATTERNS = [
  new RegExp(`(?:j'habite\\s+(?:à|en)|je vis\\s+(?:à|en)|je suis\\s+(?:basé|situé)e?\\s+(?:à|en)|je réside\\s+(?:à|en))\\s+${PLACE}`, 'i'),
  new RegExp(`(?:originaire de|ma ville est)\\s+${PLACE}`, 'i'),
];

// The level must follow a statement about oneself: "quels masters existent ?"
// or "j'ai envie de faire un BTS" is not the user's level.
const OWN_LEVEL = /(?:j'ai (?:déjà )?(?:un|une|mon|ma|le|la|obtenu|eu|validé)\s|je suis (?:en|titulaire|diplômée?)\s|je prépare |je fais |mon niveau |titulaire d|diplômée? d)([^.!?\n]{0,40})/gi;

const LEVELS: [RegExp, string][] = [
  [/bac\s*\+\s*5|master\s*2|\bm2\b|doctorat|phd|grande\s+école/i, 'bac+5'],
  [/master\s*1|\bm1\b|bac\s*\+\s*4/i, 'bac+4'],
  [/licence|bachelor|bac\s*\+\s*3/i, 'bac+3'],
  [/\bbts\b|\bdut\b|\biut\b|bac\s*\+\s*2/i, 'bac+2'],
  [/\bbac\b(?!\s*\+)|\bterminale\b/i, 'bac'],
  [/\bcap\b|\bbep\b/i, 'cap_bep'],
];

const SALARY_PATTERNS = [
  /(\d{1,3})\s*k\s*(?:€|euros?)/i, // "35k€" or "35 k euros"
  /(\d{2,3}[\s.]?\d{3})\s*(?:€|euros?)/i, // "35000€" or "35 000 euros"
];

const SKILLS: Record<string, string> = {
  python: 'Python', javascript: 'JavaScript', typescript: 'TypeScript',
  react: 'React', vue: 'Vue.js', angular: 'Angular',
  'node.js': 'Node.js', nodejs: 'Node.js',
  sql: 'SQL', postgresql: 'PostgreSQL', mysql: 'MySQL',
  java: 'Java', php: 'PHP', 'c#': 'C#', 'c++': 'C++',
  excel: 'Excel', powerpoint: 'PowerPoint', word: 'Word',
  photoshop: 'Photoshop', illustrator: 'Illustrator', figma: 'Figma',
  html: 'HTML', css: 'CSS',
  docker: 'Docker', git: 'Git', linux: 'Linux',
  marketing: 'Marketing', seo: 'SEO', crm: 'CRM',
  comptabilité: 'Comptabilité', gestion: 'Gestion', management: 'Management',
};

// Same rule for skills: "quels masters en marketing ?" or "je veux apprendre
// Python" is not a skill. The statement stops where a question or a wish starts.
const OWN_SKILLS = /(?<!est-ce que )(?:je (?:maîtrise|connais|sais (?:utiliser|coder|programmer|faire)|code|programme|développe|travaille|me débrouille)|j'utilise|j'ai (?:déjà )?(?:travaillé|utilisé|appris|codé|programmé|fait d|de l'expérience|de l'expertise|des (?:compétences|bases|notions|connaissances)|une (?:bonne )?(?:maîtrise|expérience|connaissance))|je suis (?:à l'aise|compétente?|expérimentée?|bonne?|douée?|forte?)|mes compétences|compétences? ?:)(?! (?:pas|rien|aucune?)(?!\p{L}))((?:(?!(?<!\p{L})(?:quel|quelle|quels|quelles|comment|pourquoi|combien|est-ce|mais|je (?:veux|voudrais|cherche|souhaite|aimerais)|j'aimerais)(?!\p{L}))(?:[^.!?\n]|\.(?=\p{L}))){0,150})/giu;

// Whole words only: "java" is not in "javascript", nor "git" in "digital".
const toWords = (text: string) =>
  ` ${text.toLowerCase().replace(/[^\p{L}\p{N}+#.]+/gu, ' ').replace(/\.(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim()} `;

// A bare list ("Python, Excel et SQL") is an answer to Cléo asking for skills.
const isSkillList = (text: string) =>
  !text.includes('?') && toWords(text).trim().split(' ').every((word) => word === 'et' || word in SKILLS);

export function extractProfileUpdates(userMessage: string): Record<string, unknown> | null {
  const text = userMessage.replace(/’/g, "'");
  const updates: Record<string, unknown> = {};

  const firstMatch = (patterns: RegExp[]) => {
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) return match[1].trim();
    }
    return null;
  };

  const goal = firstMatch(GOAL_PATTERNS);
  if (goal) updates.main_goal = goal;

  const location = firstMatch(LOCATION_PATTERNS);
  if (location) updates.location = location;

  const ownStatements = [...text.matchAll(OWN_LEVEL)].map((m) => m[1]).join(' | ');
  const level = LEVELS.find(([pattern]) => pattern.test(ownStatements));
  if (level) updates.education_level = level[1];

  // "Quel métier paie 35k€ ?" is not a salary expectation.
  const statements = text.replace(/[^.!?\n]*\?/g, ' ');
  const salary = SALARY_PATTERNS.map((pattern) => statements.match(pattern)?.[1]).find(Boolean);
  if (salary) {
    let amount = parseInt(salary.replace(/[\s.]/g, ''), 10);
    if (amount < 1000) amount *= 1000; // "35k" → 35000
    if (amount >= 15000 && amount <= 250000) updates.constraints = { salary_expectations: amount };
  }

  const words = toWords(isSkillList(text) ? text : [...text.matchAll(OWN_SKILLS)].map((m) => m[1]).join(' | '));
  const skills = Object.entries(SKILLS).filter(([keyword]) => words.includes(` ${keyword} `)).map(([, label]) => label);
  if (skills.length) updates.skills = [...new Set(skills)];

  const interest = text.match(/(?:je m'intéresse (?:à |au |aux )|j'aime (?!pas )|je suis passionnée? par |ma passion est |j'adore )([^.!?,\n]{3,50})/i);
  if (interest) updates.interests = [interest[1].trim()];

  return Object.keys(updates).length > 0 ? updates : null;
}
