import { assert, assertEquals } from 'jsr:@std/assert@1';
import { ageFrom } from '../_shared/age.ts';
import { load, openAi, post, withWorld } from './helpers.ts';

const birth = (years: number) => `${new Date().getUTCFullYear() - years}-01-01`;
const BLOCKED: [string, Record<string, unknown>][] = [
  ['birthdate_required', { date_of_birth: null }],
  ['consent_required', { date_of_birth: birth(14), parental_consent_status: 'pending' }],
  ['consent_required', { date_of_birth: birth(14), parental_consent_status: 'rejected' }],
  ['too_young', { date_of_birth: birth(12), parental_consent_status: 'approved' }],
];

Deno.test('ageFrom : anniversaire, dates invalides', () => {
  const today = new Date('2026-12-29T12:00:00Z');
  assertEquals(ageFrom('2011-12-29', today), 15);
  assertEquals(ageFrom('2011-12-30', today), 14);
  assertEquals([ageFrom(null, today), ageFrom('', today), ageFrom('2030-01-01', today)], [null, null, null]);
});

for (const [error, profile] of BLOCKED) {
  Deno.test(`IA fermée : ${error} (${JSON.stringify(profile)})`, async () => {
    const world = { tables: { profiles: [profile] }, provider: openAi('x') };
    await withWorld(world, async (calls) => {
      const chat = await (await (await load('chat-advisor'))(post({ message: 'Bonjour' }))).json();
      assertEquals(chat.error, error);
      const help = await (await (await load('chat-advisor'))(post({ message: "J'ai envie de mourir" }))).json();
      assert(help.reply.includes('3114'));
      const interview = await (await (await load('chat-advisor'))(post({ mode: 'interview_simulator', action: 'start', config: {} }))).json();
      assertEquals(interview.error, error);
      for (const [name, body] of Object.entries({
        'analyze-test': { answers: { R: 80 } }, 'improve-cv-content': { text: 'Vente' },
        'generate-embeddings': { texts: ['a'] }, 'tts-elevenlabs': { text: 'Bonjour' },
      })) {
        const res = await (await load(name))(post(body));
        assertEquals([name, res.status, (await res.json()).error], [name, 403, error]);
      }
      assertEquals(calls.provider.length, 0);
    });
  });
}

Deno.test('IA ouverte : 15 ans, 14 ans avec accord, administrateur sans date', async () => {
  const chat = await load('chat-advisor');
  const cases: Record<string, unknown[]>[] = [
    { profiles: [{ date_of_birth: birth(15) }] },
    { profiles: [{ date_of_birth: birth(14), parental_consent_status: 'approved' }] },
    { profiles: [{ date_of_birth: null }], user_roles: [{ role: 'admin' }] },
  ];
  for (const tables of cases) {
    await withWorld({ tables, provider: openAi('Salut') }, async (calls) => {
      const res = await (await chat(post({ message: 'Bonjour' }))).json();
      assertEquals([res.error, res.reply], [undefined, 'Salut']);
      assertEquals(calls.provider.length, 1);
    });
  }
});
