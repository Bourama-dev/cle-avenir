import { assert, assertEquals } from 'jsr:@std/assert@1';
import { HELP_REPLY, isDistress } from '../_shared/safety.ts';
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
