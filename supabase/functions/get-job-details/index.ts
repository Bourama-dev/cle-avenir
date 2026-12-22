import { corsHeaders } from './cors.ts';
import { guarded, safeToken } from '../_shared/guard.ts';

const AUTH_URLS = [
  'https://entreprise.francetravail.fr/connexion/oauth2/access_token?realm=/partenaire',
  'https://www.francetravail.io/connect/oauth2/access_token?realm=%2Fpartenaire',
];

async function getToken(clientId: string, secret: string): Promise<string> {
  let lastErr = 'unknown';
  for (const url of AUTH_URLS) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          grant_type: 'client_credentials',
          client_id: clientId,
          client_secret: secret,
          scope: 'api_offresdemploiv2 o2dsoffre',
        }).toString(),
      });
      if (res.ok) {
        const d = await res.json();
        if (d.access_token) return d.access_token;
      }
      lastErr = `HTTP ${res.status}`;
    } catch (e) {
      lastErr = String(e);
    }
  }
  throw new Error(`Auth failed: ${lastErr}`);
}

Deno.serve(guarded('get-job-details', async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    // L'identifiant est inséré dans le chemin de l'URL de l'API : lettres/chiffres uniquement
    // (sinon "../" permettrait d'atteindre d'autres points d'accès avec notre jeton).
    const jobId = safeToken(body?.jobId, 32);

    if (!jobId) {
      return new Response(
        JSON.stringify({ error: 'Missing or invalid jobId parameter' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Support both new and old secret names
    const clientId =
      Deno.env.get('FRANCE_TRAVAIL_CLIENT_ID') ??
      Deno.env.get('POLE_EMPLOI_CLIENT_ID');
    const clientSecret =
      Deno.env.get('FRANCE_TRAVAIL_SECRET') ??
      Deno.env.get('POLE_EMPLOI_CLIENT_SECRET');

    if (!clientId || !clientSecret) {
      return new Response(
        JSON.stringify({ error: 'credentials_missing' }),
        { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const token = await getToken(clientId, clientSecret);

    const jobRes = await fetch(
      `https://api.francetravail.io/partenaire/offresdemploi/v2/offres/${encodeURIComponent(jobId)}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      }
    );

    if (jobRes.status === 404 || jobRes.status === 204) {
      return new Response(
        JSON.stringify({ error: 'Job not found' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (!jobRes.ok) {
      const text = await jobRes.text();
      console.error(`[get-job-details] API error ${jobRes.status}: ${text}`);
      return new Response(
        JSON.stringify({ error: `API error ${jobRes.status}` }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const job = await jobRes.json();

    const formattedJob = {
      id: job.id,
      title: job.intitule,
      description: job.description,
      company: job.entreprise?.nom || 'Entreprise Confidentielle',
      company_logo: job.entreprise?.logo,
      location: job.lieuTravail?.libelle || job.lieuTravail?.codePostal || 'France',
      contract_type: job.typeContratLibelle,
      salary_range: job.salaire?.libelle || 'Non sp\u00e9cifi\u00e9',
      published_at: job.dateCreation,
      url: job.contact?.urlPostulation || job.origineOffre?.urlOrigine || null,
      skills: job.competences?.map((c: any) => ({ name: c.libelle, code: c.code })) || [],
      benefits: [],
      experience: job.experienceLibelle,
      education: job.formations?.map((f: any) => `${f.niveauLibelle} - ${f.domaineLibelle}`).join(', ') || null,
      source: 'france_travail',
      sectors: job.secteurActiviteLibelle ? [job.secteurActiviteLibelle] : [],
      working_conditions: job.conditionsTravail,
      codeRome: job.romeCode,
      romeCode: job.romeCode,
      appellationLibelle: job.appellationLibelle,
    };

    return new Response(
      JSON.stringify(formattedJob),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (err) {
    console.error('[get-job-details] Error:', err);
    return new Response(
      JSON.stringify({ error: 'internal_error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
}));
