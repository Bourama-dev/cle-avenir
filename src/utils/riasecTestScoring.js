import { optimizedQuestions, RIASEC_MAX_POSSIBLE } from '../data/optimizedQuestions.js';

const DIMENSIONS = ['R', 'I', 'A', 'S', 'E', 'C'];

/** Une réponse changée d'un cran déplace une dimension d'environ 7 points : en dessous, l'ordre n'est pas sûr. */
export const TIEBREAK_GAP = 7;

/** Écart sous lequel la page de résultats juge le profil trop uniforme pour conclure. */
const FLAT_PROFILE_SPREAD = 10;

const ranked = (profile) => Object.entries(profile).sort(([, a], [, b]) => b - a);

/** Profil de 0 à 100 par dimension, à partir des réponses { id: { category, value } }. */
export function computeProfile(answers) {
  const raw = Object.fromEntries(DIMENSIONS.map((d) => [d, 0]));
  optimizedQuestions.forEach(({ id, category }) => {
    raw[category] += answers[id]?.value ?? 0;
  });
  return Object.fromEntries(
    DIMENSIONS.map((d) => [d, Math.min(100, Math.round((raw[d] / RIASEC_MAX_POSSIBLE[d]) * 100))])
  );
}

/** Dimensions à départager : celles trop proches de la première. Vide si l'ordre est net ou le profil plat. */
export function getTiebreakCandidates(profile) {
  const scores = Object.values(profile);
  const top = Math.max(...scores);
  if (top - Math.min(...scores) < FLAT_PROFILE_SPREAD) return [];
  const close = ranked(profile).filter(([, v]) => top - v <= TIEBREAK_GAP).map(([d]) => d);
  return close.length > 1 ? close : [];
}

/**
 * Place la dimension choisie juste devant les autres, d'un seul point : l'ordre change,
 * mais les scores montrent toujours que les dimensions sont proches.
 */
export function applyTiebreak(profile, choice) {
  const bestOther = Math.max(...DIMENSIONS.filter((d) => d !== choice).map((d) => profile[d]));
  if (profile[choice] > bestOther) return profile;
  const score = Math.min(100, bestOther + 1);
  return Object.fromEntries(
    DIMENSIONS.map((d) => [d, d === choice ? score : Math.min(profile[d], score - 1)])
  );
}

/** Code de trois lettres au plus, sans les dimensions à 0. */
export function computeProfileCode(profile) {
  const sorted = ranked(profile);
  const present = sorted.filter(([, v]) => v > 0).slice(0, 3);
  return (present.length ? present : sorted.slice(0, 1)).map(([letter]) => letter).join('');
}

/**
 * - gap : écart entre les deux premières dimensions
 * - clarity : 'élevée' | 'modérée' | 'diffuse', selon cet écart
 * - engagement : moyenne des trois premières dimensions
 */
export function computeProfileMeta(profile) {
  const values = ranked(profile).map(([, v]) => v);
  const gap = values[0] - values[1];
  const clarity = gap >= 25 ? 'élevée' : gap >= 12 ? 'modérée' : 'diffuse';
  const engagement = Math.round((values[0] + values[1] + values[2]) / 3);
  return { clarity, gap, engagement };
}

/**
 * Vrai si ces réponses sont bien celles qui ont donné ce profil : d'autres écrans enregistrent
 * aussi un profil, et des réponses d'un ancien test ne doivent pas servir pour un autre.
 */
export function answersMatchProfile(answers, profile) {
  if (!answers || !profile || !optimizedQuestions.every(({ id }) => answers[id])) return false;
  let expected = computeProfile(answers);
  if (answers.departage?.category) expected = applyTiebreak(expected, answers.departage.category);
  return DIMENSIONS.every((d) => expected[d] === profile[d]);
}
