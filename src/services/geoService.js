// Recherche de communes françaises (API publiques officielles, sans clé).
// Chaque hôte appelé ici doit figurer dans la directive connect-src de la CSP
// (tools/generate-seo-headers.js), sinon le navigateur bloque l'appel en production.

const TIMEOUT_MS = 5000;

async function getJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

const isValid = (c) => c.name && c.inseeCode && Number.isFinite(c.lat) && Number.isFinite(c.lon);

async function fromGeoApi(query) {
  const criterion = /^\d{5}$/.test(query)
    ? `codePostal=${query}`
    : `nom=${encodeURIComponent(query)}&boost=population`;
  const list = await getJson(
    `https://geo.api.gouv.fr/communes?${criterion}&fields=code,nom,codesPostaux,centre,codeDepartement&limit=6`,
  );
  return list.map((c) => ({
    name: c.nom,
    inseeCode: c.code,
    zipcode: /^\d{5}$/.test(query) ? query : c.codesPostaux?.[0],
    departement: c.codeDepartement,
    lat: Number(c.centre?.coordinates?.[1]),
    lon: Number(c.centre?.coordinates?.[0]),
  })).filter(isValid);
}

async function fromGeoplateforme(query) {
  const json = await getJson(
    `https://data.geopf.fr/geocodage/search?q=${encodeURIComponent(query)}&type=municipality&autocomplete=1&limit=6`,
  );
  return (json.features ?? []).map((f) => ({
    name: f.properties.city,
    inseeCode: f.properties.citycode,
    zipcode: f.properties.postcode,
    departement: (f.properties.context ?? '').split(',')[0].trim(),
    lat: Number(f.geometry.coordinates[1]),
    lon: Number(f.geometry.coordinates[0]),
  })).filter(isValid);
}

/** Communes correspondant à un nom ou un code postal. Lève une erreur seulement si les deux services échouent. */
export async function searchCommunes(rawQuery) {
  const query = String(rawQuery ?? '').trim();
  if (query.length < 2) return [];
  let answered = false;
  let lastError;
  for (const source of [fromGeoApi, fromGeoplateforme]) {
    try {
      const results = await source(query);
      answered = true;
      if (results.length > 0) return results;
    } catch (err) {
      lastError = err;
    }
  }
  if (!answered) throw lastError;
  return [];
}
