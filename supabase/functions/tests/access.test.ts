import { assert, assertEquals } from 'jsr:@std/assert@1';
import { load, openAi, post, SCHOOL, USER, withWorld } from './helpers.ts';

const AI: Record<string, { body: Record<string, unknown>; provider: () => Response }> = {
  'analyze-test': { body: { answers: { R: 80 } }, provider: openAi('{"advice":"ok"}') },
  'improve-cv-content': { body: { text: 'Vente en boulangerie pendant un an', section: 'Expérience' }, provider: () => Response.json([{ generated_text: 'Mieux' }]) },
  'generate-embeddings': { body: { texts: ['boulanger'] }, provider: () => Response.json([[0.1, 0.2]]) },
  'tts-elevenlabs': { body: { text: 'Bonjour' }, provider: () => new Response('audio') },
};

for (const [name, { body, provider }] of Object.entries(AI)) {
  Deno.test(`${name} : refus sans compte (clé publique), aucun appel au fournisseur`, async () => {
    const handler = await load(name);
    await withWorld({ provider }, async (calls) => {
      assertEquals((await handler(post(body, 'anon'))).status, 401);
      assertEquals(calls.provider.length, 0);
      assertEquals(calls.writes.length, 0);
    });
  });

  Deno.test(`${name} : quota, taille et cas normal`, async () => {
    const handler = await load(name);
    await withWorld({ provider, counts: { ai_usage_events: 1000 } }, async (calls) => {
      assertEquals((await handler(post(body))).status, 429);
      assertEquals(calls.provider.length, 0);
    });
    await withWorld({ provider }, async (calls) => {
      assertEquals((await handler(post({ ...body, pad: 'x'.repeat(120_000) }))).status, 413);
      assertEquals(calls.provider.length, 0);
    });
    await withWorld({ provider }, async (calls) => {
      const res = await handler(post(body));
      assertEquals(res.status, 200, await res.clone().text());
      assert(calls.provider.length >= 1);
      assert(calls.writes.some((c) => c.url.includes('ai_usage_events')));
    });
  });
}

Deno.test('chat-advisor : sans compte, aucun appel à OpenAI, mais les numéros d\'aide sont donnés', async () => {
  const handler = await load('chat-advisor');
  await withWorld({ provider: openAi('Salut') }, async (calls) => {
    const res = await (await handler(post({ message: 'Quel métier ?' }, 'anon'))).json();
    assertEquals(res.error, 'auth_required');
    const help = await (await handler(post({ message: "J'ai envie de mourir" }, 'anon'))).json();
    assert(help.reply.includes('3114'));
    assertEquals(calls.provider.length, 0);
    assertEquals((await handler(post({ ping: true }, 'anon'))).status, 400); // sonde de /statut
  });
});

Deno.test('log-school-event : droits sur l\'établissement', async () => {
  const handler = await load('log-school-event');
  const body = { eventType: 'school_updated', schoolId: SCHOOL, schoolName: 'Lycée', metadata: { libre: 'x' } };
  const inserted = (c: { writes: { url: string }[] }) => c.writes.filter((w) => w.url.includes('/event_log'));
  await withWorld({}, async (calls) => {
    assertEquals((await handler(post(body, 'anon'))).status, 401);
    assertEquals(inserted(calls).length, 0);
  });
  await withWorld({ rpc: { is_admin: false, is_establishment_admin: false } }, async (calls) => {
    assertEquals((await handler(post(body))).status, 403);
    assertEquals(inserted(calls).length, 0);
  });
  await withWorld({ rpc: { is_admin: false, is_establishment_admin: true } }, async (calls) => {
    assertEquals((await handler(post(body))).status, 200);
    assertEquals((await handler(post({ ...body, eventType: 'school_license_activated' }))).status, 403);
    assertEquals(inserted(calls).length, 1);
    assert(!calls.writes.at(-1)!.body.includes('libre'));
  });
  await withWorld({ rpc: { is_admin: true } }, async () => {
    assertEquals((await handler(post({ ...body, eventType: 'school_created' }))).status, 200);
  });
});

Deno.test('fonctions retirées : 410, sans aucun appel sortant', async () => {
  for (const name of ['stripe-payment', 'sync-diplomas', 'log-payment-event', 'semantic-match']) {
    const handler = await load(name);
    await withWorld({}, async (calls) => {
      assertEquals((await handler(post({}))).status, 410);
      assertEquals(calls.all.length, 0);
    });
  }
});

Deno.test('notify-slack-new-user : aucune donnée personnelle, compte exigé', async () => {
  const handler = await load('notify-slack-new-user');
  const profiles = [{ first_name: 'Awa', last_name: 'Test', email: 'awa@test.fr', age_range: '15-17' }];
  await withWorld({ counts: { profiles: 59 }, tables: { profiles } }, async (calls) => {
    assertEquals((await handler(post({}, 'anon'))).status, 401);
    assertEquals(calls.provider.length, 0);
    assertEquals((await handler(post({ user_id: USER }))).status, 200);
    assertEquals(JSON.parse(calls.provider[0].body), { text: 'Nouvelle inscription sur CléAvenir. Total : 59 comptes.' });
  });
});
