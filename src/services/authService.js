import { supabase } from '@/lib/customSupabaseClient';
import { currentLegalVersions, recordTermsAcceptance } from '@/lib/termsAcceptance';

export const AuthService = {
  async signup(email, password, profileData) {
    try {
      const legalVersions = await currentLegalVersions();

      // 1. Create user in Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            first_name: profileData.first_name,
            last_name: profileData.last_name,
            ...legalVersions,
            terms_accepted_at: new Date().toISOString()
          }
        }
      });

      if (authError) throw authError;
      if (!authData.user) throw new Error("No user returned from signup");

      // Handle boolean conversion for wants_long_studies
      let wantsLongStudiesBool = null;
      if (profileData.wants_long_studies === 'Oui' || profileData.wants_long_studies === true) wantsLongStudiesBool = true;
      else if (profileData.wants_long_studies === 'Non' || profileData.wants_long_studies === false) wantsLongStudiesBool = false;

      // 2. Save profile to user_profiles table
      const { error: profileError } = await supabase
        .from('profiles')
        .upsert({
          id: authData.user.id,

          email,
          first_name: profileData.first_name,
          last_name: profileData.last_name,

          region: profileData.region,
          city: profileData.city,

          education_level: profileData.education_level,
          specialization: profileData.education_specialty,

          user_status: profileData.current_status,

          date_of_birth: profileData.dateOfBirth || null,

          age_range: profileData.age
            ? `${profileData.age}-${profileData.age}`
            : null,

          interests: profileData.interests || [],

          constraints: {
            selected: profileData.constraints || []
          },

          answers: {
            wants_long_studies: wantsLongStudiesBool,
            salary_range: profileData.salaryRange || null
          },

          completed_at: new Date().toISOString(),
          updated_at: new Date().toISOString()

        }, { onConflict: 'id' });

      if (profileError) {
        console.error("Profile creation error:", profileError);
        // We throw here to ensure the caller knows the profile failed, even if auth succeeded
        throw new Error(`Account created, but profile save failed: ${profileError.message}`);
      }

      // Le compte existe déjà : un échec ici ne doit pas bloquer l'utilisateur, l'accord
      // figure aussi dans les métadonnées du compte.
      const { error: consentError } = await recordTermsAcceptance(authData.user.id, legalVersions, 'email');
      if (consentError) console.error('[authService] Terms acceptance not saved:', consentError.message);

      // Slack notification (non-blocking — failure must not break signup)
      supabase.functions.invoke('notify-slack-new-user', {
        body: { user_id: authData.user.id }
      }).catch(err => console.warn('[authService] Slack notification failed:', err));

      return { data: authData, error: null };
    } catch (error) {
      console.error("Signup error:", error.message);
      return { data: null, error };
    }
  },

  async login(email, password) {
    // Step 1: Authenticate — only this can be a real login failure
    let authData;
    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password });
      if (authError) throw authError;
      authData = data;
    } catch (error) {
      console.error("Login auth error:", error.message);
      return { data: null, error };
    }

    // Step 2: Fetch profile — failure here must NOT block the login
    let profileData = null;
    if (authData.user) {
      try {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authData.user.id)
          .single();
        profileData = profile;
      } catch (profileError) {
        console.warn("Profile fetch failed after login (non-blocking):", profileError?.message);
      }
    }

    return { data: { session: authData.session, user: authData.user, profile: profileData }, error: null };
  },

  async getProfile(userId) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) throw error;

      return { data, error: null };
    } catch (error) {
      console.error("Get profile error:", error.message);
      return { data: null, error };
    }
  },

  async updateProfile(userId, profileData) {
    try {
      // Handle boolean conversion for wants_long_studies
      let wantsLongStudiesBool = null;
      if (profileData.wants_long_studies === 'Oui' || profileData.wants_long_studies === true) wantsLongStudiesBool = true;
      else if (profileData.wants_long_studies === 'Non' || profileData.wants_long_studies === false) wantsLongStudiesBool = false;

      const updatePayload = {
        ...profileData,
        wants_long_studies: wantsLongStudiesBool,
        updated_at: new Date().toISOString()
      };

      // Ensure age is integer if provided
      if (updatePayload.age) {
        updatePayload.age = parseInt(updatePayload.age, 10);
      }

      const { data, error } = await supabase
        .from('profiles')
        .update(updatePayload)
        .eq('id', userId)
        .select();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      console.error("Update profile error:", error.message);
      return { data: null, error };
    }
  },

  async logout() {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.warn("Logout error", err);
    } finally {
      localStorage.removeItem('authToken');
      localStorage.removeItem('userSession');
      localStorage.removeItem('temp_test_answers');
      localStorage.removeItem('temp_test_scores');
    }
    return { success: true };
  },

  async signInWithGoogle() {
    // Clear any existing local session before starting a fresh OAuth flow.
    // If a stale/expired session sits in localStorage, Supabase's internal
    // _recoverAndRefresh() will try to refresh it on the callback page.
    // When the refresh fails it calls its internal _logout() which deletes
    // the PKCE code_verifier — making the subsequent exchangeCodeForSession
    // fail with "both auth code and code verifier should be non-empty".
    // scope:'local' clears storage without an API call (safe even if offline).
    await supabase.auth.signOut({ scope: 'local' }).catch(() => {});

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
        queryParams: {
          access_type: 'offline',
          // 'select_account' lets returning users pick their account without
          // re-showing the full consent screen every time
          prompt: 'select_account'
        }
      }
    });
    if (error) throw error;
    return data;
  },

  async completeGoogleProfile(userId, profileData, user = null) {
    try {
      let wantsLongStudiesBool = null;
      if (profileData.wants_long_studies === 'Oui' || profileData.wants_long_studies === true) wantsLongStudiesBool = true;
      else if (profileData.wants_long_studies === 'Non' || profileData.wants_long_studies === false) wantsLongStudiesBool = false;

      // Include identity fields so the upsert succeeds even if the profile stub
      // was never created (e.g. hard reload before it was saved).
      const meta = user?.user_metadata || {};
      const nameParts = (meta.full_name || '').split(' ');

      const { error } = await supabase
        .from('profiles')
        .upsert({
          id: userId,
          email: user?.email || profileData.email || null,
          first_name: meta.given_name || nameParts[0] || profileData.first_name || '',
          last_name: meta.family_name || nameParts.slice(1).join(' ') || profileData.last_name || '',
          avatar_url: meta.avatar_url || null,
          role: 'user',
          region: profileData.region,
          city: profileData.city,
          education_level: profileData.education_level,
          specialization: profileData.education_specialty,
          user_status: profileData.current_status,
          date_of_birth: profileData.dateOfBirth || null,
          age_range: profileData.age ? `${profileData.age}-${profileData.age}` : null,
          interests: profileData.interests || [],
          constraints: { selected: profileData.constraints || [] },
          answers: {
            wants_long_studies: wantsLongStudiesBool,
            salary_range: profileData.salaryRange || null
          },
          completed_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }, { onConflict: 'id' });

      if (error) throw error;

      // Sans preuve de l'accord, l'inscription n'est pas terminée : l'utilisateur peut réessayer
      const { error: consentError } = await recordTermsAcceptance(userId, await currentLegalVersions(), 'google');
      if (consentError) throw consentError;

      // Slack notification (non-blocking)
      supabase.functions.invoke('notify-slack-new-user', {
        body: { user_id: userId }
      }).catch(err => console.warn('[authService] Slack notification failed:', err));

      return { error: null };
    } catch (error) {
      console.error('Complete Google profile error:', error.message);
      return { error };
    }
  },

  async isAuthenticated() {
    const { data: { session } } = await supabase.auth.getSession();
    return !!session;
  },

  async getSession() {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) throw error;
    return session;
  }
};