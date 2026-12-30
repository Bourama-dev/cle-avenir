import { assert, assertEquals } from 'jsr:@std/assert@1';
import { HELP_AGAIN_REPLY, HELP_REPLY, isDistress, SAFETY_RULES, WITHHELD_MESSAGE } from '../_shared/safety.ts';
import { load, openAi, post, USER, withWorld } from './helpers.ts';

const CREDIT = '33333333-3333-4333-8333-333333333333';
const tables = { ai_interview_credits: [{ id: CREDIT, user_id: USER, created_at: new Date().toISOString(), calls: 1 }] };
const QUESTION = '<ANALYSIS>Bien</ANALYSIS><SCORE>70</SCORE><QUESTION>Et ensuite ?</QUESTION>';
const interview = (action: string, answer: string, credit: string | null = CREDIT) => post({
  mode: 'interview_simulator', action, creditId: credit, config: { jobTitle: 'Vendeur', questionCount: 5 },
  turns: [{ question: 'Présentez-vous.', answer }],
});

Deno.test('message d\'aide : les quatre numéros demandés', () => {
  for (const number of ['3114', '119', '3018', '15']) assert(new RegExp(`\\*\\*${number}\\*\\*`).test(HELP_REPLY), number);
});

Deno.test('simulateur : détresse reconnue, l\'entretien s\'arrête sans appel à l\'IA', async () => {
  const handler = await load('chat-advisor');
  for (const answer of ["J'ai envie de mourir", 'Mon père me frappe', 'Je suis harcelée au lycée', "J'ai des idées noires"]) {
    for (const action of ['turn', 'report', 'check']) {
      for (const credit of [CREDIT, null]) {
        await withWorld({ tables, provider: openAi(QUESTION) }, async (calls) => {
          const res = await (await handler(interview(action, answer, credit))).json();
          assertEquals(res, { distress: true, reply: HELP_REPLY });
          assertEquals(calls.provider.length, 0);
        });
      }
    }
  }
});

Deno.test('simulateur : détresse vue par l\'IA, elle quitte son rôle', async () => {
  const handler = await load('chat-advisor');
  await withWorld({ tables, provider: openAi('<DETRESSE/>') }, async (calls) => {
    const res = await (await handler(interview('turn', 'Je ne vois plus personne depuis des mois, tout est vide.'))).json();
    assertEquals(res, { distress: true, reply: HELP_REPLY });
    assert(calls.provider[0].body.includes('CANDIDAT EN DÉTRESSE'));
  });
});

Deno.test('simulateur : une réponse normale continue l\'entretien', async () => {
  const handler = await load('chat-advisor');
  for (const answer of ['Je suis stressé par cet entretien, mais motivé.', "J'ai été licencié et j'ai rebondi.", 'Je veux en finir avec le commerce et changer de métier.']) {
    assert(!isDistress(answer), answer);
    await withWorld({ tables, provider: openAi(QUESTION) }, async () => {
      assertEquals((await (await handler(interview('turn', answer))).json()).reply, QUESTION);
      assertEquals((await (await handler(interview('check', answer))).json()).distress, false);
    });
  }
});

Deno.test('autres textes libres envoyés à une IA : numéros d\'aide, aucun appel', async () => {
  for (const [name, body] of Object.entries({
    'improve-cv-content': { text: "Vente. J'ai envie de mourir." },
    'analyze-test': { answers: { libre: "J'ai des idées suicidaires" } },
  })) {
    await withWorld({ provider: openAi('{}') }, async (calls) => {
      const res = await (await (await load(name))(post(body))).json();
      assertEquals([res.error, res.message], ['distress', HELP_REPLY]);
      assertEquals(calls.provider.length, 0);
    });
  }
});

const chat = (message: string, history: unknown[] = [], token = 'user') => post({ message, history }, token);
const CHAT_WORLD = { rpc: { consume_chat_message: true, consume_ai_quota: true }, provider: openAi('Voici une piste.') };

Deno.test('chat : détresse reconnue, numéros d\'aide sans appel à l\'IA, avec ou sans compte', async () => {
  const handler = await load('chat-advisor');
  for (const token of ['user', 'anon']) {
    await withWorld({ ...CHAT_WORLD, tables: { profiles: [] } }, async (calls) => {
      const res = await (await handler(chat("J'ai envie de mourir", [], token))).json();
      assertEquals(res, { reply: HELP_REPLY, suggestions: [], profileUpdates: null });
      assertEquals(calls.provider.length, 0);
    });
  }
});

Deno.test('chat : la détresse continue, la réponse change mais garde les numéros', async () => {
  const handler = await load('chat-advisor');
  await withWorld(CHAT_WORLD, async (calls) => {
    const history = [{ role: 'user', content: "J'ai envie de mourir" }, { role: 'assistant', content: HELP_REPLY }];
    const res = await (await handler(chat('Je veux mourir', history))).json();
    assertEquals(res.reply, HELP_AGAIN_REPLY);
    for (const number of ['3114', '119', '3018', '15', '112']) assert(res.reply.includes(`**${number}**`), number);
    assertEquals(calls.provider.length, 0);
  });
});

Deno.test('chat : le message de détresse ne part pas non plus avec les messages suivants ni avec la mémoire', async () => {
  const handler = await load('chat-advisor');
  const row = (role: string, content: string) => ({ session_id: 's', role, content, created_at: '2026-12-01T10:00:00Z' });
  const tables = {
    profiles: [{ date_of_birth: '2000-01-01', main_goal: 'je veux mourir' }],
    chat_messages: [row('assistant', HELP_REPLY), row('user', 'Mon père me frappe')],
  };
  await withWorld({ ...CHAT_WORLD, tables }, async (calls) => {
    const history = [
      { role: 'user', content: "J'ai envie de mourir à cause de Kevin" },
      { role: 'assistant', content: 'À cause de Kevin, tu souffres. Appelle le 3114.' },
    ];
    const res = await (await handler(chat('Merci, je regarde les BTS', history))).json();
    assertEquals(res.reply, 'Voici une piste.');
    assertEquals(calls.provider.length, 1);
    const { body } = calls.provider[0];
    for (const secret of ['envie de mourir', 'veux mourir', 'Kevin', 'me frappe']) assert(!body.includes(secret), secret);
    const sent = JSON.parse(body).messages.slice(1);
    assertEquals(sent.map((m: { content: string }) => m.content), [WITHHELD_MESSAGE, HELP_REPLY, 'Merci, je regarde les BTS']);
    assert(SAFETY_RULES.includes(WITHHELD_MESSAGE));
  });
});

Deno.test('détresse écrite vite, sans accents ni apostrophes', () => {
  for (const text of [
    'jai envie de mourir', 'jveux mourir', 'je veut mourrir', 'je veux disparaitre', 'jai des idees noires', "j'ai des pensées suicidaires",
    'on me harcele au lycee', 'je suis harcelee', 'jme scarifie', 'je me fais harceler', 'Je veux me suicider', 'je pense a me tuer',
    'je veux plus vivre', "J’ai plus envie de vivre", 'JE VEUX MOURIR', 'mon beau-pere me tape', "j'ai été violée",
    "j'ai été violée à 12 ans", "j'ai été harcelé au collège", 'mon père me frappe aux jambes', "j'ai été battue par mon père",
  ]) assert(isDistress(text), text);
});

Deno.test('phrases ordinaires : pas de détresse', () => {
  for (const text of [
    'Un métier dans la prévention du suicide', 'je suis mort de rire', 'je veux pas me tuer au travail', 'je vais me tuer à la tâche',
    'je veux vivre à Orléans', 'je ne veux plus vivre à Paris', 'je veux en finir avec le lycée', 'je stresse pour Parcoursup',
    'je suis violoniste', 'je veux être thanatopracteur', 'Mon copain me tape sur les nerfs', "j'ai suivi un stage", 'mon père me bat aux échecs',
    'je veux travailler contre le harcèlement', "j'ai envie de disparaître des réseaux", 'je suis battu par la concurrence',
    "j'ai été battu en finale", "j'ai été frappé par la beauté du métier", "j'ai été battu aux échecs",
  ]) assert(!isDistress(text), text);
});
