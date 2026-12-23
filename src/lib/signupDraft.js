const DRAFT_KEYS = ['signup_draft', 'unified_signup_data', 'signup_form_progress'];
// Jamais écrits sur l'appareil. L'accord aux conditions est aussi redonné à chaque reprise.
const UNSAVED_FIELDS = ['password', 'confirmPassword', 'passwordConfirm', 'termsAccepted'];

/** Copie des données du formulaire d'inscription, sans mot de passe. */
export const withoutSecrets = (formData) =>
  Object.fromEntries(Object.entries(formData || {}).filter(([field]) => !UNSAVED_FIELDS.includes(field)));

/*
 * Le brouillon contient un nom, un email, une date de naissance : il vit dans sessionStorage,
 * que le navigateur efface à la fermeture de l'onglet (ordinateurs partagés).
 */

/** Brouillon enregistré dans cet onglet, ou null. */
export const readDraft = (key) => {
  try {
    return JSON.parse(sessionStorage.getItem(key));
  } catch {
    return null;
  }
};

export const saveDraft = (key, draft) => {
  try { sessionStorage.setItem(key, JSON.stringify(draft)); } catch { /* stockage indisponible */ }
};

export const clearDraft = (key) => {
  try { sessionStorage.removeItem(key); } catch { /* stockage indisponible */ }
};

/** Efface les brouillons permanents laissés par d'anciennes versions du site. */
export const removeOldDrafts = () => {
  try { DRAFT_KEYS.forEach((key) => localStorage.removeItem(key)); } catch { /* stockage indisponible */ }
};
