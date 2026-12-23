/** Listes communes à l'inscription, à la modification du profil et à l'affichage. */

export const STATUS_OPTIONS = ['Élève', 'Étudiant', "En recherche d'emploi", 'Salarié', 'Autre'];

export const EDUCATION_LEVELS = [
  'Collège', 'Seconde', 'Première', 'Terminale', 'Bac', 'Bac+1', 'Bac+2', 'Bac+3', 'Bac+5', 'Doctorat',
];

export const INTEREST_OPTIONS = [
  { value: 'Commerce/Vente', label: 'Commerce / Business' },
  { value: 'Informatique',   label: 'Informatique / Tech' },
  { value: 'Santé',          label: 'Santé' },
  { value: 'Sciences',       label: 'Sciences' },
  { value: 'Éducation',      label: 'Éducation' },
  { value: 'Art/Design',     label: 'Art / Design' },
  { value: 'Ingénierie',     label: 'Ingénierie' },
  { value: 'Social',         label: 'Social' },
  { value: 'Environnement',  label: 'Environnement' },
];

// Anciennes valeurs déjà enregistrées dans des profils
const OLD_STATUSES = {
  student: 'Étudiant', job_seeker: "En recherche d'emploi", employed: 'Salarié', other: 'Autre',
};
const OLD_LEVELS = {
  terminal: 'Terminale', 'bac+3+': 'Bac+3',
};
const OLD_INTERESTS = {
  Business: 'Commerce/Vente', Technologie: 'Informatique', Tech: 'Informatique',
  Education: 'Éducation', 'Art & Design': 'Art/Design',
};
const PLAN_STATUSES = {
  'Élève': 'lyceen', 'Étudiant': 'etudiant', "En recherche d'emploi": 'en_recherche', 'Salarié': 'en_emploi',
};

export const normalizeStatus = (value) => OLD_STATUSES[value] || value || '';

export const normalizeEducationLevel = (value) => {
  if (!value) return '';
  const key = String(value).toLowerCase().replace(/\s/g, '');
  return OLD_LEVELS[key] || EDUCATION_LEVELS.find((level) => level.toLowerCase() === key) || value;
};

export const normalizeInterests = (values) =>
  [...new Set((values || []).map((value) => OLD_INTERESTS[value] || value))];

/** Statut attendu par le plan personnalisé, ou null si aucun ne correspond. */
export const planStatus = (value) => PLAN_STATUSES[normalizeStatus(value)] || null;

/** La valeur actuelle reste proposée même si elle ne fait plus partie de la liste (« Lycée » par exemple). */
export const withCurrent = (options, current) =>
  current && !options.includes(current) ? [current, ...options] : options;
