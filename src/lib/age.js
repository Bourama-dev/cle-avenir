export const MIN_AGE = 13;
/** En dessous de cet âge, l'accord d'un parent est nécessaire (RGPD art. 8, loi française). */
export const CONSENT_AGE = 15;

/** Âge en années révolues, ou null si la date manque ou est invalide. Format attendu : AAAA-MM-JJ. */
export function calculateAge(dateOfBirth, today = new Date()) {
  const [y, m, d] = String(dateOfBirth ?? '').split('-').map(Number);
  if (!y || !m || !d) return null;
  const month = today.getMonth() + 1;
  const hadBirthday = month > m || (month === m && today.getDate() >= d);
  return today.getFullYear() - y - (hadBirthday ? 0 : 1);
}

export function birthDateError(dateOfBirth) {
  const age = calculateAge(dateOfBirth);
  if (age === null) return 'Date de naissance requise';
  if (age < 0 || age > 120) return 'Date de naissance invalide';
  if (age < MIN_AGE) return `Vous devez avoir au moins ${MIN_AGE} ans pour utiliser un compte CléAvenir`;
  return null;
}

/**
 * Ce qui manque avant de pouvoir utiliser le compte : 'birthdate', 'consent', 'terms' ou null.
 * Un profil non chargé (sans la colonne) ne bloque pas l'utilisateur.
 * usesAi : page qui parle à une IA. L'âge y est aussi demandé aux organisations, car le serveur l'exige.
 */
export function missingAccountStep(profile, { usesAi = false } = {}) {
  if (!profile || profile.date_of_birth === undefined) return null;
  if (profile.role === 'admin' || (profile.role === 'organization' && !usesAi)) return null;
  if (!profile.date_of_birth) return 'birthdate';
  const needsConsent = calculateAge(profile.date_of_birth) < CONSENT_AGE;
  if (needsConsent && profile.parental_consent_status !== 'approved') return 'consent';
  return profile.terms_accepted === false ? 'terms' : null;
}
