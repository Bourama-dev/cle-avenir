// Contrôle de l'âge avant tout envoi à un fournisseur d'IA. Mêmes règles que src/lib/age.js :
// compte à partir de 13 ans, accord d'un parent avant 15 ans.
// Âge inconnu : rien n'est envoyé au fournisseur ; le reste du compte continue de fonctionner.

const MIN_AGE = 13;
const CONSENT_AGE = 15;

export type AgeBlock = 'birthdate_required' | 'consent_required' | 'too_young';

export const AGE_MESSAGES: Record<AgeBlock, string> = {
  birthdate_required:
    "Avant de continuer, j'ai besoin de ta date de naissance : la loi demande l'accord d'un parent avant 15 ans. " +
    '[Indique-la ici](/cleo), ça prend quelques secondes.',
  consent_required:
    "Tu as moins de 15 ans : il me faut l'accord d'un de tes parents avant qu'on puisse échanger. " +
    'Tu peux [lui envoyer la demande ici](/cleo).',
  too_young: 'CléAvenir est ouvert à partir de 13 ans.',
};

/** Âge en années révolues à la date donnée (AAAA-MM-JJ attendu), ou null si la date est absente ou invalide. */
export function ageFrom(dateOfBirth: unknown, today = new Date()): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(dateOfBirth ?? ''));
  if (!match) return null;
  const [y, m, d] = match.slice(1).map(Number);
  const month = today.getUTCMonth() + 1;
  const hadBirthday = month > m || (month === m && today.getUTCDate() >= d);
  const age = today.getUTCFullYear() - y - (hadBirthday ? 0 : 1);
  return age < 0 || age > 120 ? null : age;
}

/**
 * Ce qui empêche d'utiliser l'IA, ou null. Lève une erreur si le profil est illisible : dans le doute, rien ne part.
 * Seuls les administrateurs (table user_roles) sont dispensés : le rôle du profil est choisi à l'inscription.
 */
// deno-lint-ignore no-explicit-any
export async function ageBlock(admin: any, userId: string): Promise<AgeBlock | null> {
  const { data: profile, error } = await admin.from('profiles')
    .select('date_of_birth, parental_consent_status').eq('id', userId).maybeSingle();
  if (error) throw error;

  const age = ageFrom(profile?.date_of_birth);
  if (age !== null && age >= CONSENT_AGE) return null;

  const { data: role, error: roleError } = await admin.from('user_roles')
    .select('role').eq('user_id', userId).eq('role', 'admin').maybeSingle();
  if (roleError) throw roleError;
  if (role) return null;

  if (age === null) return 'birthdate_required';
  if (age < MIN_AGE) return 'too_young';
  return profile.parental_consent_status === 'approved' ? null : 'consent_required';
}
