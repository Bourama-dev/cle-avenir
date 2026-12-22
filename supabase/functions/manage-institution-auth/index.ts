// Fonction retirée (audit sécurité) : elle s'exécutait avec les droits administrateur sans vérifier l'appelant
// et n'est plus utilisée par le site. Cette version ne fait plus rien et répond « 410 Gone ».
const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Content-Type': 'application/json',
};

Deno.serve((req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers });
  return new Response(JSON.stringify({ error: 'gone' }), { status: 410, headers });
});
