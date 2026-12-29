import { supabase } from '@/lib/customSupabaseClient';

/**
 * Validates a secret invitation code and checks that it is still usable in the database.
 * @param {string} code - The invitation code to validate
 * @returns {Promise<{isValid: boolean, institution: object|null, message: string}>}
 */
export const verifyEstablishmentCode = async (code) => {
  if (!code || typeof code !== 'string') {
    return { isValid: false, institution: null, message: "Code vide" };
  }

  const cleanCode = code.trim().toUpperCase();

  // 1. Format Validation (Alphanumeric, 3-20 chars)
  const formatRegex = /^[A-Z0-9-]{3,20}$/;
  if (!formatRegex.test(cleanCode)) {
    return { 
      isValid: false, 
      institution: null, 
      message: "Format invalide (Lettres, chiffres et tirets uniquement)" 
    };
  }

  try {
    // 2. Look the code up through a database function (the code itself is never sent back to the browser)
    const { data: eduInstitutions, error: eduError } = await supabase
      .rpc('verify_establishment_code', { p_code: cleanCode });

    if (eduError) throw eduError;

    if (eduInstitutions && eduInstitutions.length > 0) {
       return { 
        isValid: true, 
        institution: eduInstitutions[0], 
        message: "Établissement trouvé !" 
      };
    }

    return { 
      isValid: false, 
      institution: null, 
      message: "Ce code d'invitation est inconnu ou n'est plus valable." 
    };

  } catch (err) {
    console.error("Error validating establishment code:", err);
    return { 
      isValid: false, 
      institution: null, 
      message: "Erreur de connexion lors de la vérification." 
    };
  }
};