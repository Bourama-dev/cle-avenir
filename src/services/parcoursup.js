import { invokeEdge } from '@/lib/edgeFunctions';

export async function fetchFormations(params = {}) {
  const limit = params.limit ? parseInt(params.limit, 10) : 100;
  const offset = params.offset ? parseInt(params.offset, 10) : 0;
  const text = (v) => (v && v !== 'all' ? String(v).trim() : undefined);

  try {
    const data = await invokeEdge('parcoursup-api', {
      action: 'formations',
      q: text(params.q),
      ville: text(params.ville),
      latitude: params.latitude ?? undefined,
      longitude: params.longitude ?? undefined,
      radius: params.radius ? Number(params.radius) : undefined,
      sector: text(params.sector),
      niveau: text(params.niveau),
      source: text(params.source),
      limit,
      offset,
    });
    if (data.success === false) throw new Error('Parcoursup ne répond pas pour le moment. Veuillez réessayer.');

    const results = Array.isArray(data.results) ? data.results : [];
    return { success: true, results, count: results.length, total: data.total ?? results.length, limit, offset };
  } catch (error) {
    return { success: false, error: error.message, results: [], total: 0 };
  }
}

/** Fiche d'une formation Parcoursup (identifiant "psup_12345"), ou null si elle n'existe pas. */
export async function getFormationById(id) {
  const data = await invokeEdge('parcoursup-api', { action: 'formation_details', id });
  return data.success ? data.result : null;
}
