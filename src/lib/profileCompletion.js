const PROFILE_FIELDS = [
  { label: 'Prénom',             done: (p) => !!p.first_name },
  { label: 'Nom',                done: (p) => !!p.last_name },
  { label: 'Région',             done: (p) => !!p.region },
  { label: "Niveau d'études",    done: (p) => !!p.education_level },
  { label: 'Situation actuelle', done: (p) => !!p.user_status },
  { label: 'Âge',                done: (p) => !!(p.date_of_birth || p.age_range) },
  { label: "Centres d'intérêt",  done: (p) => Array.isArray(p.interests) && p.interests.length > 0 },
];

/** Pourcentage de profil rempli ; ne compte que des champs modifiables dans « Modifier mon profil ». */
export const calcCompletion = (profile) => {
  const done = PROFILE_FIELDS.filter((field) => field.done(profile || {}));
  return {
    pct: Math.round((done.length / PROFILE_FIELDS.length) * 100),
    done: done.map((field) => field.label),
    missing: PROFILE_FIELDS.filter((field) => !done.includes(field)).map((field) => field.label),
  };
};
