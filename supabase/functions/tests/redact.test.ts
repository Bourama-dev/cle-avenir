import { assert, assertEquals } from 'jsr:@std/assert@1';
import { createRedactor } from '../_shared/redact.ts';
import { load, openAi, post, USER, withWorld } from './helpers.ts';

const awa = () => createRedactor({ first: 'Awa', last: 'Diarra' });

Deno.test('masque : coordonnées et identifiants', () => {
  for (const [text, expected] of [
    ['Écris à awa.diarra@gmail.com ou au 06 12 34 56 78.', 'Écris à [e-mail] ou au [téléphone].'],
    ['Mon tel : +33 6 12 34 56 78 et 0612345678', 'Mon tel : [téléphone] et [téléphone 2]'],
    ["J'habite 12 bis rue Victor Hugo, 45000 Orléans", "J'habite [adresse] Hugo, 45000 Orléans"],
    ["J'habite 4 place de la République", "J'habite [adresse]"],
    ['Je suis née le 12/03/2010', 'Je suis née le [date de naissance]'],
    ['né le 1er mars 2010 à Lyon', 'né le [date de naissance] à Lyon'],
    ['Mon INE est 1234567890A, ma sécu 2 10 03 45 123 456 78', 'Mon INE est [numéro 2], ma sécu [numéro]'],
    ['Mon profil https://linkedin.com/in/awa et @awa.d10', 'Mon profil [lien] et [compte]'],
    ['Mme Dupont me conseille un BTS', 'Mme [nom 2] me conseille un BTS'],
  ]) assertEquals(awa().hide(text), expected);
});

Deno.test('masque : prénom et nom du compte, quelle que soit la graphie', () => {
  for (const [text, expected] of [
    ['Bonjour **Awa** ! Je suis Cléo.', 'Bonjour **[prénom]** ! Je suis Cléo.'],
    ["je m'appelle awa et j'aime le dessin", "je m'appelle [prénom] et j'aime le dessin"],
    ["Je m’appelle AWA DIARRA", 'Je m’appelle [prénom] [nom]'],
    ['diarra awa, terminale', '[nom] [prénom], terminale'],
    ["C'est l'avis d'Awa", "C'est l'avis d'[prénom]"],
    ["Je m'appelle Sam Koné et je cherche", "Je m'appelle [prénom 2] et je cherche"],
  ]) assertEquals(awa().hide(text), expected);
  const zoe = createRedactor({ first: 'Zoé Anne-Lise', last: "N'Diaye" });
  assertEquals(zoe.hide("Zoe, ANNE LISE et N’Diaye"), '[prénom], [prénom] et [nom]');
});

Deno.test('masque : une question d\'orientation reste intacte', () => {
  for (const names of [{ first: 'Rose', last: 'Boulanger' }, { first: 'Marine', last: 'Paris' }, { first: 'Awa', last: 'Le' }, {}]) {
    for (const text of [
      'Boulanger, est-ce un bon métier à Paris ?', 'Je veux entrer dans la Marine nationale', "J'aime le rose et le dessin",
      'Il reste 1 place en BTS et 2 cours de maths', 'Le salaire est de 35 000 euros, entre 2026 et 2030', 'Le métier M1810 en 2026, bac+5',
      'Je code en Node.js et C++', 'Appelle le 3114, le 119 ou le 3018',
    ]) assertEquals(createRedactor(names).hide(text), text);
  }
  const rose = createRedactor({ first: 'Rose', last: 'Boulanger' });
  assertEquals(rose.hide('Salut Rose ! Rose Boulanger, je crois'), 'Salut [prénom] ! [prénom] [nom], je crois');
});

Deno.test('réponse : les vraies valeurs reviennent, sans casser le JSON ni les balises', () => {
  const r = awa();
  r.hide('mon mail awa@test.fr');
  assertEquals(r.show('Salut [Prénom] ! Je note [e-mail].'), 'Salut Awa ! Je note awa@test.fr.');
  assertEquals(createRedactor().show('Salut **[prénom]** ! Ça va, [prénom] ?'), 'Salut ! Ça va ?');
  assertEquals(createRedactor({ first: 'A"<b>\\wa' }).show('{"a":"[prénom]"}'), '{"a":"Abwa"}');
  assertEquals(awa().strip('Salut **Awa** ! Bravo, Awa.'), 'Salut ! Bravo.');
});

// Tout ce qui part chez un fournisseur, pour chaque fonction, avec un profil complet.
const SECRETS = ['Awa', 'Diarra', 'awa@test.fr', '0612345678', '06 12 34 56 78', '2008-05-04', 'Hugo-Lycee', 'cus_123', '45000', USER];
const profile = {
  id: USER, first_name: 'Awa', last_name: 'Diarra', email: 'awa@test.fr', phone: '0612345678', date_of_birth: '2008-05-04',
  postal_code: '45000', institution_name: 'Hugo-Lycee', stripe_customer_id: 'cus_123', gender: 'femme-x', parental_consent_status: 'approved',
  main_goal: 'devenir infirmière', education_level: 'bac', skills: ['Dessin'], interests: ['santé'],
};
const text = "Je m'appelle Awa Diarra, écris-moi à awa@test.fr ou au 06 12 34 56 78. J'aime le dessin.";
const row = (role: string, content: string, i: number) => ({ session_id: 's', role, content, created_at: `2026-12-0${i}T10:00:00Z` });
const tables = {
  profiles: [profile],
  test_results: [{ top_3_careers: [{ code: 'J1506', libelle: 'Infirmier' }], riasec_profile: { S: 80, I: 60, A: 40, R: 10 } }],
  chat_messages: [row('assistant', 'Bravo Awa, je note 0612345678', 2), row('user', `${'x '.repeat(190)} awa@test.fr`, 1)],
  ai_interview_credits: [{ id: '33333333-3333-4333-8333-333333333333', user_id: USER, created_at: new Date().toISOString(), calls: 1 }],
};

const clean = (body: string) => {
  for (const secret of [...SECRETS, 'femme-x']) assert(!body.includes(secret), `« ${secret} » envoyé : ${body.slice(0, 3000)}`);
};

Deno.test('Cléo : profil utile envoyé, identité jamais, prénom remis dans la réponse', async () => {
  const handler = await load('chat-advisor');
  await withWorld({ tables, provider: openAi('Salut [prénom] !') }, async (calls) => {
    const res = await (await handler(post({
      message: text, history: [{ role: 'user', content: text }, { role: 'assistant', content: 'Bonjour **Awa** !' }], context: { profile },
    }))).json();
    assertEquals(res.reply, 'Salut Awa !');
    assertEquals(calls.provider.length, 1);
    const { body } = calls.provider[0];
    clean(body);
    assertEquals(JSON.parse(body).store, false);
    for (const useful of ['devenir infirmière', 'SIA', 'Dessin', 'Infirmier (J1506)', 'Discussion du 2026-12-01', "J'aime le dessin"]) assert(body.includes(useful), useful);
  });
});

Deno.test('Cléo : mémoire non envoyée si elle est coupée, ni pour le conseil du jour', async () => {
  const handler = await load('chat-advisor');
  for (const extra of [{ context: { memory: false } }, { mode: 'progress_tracker' }]) {
    await withWorld({ tables, provider: openAi('ok') }, async (calls) => {
      await handler(post({ message: 'Un conseil ?', ...extra }));
      assert(!calls.provider[0].body.includes('Discussion du'));
      assert(!calls.all.some((c) => c.url.includes('chat_messages')));
    });
  }
});

Deno.test("simulateur d'entretien : ni prénom, ni coordonnées de l'offre, à chaque étape", async () => {
  const handler = await load('chat-advisor');
  for (const action of ['start', 'turn', 'report']) {
    await withWorld({ tables, provider: openAi('<QUESTION>Et vous, [prénom] ?</QUESTION>') }, async (calls) => {
      const res = await (await handler(post({
        mode: 'interview_simulator', action, creditId: '33333333-3333-4333-8333-333333333333',
        config: { jobTitle: 'Infirmière', firstName: 'Awa', jobOffer: 'Contact : M. Martin, rh@clinique.fr', questionCount: 5 },
        turns: action === 'start' ? [] : [{ question: 'Bonjour Awa, présentez-vous.', answer: text }],
      }))).json();
      assertEquals(res.reply, '<QUESTION>Et vous, Awa ?</QUESTION>');
      clean(calls.provider[0].body);
      for (const secret of ['Martin', 'rh@clinique.fr']) assert(!calls.provider[0].body.includes(secret));
      assert(calls.provider[0].body.includes('Infirmière'));
    });
  }
});

Deno.test('autres fonctions IA : même avec le profil entier, rien qui identifie', async () => {
  for (const [name, body, provider, useful] of [
    ['analyze-test', { answers: { top_career: 'Infirmier', score: 87, email: 'awa@test.fr' }, profile }, openAi('{"advice":"Fonce [prénom]"}'), 'Infirmier'],
    ['analyze-test', { type: 'enhance_match', answers: { jobTitle: 'Infirmier', jobDesc: 'Soins', userTraits: { ...profile, S: 80 } } }, openAi('{}'), 'Soins'],
    ['improve-cv-content', { text, section: 'Profil' }, () => Response.json([{ generated_text: 'Joignable au [téléphone]' }]), 'dessin'],
    ['generate-embeddings', { texts: [text] }, () => Response.json([[0.1, 0.2]]), 'dessin'],
    ['tts-elevenlabs', { text: 'Salut Awa ! Le métier de boulanger te plaît ?' }, () => new Response('audio'), 'Salut ! Le métier'],
  ] as [string, unknown, () => Response, string][]) {
    await withWorld({ tables, provider }, async (calls) => {
      const res = await (await load(name))(post(body));
      assertEquals(res.status, 200, name);
      const sent = calls.provider.map((c) => c.body).join('\n');
      clean(sent);
      assert(sent.includes(useful), name);
      const out = await res.text();
      if (name === 'improve-cv-content') assert(out.includes('06 12 34 56 78'));
      if (out.includes('Fonce')) assert(out.includes('Fonce Awa'));
    });
  }
});

Deno.test('profil introuvable : rien ne part', async () => {
  const handler = await load('chat-advisor');
  await withWorld({ tables: { profiles: [] }, provider: openAi('Salut [prénom] !') }, async (calls) => {
    const res = await (await handler(post({ message: 'Bonjour' }))).json();
    assertEquals([res.error, calls.provider.length], ['birthdate_required', 0]);
  });
});
