// Réponse d'une fonction retirée (audit sécurité du 29/12/2026) : elle ne lit rien, n'écrit rien
// et n'appelle aucun service. Le site n'utilise plus ces fonctions.
const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Content-Type': 'application/json',
};

export const gone = (req: Request) =>
  req.method === 'OPTIONS'
    ? new Response('ok', { headers })
    : new Response(JSON.stringify({ error: 'gone' }), { status: 410, headers });
