import { assert, assertEquals } from 'jsr:@std/assert@1';
import { load, post, USER, withWorld } from './helpers.ts';

Deno.test('delete-account : efface les CV (sous-dossiers compris) puis le compte de l\'appelant', async () => {
  const handler = await load('delete-account');
  const files = new Set([`${USER}/cv.pdf`, `${USER}/ancien/cv.pdf`]);
  const storage = (method: string, _path: string, body: string) => {
    if (method === 'DELETE') {
      const { prefixes } = JSON.parse(body) as { prefixes: string[] };
      return prefixes.filter((p) => files.delete(p)).map((name) => ({ name }));
    }
    const folder = `${JSON.parse(body).prefix}/`;
    const names = [...files].filter((f) => f.startsWith(folder)).map((f) => f.slice(folder.length));
    return [...new Set(names.map((n) => n.split('/')[0]))].map((name) => ({ name, id: names.includes(name) ? name : null }));
  };
  await withWorld({ storage }, async (calls) => {
    assertEquals((await handler(post({}, 'anon'))).status, 401);
    assertEquals(files.size, 2);
    // L'identifiant d'un autre compte dans la requête est ignoré.
    const res = await handler(post({ user_id: 'autre' }));
    assertEquals(res.status, 200, await res.clone().text());
    assertEquals(files.size, 0);
    const rpc = calls.writes.filter((c) => c.url.includes('/rpc/'));
    assertEquals(rpc.map((c) => JSON.parse(c.body)), [{ target_user_id: USER }]);
    assert(calls.all.indexOf(rpc[0]) > calls.all.findLastIndex((c) => c.method === 'DELETE'));
  });
});

Deno.test('delete-account : si un fichier résiste, le compte n\'est pas effacé', async () => {
  const handler = await load('delete-account');
  const storage = (method: string) => (method === 'DELETE' ? [] : [{ name: 'cv.pdf', id: '1' }]);
  await withWorld({ storage }, async (calls) => {
    assertEquals((await handler(post({}))).status, 500);
    assertEquals(calls.writes.filter((c) => c.url.includes('/rpc/')).length, 0);
  });
});
