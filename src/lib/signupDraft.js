const DRAFT_KEYS = ['signup_draft', 'unified_signup_data', 'signup_form_progress'];
// Jamais écrits sur l'appareil. L'accord aux conditions est aussi redonné à chaque reprise.
const UNSAVED_FIELDS = ['password', 'confirmPassword', 'passwordConfirm', 'termsAccepted'];

/** Copie des données du formulaire d'inscription, sans mot de passe. */
export const withoutSecrets = (formData) =>
  Object.fromEntries(Object.entries(formData || {}).filter(([field]) => !UNSAVED_FIELDS.includes(field)));

/** Efface les mots de passe que d'anciennes versions du site ont laissés dans les brouillons. */
export const cleanStoredDrafts = () => {
  for (const key of DRAFT_KEYS) {
    try {
      const draft = JSON.parse(localStorage.getItem(key));
      if (!draft) continue;
      const clean = draft.formData
        ? { ...draft, formData: withoutSecrets(draft.formData) }
        : withoutSecrets(draft);
      localStorage.setItem(key, JSON.stringify(clean));
    } catch {
      try { localStorage.removeItem(key); } catch { /* stockage indisponible */ }
    }
  }
};
