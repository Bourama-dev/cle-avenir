import { ACTIVITY_METIERS } from '../data/activityMetiers.js';
import { calculateAdvancedMatching } from './matchingAlgorithm.js';

/** Métier sans lien avec une activité du test : ni avantage, ni pénalité. */
const NEUTRAL = 50;
/** Un métier « proche » d'une activité compte moins qu'un métier où elle est centrale. */
const NEAR_WEIGHT = 0.6;
/** Réponse « Beaucoup » : à partir de là, on peut dire que l'activité plaît. */
const LIKED = 66;

const MIN_SCORE = 40;
const MAX_RESULTS = 15;
/** Au plus 2 métiers par famille ROME (3 premiers caractères) et 4 par activité, pour varier les pistes. */
const MAX_PER_FAMILY = 2;
const MAX_PER_ACTIVITY = 4;

const DIMENSIONS = ['R', 'I', 'A', 'S', 'E', 'C'];

/** Proximité non arrondie, pour départager les métiers qui affichent le même pourcentage. */
const closeness = (profile, riasec = {}) => {
  const sum = (f) => DIMENSIONS.reduce((total, d) => total + f(Number(profile[d]) || 0, Number(riasec[d]) || 0), 0);
  const norm = Math.sqrt(sum((p) => p * p) * sum((_, m) => m * m));
  return norm ? sum((p, m) => p * m) / norm : 0;
};

const strengthFor = ({ direct, proche }, code) => {
  if (direct.some((c) => code.startsWith(c))) return 1;
  if (proche.some((c) => code.startsWith(c))) return NEAR_WEIGHT;
  return 0;
};

/**
 * Goût pour les activités liées à ce métier, d'après les réponses au test.
 * @returns {{ score: number, activity: { id: string, texte: string } | null }}
 *   activity : l'activité aimée qui explique le mieux le métier, s'il y en a une.
 */
export function getActivityAffinity(code, answers) {
  let best = null;
  for (const [id, links] of Object.entries(ACTIVITY_METIERS)) {
    const strength = strengthFor(links, code || '');
    if (!strength) continue;
    const value = Number(answers[id]?.value) || 0;
    const score = NEUTRAL + (value - NEUTRAL) * strength;
    if (!best || score > best.score) best = { score, value, id, texte: links.texte };
  }
  if (!best) return { score: NEUTRAL, activity: null };
  return {
    score: best.score,
    activity: best.value >= LIKED ? { id: best.id, texte: best.texte } : null,
  };
}

/**
 * Métiers proposés après le test, du plus au moins proche.
 * @param {Object} profile        Profil RIASEC
 * @param {Array}  metiers        Métiers de metierService.getAllMetiersForMatching()
 * @param {Object} [options]
 * @param {Object|null} [options.answers]      Réponses au test ; sans elles, seul le profil compte
 * @param {Object|null} [options.userCriteria] Études, salaire, situation
 */
export function recommendMetiers(profile, metiers, { answers = null, userCriteria = null } = {}) {
  const scored = metiers
    .map((metier) => {
      const affinity = answers ? getActivityAffinity(metier.code, answers) : null;
      const match = calculateAdvancedMatching(profile, metier, userCriteria, affinity?.score ?? null);
      return match && {
        match: { ...match, likedActivity: affinity?.activity ?? null },
        closeness: closeness(profile, metier.riasec),
      };
    })
    .filter((m) => m && m.match.finalScore >= MIN_SCORE)
    .sort((a, b) => b.match.finalScore - a.match.finalScore || b.closeness - a.closeness)
    .map((m) => m.match);

  const perFamily = {};
  const perActivity = {};
  const selected = [];
  for (const match of scored) {
    if (selected.length === MAX_RESULTS) break;
    const family = String(match.metierCode).slice(0, 3);
    const activity = match.likedActivity?.id;
    if ((perFamily[family] || 0) >= MAX_PER_FAMILY) continue;
    if (activity && (perActivity[activity] || 0) >= MAX_PER_ACTIVITY) continue;
    perFamily[family] = (perFamily[family] || 0) + 1;
    if (activity) perActivity[activity] = (perActivity[activity] || 0) + 1;
    selected.push(match);
  }
  return selected;
}
