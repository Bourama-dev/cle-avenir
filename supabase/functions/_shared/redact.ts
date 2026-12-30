// Ce qui identifie une personne est masqué avant tout envoi à un fournisseur d'IA.
//
// hide() remplace par des repères ([prénom], [e-mail], [téléphone]…) ; show() remet les vraies valeurs dans
// la réponse, chez nous : Cléo peut appeler l'élève par son prénom sans que le fournisseur le connaisse.
//
// Limite : seuls le prénom et le nom du compte et les formats ci-dessous sont reconnus. Le prénom d'un ami
// ou le nom d'un lycée écrits par l'élève passent.

export interface Names { first?: string | null; last?: string | null }

export interface Redactor {
  hide: (text: string) => string;
  show: (reply: string) => string;
  /** Pour la voix : retire au lieu de remplacer, un repère serait lu à voix haute. */
  strip: (text: string) => string;
}

/** Règle à joindre aux instructions du modèle dès que du texte masqué lui est envoyé. */
export const PLACEHOLDER_RULE = `
DONNÉES MASQUÉES:
- Des informations personnelles sont remplacées par des repères entre crochets : [prénom], [nom], [e-mail], [téléphone], [adresse], [lien]… Ne cherche pas à les deviner et ne demande jamais ces informations.
- Pour appeler la personne par son prénom, écris exactement [prénom] : il sera remplacé avant l'affichage. N'invente jamais de prénom.
`;

const START = '(?<![\\p{L}\\p{N}])';
const END = '(?![\\p{L}\\p{N}])';

// L'ordre compte : une adresse e-mail contient un « @ », un numéro de sécurité sociale peut ressembler à un téléphone.
const PATTERNS: [string, RegExp][] = [
  ['e-mail', /[\p{L}\p{N}._%+-]+@[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)+/gu],
  ['lien', /(?:https?:\/\/|www\.)[^\s"'<>)\]]+/gi],
  ['compte', /(?<![\p{L}\p{N}.@])@[\p{L}\p{N}_][\p{L}\p{N}_.]{2,29}/gu],
  ['numéro', /(?<!\d)[12][ .]?\d{2}[ .]?\d{2}[ .]?\d{2}[ .]?\d{3}[ .]?\d{3}(?:[ .]?\d{2})?(?!\d)/g], // sécurité sociale
  ['numéro', new RegExp(`${START}(?:\\d{10}[A-Z]|\\d{9}[A-Z]{2})${END}`, 'giu')], // INE
  ['téléphone', /(?<!\d)(?:(?:\+|00)33[ .-]?(?:\(0\)[ .-]?)?|0)[1-9](?:[ .-]?\d{2}){4}(?!\d)/g],
  ['téléphone', /(?<![\d+])\+\d{1,3}(?:[ .-]?\d){7,12}(?!\d)/g],
  ['adresse', new RegExp(`${START}\\d{1,4}(?: ?(?:bis|ter))?,? +(?:rue|avenue|boulevard|bd|allée|impasse|chemin|quai) +(?:(?:de|du|des|la|le|les) +)*(?:[dl]['’])?[\\p{L}-]+`, 'giu')],
  // « 1 place en BTS » n'est pas une adresse : il faut un nom propre derrière.
  ['adresse', new RegExp(`${START}\\d{1,4}(?: ?(?:bis|ter))?,? +(?:place|route|square) +(?:(?:de|du|des|la|le|les) +)*(?:[dl]['’])?\\p{Lu}[\\p{L}-]+`, 'gu')],
  ['date de naissance', new RegExp(`(?<=${START}née?(?:\\(e\\))? +le +)(?:\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{2,4}|\\d{1,2}(?:er)? +\\p{L}+ +\\d{4})`, 'giu')],
];

// Prénoms et noms qui sont aussi un métier, une ville ou un mot courant : isolés, ils ne sont pas masqués,
// sinon « Boulanger » ou « Paris » disparaîtrait des questions d'orientation.
const COMMON_WORDS = new Set((
  'boulanger berger marchand charpentier masson meunier fournier tailleur boucher cuisinier serrurier couturier ' +
  'potier verrier jardinier chevalier forestier sellier mercier barbier pasteur marin marine france paris lyon ' +
  'nancy lourdes florence valence vienne tours rennes nice angers lille rose violette olive iris pierre victoire ' +
  'aurore clémence prudence constance petit grand legrand blanc noir roux brun vert bois dubois fontaine rivière ' +
  'dumas lambert bon bonne chef art sage juste français langlois lallemand picard breton normand ' +
  'les des une aux son mes ses que qui pas sur par ben del von van'
).split(' ').map((w) => fold(w)));

function fold(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

const ACCENTS: Record<string, string> = {
  a: 'aàáâãäå', c: 'cç', e: 'eèéêë', i: 'iìíîï', n: 'nñ', o: 'oòóôõö', u: 'uùúûü', y: 'yýÿ',
};

/** Motif d'un nom, sans tenir compte des accents, des tirets ni des espaces. */
const source = (name: string) => [...fold(name)].map((ch) => {
  if (/[\s'’-]/.test(ch)) return "[\\s'’-]*";
  return ACCENTS[ch] ? `[${ACCENTS[ch]}]` : ch.replace(/[^\p{L}\p{N}]/gu, '');
}).join('');

// Ce qui entre dans la réponse ne doit pas casser le JSON ni les balises que le site y lit.
const safeName = (v: unknown) => String(v ?? '').normalize('NFC').replace(/[^\p{L}\s'’-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 60);
const safeValue = (v: string) => v.replace(/["\\<>\n\r]/g, '');

const CAPITALIZED = '(?:[ -]\\p{Lu}[\\p{L}-]*){0,3}';
const INTRODUCTION = new RegExp(
  `(?<=${START}(?:je m['’]appelle|mon prénom(?: est|,? c['’]est| ?:)|mon nom(?: de famille)?(?: est|,? c['’]est| ?:)) +)([\\p{L}-]+)((?:[ -][\\p{L}-]+){0,3})`, 'giu',
);
const FOLLOWING_NAMES = new RegExp(`^${CAPITALIZED}`, 'u');
const TITLE = new RegExp(`(?<=${START}(?:M\\.|Mr|Mme|Mlle|Monsieur|Madame) +)\\p{Lu}[\\p{L}-]+${CAPITALIZED}`, 'gu');

export function createRedactor(names: Names = {}): Redactor {
  const first = safeName(names.first);
  const last = safeName(names.last);
  const values = new Map<string, string>(); // repère → valeur d'origine

  const mark = (kind: string, value: string): string => {
    const clean = safeValue(value);
    for (let i = 1; ; i++) {
      const token = i === 1 ? `[${kind}]` : `[${kind} ${i}]`;
      if (!values.has(token)) values.set(token, clean);
      if (values.get(token) === clean) return token;
    }
  };
  // Le prénom et le nom du compte ont toujours le même repère, quelle que soit leur graphie.
  if (first) values.set('[prénom]', first);
  if (last) values.set('[nom]', last);

  const own: [RegExp, string][] = [];
  const addName = (name: string, token: string) => {
    // « Awa Marie » est aussi cherché mot par mot.
    for (const part of new Set([name, ...name.split(' ')])) {
      const src = source(part);
      if (!src) continue;
      own.push([new RegExp(`(?<=${START}(?:bonjour|bonsoir|salut|coucou|hello|hey|bravo|merci|super|génial)[ ,*]+)${src}${END}`, 'giu'), token]);
      // Isolé, seulement avec une majuscule (« Rose », pas « rose ») et si ce n'est pas un mot courant.
      if (part.length >= 3 && !COMMON_WORDS.has(fold(part))) own.push([new RegExp(`${START}(?=\\p{Lu})(?:${anyCase(src)})${END}`, 'gu'), token]);
    }
  };
  if (first && last) {
    own.push([new RegExp(`${START}${source(first)}\\s+${source(last)}${END}`, 'giu'), '[prénom] [nom]']);
    own.push([new RegExp(`${START}${source(last)}\\s+${source(first)}${END}`, 'giu'), '[nom] [prénom]']);
  }
  if (first) addName(first, '[prénom]');
  if (last) addName(last, '[nom]');

  const hide = (text: string): string => {
    let out = String(text ?? '').normalize('NFC');
    for (const [kind, pattern] of PATTERNS) out = out.replace(pattern, (m) => mark(kind, m));
    for (const [pattern, token] of own) out = out.replace(pattern, token);
    // Nom donné par l'élève mais différent de celui du compte (surnom, faute, compte sans prénom).
    out = out.replace(INTRODUCTION, (_m, word: string, rest: string) => {
      const more = FOLLOWING_NAMES.exec(rest)?.[0] ?? '';
      if (first && fold(word) === fold(first)) return `[prénom]${rest}`;
      if (last && fold(word) === fold(last)) return `[nom]${rest}`;
      return mark('prénom', word + more) + rest.slice(more.length);
    });
    return out.replace(TITLE, (m) => mark('nom', m));
  };

  const show = (reply: string): string => reply
    .replace(/\[(?:pr[ée]nom|nom|e-mail|lien|compte|num[ée]ro|t[ée]l[ée]phone|adresse|date de naissance)(?: \d+)?\]/giu, (token) => {
      const key = token.toLowerCase().replace(/pr[ée]nom/, 'prénom').replace(/num[ée]ro/, 'numéro').replace(/t[ée]l[ée]phone/, 'téléphone');
      return values.get(key) ?? (key === '[prénom]' ? '\u0000' : token);
    })
    // Prénom inconnu : « Salut [prénom] ! » devient « Salut ! ».
    .replace(/(?:,? *)(?:\*\*)?\u0000(?:\*\*)?/gu, '');

  const strip = (text: string): string => hide(text)
    .replace(/(?:,? *)(?:\*\*)?\[(?:prénom|nom|e-mail|lien|compte|numéro|téléphone|adresse|date de naissance)(?: \d+)?\](?:\*\*)?/gu, '')
    .replace(/^[\s,]+/, '');

  return { hide, show, strip };
}

/** Chaque lettre du motif en minuscule ou en majuscule. */
function anyCase(src: string): string {
  return src.replace(/\[\\s'’-\]\*|\[([^\]]+)\]|\p{L}/gu, (m, set?: string) => {
    if (m.startsWith('[\\s')) return m;
    const letters = set ?? m;
    return `[${letters}${letters.toUpperCase()}]`;
  });
}

/** Prénom et nom du compte. Lève une erreur si le profil est illisible : dans le doute, rien ne part. */
// deno-lint-ignore no-explicit-any
export async function redactorFor(admin: any, userId: string): Promise<Redactor> {
  const { data, error } = await admin.from('profiles').select('first_name, last_name').eq('id', userId).maybeSingle();
  if (error) throw error;
  return createRedactor({ first: data?.first_name, last: data?.last_name });
}
