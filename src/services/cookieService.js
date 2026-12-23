import { supabase } from '@/lib/customSupabaseClient';
import { BANNER_VERSION, consentManager } from '@/services/consentManager';

export const NO_COOKIES = { essential: true, analytics: false, marketing: false, social: false };
export const ALL_COOKIES = { essential: true, analytics: true, marketing: true, social: true };

export const cookieService = {
  /** Le choix s'applique toujours ; pour un compte connecté, il est aussi enregistré comme preuve. */
  async saveCookiePreferences(userId, preferences) {
    const { analytics, marketing, social } = { ...NO_COOKIES, ...preferences };
    const prefs = { essential: true, analytics, marketing, social };
    consentManager.saveChoice(prefs);

    if (userId) {
      const results = await Promise.all([
        supabase.from('user_cookie_preferences')
          .upsert({ user_id: userId, ...prefs, timestamp: new Date().toISOString() }, { onConflict: 'user_id' }),
        supabase.from('consent_logs').insert({
          user_id: userId,
          consent_type: 'cookie_banner',
          agreed: analytics || marketing || social,
          preferences: { ...prefs, banner_version: BANNER_VERSION },
        }),
      ]);
      results.forEach(({ error }) => {
        if (error) console.error('Failed to save cookie preferences to DB:', error.message);
      });
    }

    if (!analytics) consentManager.stopTrackers();
    return prefs;
  },

  /** Choix en cours sur cet appareil ; tout est refusé tant que rien n'a été choisi. */
  getCookiePreferences() {
    const { analytics, marketing, social } = consentManager.readChoice() ?? NO_COOKIES;
    return { essential: true, analytics, marketing, social };
  },

  hasChosen() {
    return consentManager.readChoice() !== null;
  },

  async updateGlobalCookiePolicy(adminId, policyText, version) {
    try {
      const { data, error } = await supabase
        .from('cookie_policies')
        .insert([{
          policy: policyText,
          updated_by: adminId,
          version: version
        }])
        .select()
        .single();
        
      if (error) throw error;
      
      await supabase.from('rgpd_audit_logs').insert([{
        action: 'GLOBAL_COOKIE_POLICY_UPDATE',
        user_id: adminId,
        details: { version }
      }]);
      
      return data;
    } catch (error) {
      console.error('Error updating global cookie policy:', error);
      throw error;
    }
  }
};
