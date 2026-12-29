import { supabase } from '@/lib/customSupabaseClient';
import { EventLogger } from '@/services/eventLoggerService';
import { EVENT_TYPES } from '@/constants/eventTypes';

// Columns every account may read. Internal ones (code, contact email, counters) come from
// get_establishments_private(), which only answers admins and the school's own staff.
export const ESTABLISHMENT_COLUMNS = 'id, name, type, address, website, email, phone, status, student_count, created_at, updated_at, uai, city, postal_code, region, sector, description, logo_url';

async function withPrivateFields(establishments) {
  if (!establishments?.length) return [];
  const { data, error } = await supabase.rpc('get_establishments_private', { p_ids: establishments.map((e) => e.id) });
  if (error) throw error;
  const byId = new Map((data || []).map((row) => [row.id, row]));
  return establishments.map((e) => ({ ...e, ...byId.get(e.id) }));
}

const EDITABLE_FIELDS = ['name', 'type', 'address', 'website', 'email', 'phone', 'code', 'status', 'email_count', 'uai', 'city', 'postal_code', 'region', 'sector', 'description', 'contact_email', 'code_updated_at', 'paused_at'];

const pickEditable = (values) => Object.fromEntries(
  Object.entries(values).filter(([key]) => EDITABLE_FIELDS.includes(key))
);

// Emails come from the form as strings or { email } objects.
const normalizeEmails = (emails = []) => [...new Set(
  emails
    .map((entry) => (typeof entry === 'string' ? entry : entry?.email))
    .filter(Boolean)
    .map((email) => email.trim().toLowerCase())
)];

// Staff emails allowed to sign in to the establishment space.
async function syncAuthorizedEmails(establishmentId, emails) {
  const wanted = normalizeEmails(emails);
  const { data: current, error } = await supabase
    .from('authorized_emails')
    .select('id, email')
    .eq('establishment_id', establishmentId);
  if (error) throw error;

  const toRemove = (current || []).filter((row) => !wanted.includes(row.email.toLowerCase()));
  const existing = new Set((current || []).map((row) => row.email.toLowerCase()));
  const toAdd = wanted.filter((email) => !existing.has(email));

  if (toRemove.length) {
    const { error: deleteError } = await supabase.from('authorized_emails').delete().in('id', toRemove.map((row) => row.id));
    if (deleteError) throw deleteError;
  }
  if (toAdd.length) {
    const { error: insertError } = await supabase
      .from('authorized_emails')
      .insert(toAdd.map((email) => ({ establishment_id: establishmentId, email, status: 'active' })));
    if (insertError) {
      throw insertError.code === '23505'
        ? new Error('Un des emails a déjà accès à un autre établissement.')
        : insertError;
    }
  }
}

const EstablishmentService = {
  async getEstablishments({ page = 1, limit = 10, filters = {}, sort = { column: 'created_at', direction: 'desc' } } = {}) {
    try {
      let query = supabase.from('educational_institutions').select(ESTABLISHMENT_COLUMNS, { count: 'exact' });

      if (filters.search) query = query.ilike('name', `%${filters.search}%`);
      if (filters.type && filters.type !== 'all') query = query.eq('type', filters.type);
      if (filters.status && filters.status !== 'all') {
        if (filters.status === 'active') query = query.eq('status', 'active');
        else query = query.neq('status', 'active');
      }

      query = query.order(sort.column, { ascending: sort.direction === 'asc' });
      const from = (page - 1) * limit;
      const to = from + limit - 1;
      query = query.range(from, to);

      const { data, error, count } = await query;
      if (error) throw error;
      return { data: await withPrivateFields(data), count };
    } catch (error) {
      console.error('Error in getEstablishments:', error);
      return { data: [], count: 0, error };
    }
  },

  async getStats() {
    try {
      const { count: total } = await supabase.from('educational_institutions').select('id', { count: 'exact', head: true });
      const { count: active } = await supabase.from('educational_institutions').select('id', { count: 'exact', head: true }).eq('status', 'active');
      const inactive = (total || 0) - (active || 0);
      return { total: total || 0, active: active || 0, inactive };
    } catch (error) {
      console.error('Error fetching stats:', error);
      return { total: 0, active: 0, inactive: 0 };
    }
  },

  async getEstablishmentById(id) {
    try {
      const { data, error } = await supabase.from('educational_institutions').select(ESTABLISHMENT_COLUMNS).eq('id', id).maybeSingle();
      if (error) throw error;
      if (!data) return null;

      const [emails, students, programs, logs] = await Promise.all([
        supabase.from('authorized_emails').select('email').eq('establishment_id', id),
        supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('establishment_id', id),
        supabase.from('institution_programs').select('count', { count: 'exact', head: true }).eq('institution_id', id),
        supabase.from('establishment_activity_logs').select('*').eq('establishment_id', id).order('created_at', { ascending: false }).limit(10)
      ]);

      return {
        ...(await withPrivateFields([data]))[0],
        emails: emails.data?.map(e => e.email) || [],
        stats: { studentCount: students.count || 0, formationCount: programs.count || 0, loginCount: 0, activationRate: 0 },
        logs: logs.data || []
      };
    } catch (error) {
      console.error(`Error fetching establishment ${id}:`, error);
      throw error;
    }
  },

  async createEstablishment(establishmentData) {
    try {
      const { emails, ...mainData } = establishmentData;
      const { data, error } = await supabase.from('educational_institutions').insert([pickEditable(mainData)]).select(ESTABLISHMENT_COLUMNS).single();
      if (error) throw error;

      if (emails?.length) await syncAuthorizedEmails(data.id, emails);

      await EventLogger.logSchoolEvent(EVENT_TYPES.SCHOOL_CREATED, data.id, data.name);
      return (await withPrivateFields([data]))[0];
    } catch (error) {
      console.error('Error creating establishment:', error);
      throw error;
    }
  },

  async updateEstablishment(id, updates) {
    try {
      const { emails, ...mainData } = updates;
      const cleanUpdates = pickEditable(mainData);

      const { data, error } = await supabase.from('educational_institutions').update(cleanUpdates).eq('id', id).select(ESTABLISHMENT_COLUMNS).maybeSingle();
      if (error) throw error;

      if (emails) await syncAuthorizedEmails(id, emails);
      return data ? (await withPrivateFields([data]))[0] : data;
    } catch (error) {
      console.error('Error updating establishment:', error);
      throw error;
    }
  },

  async deleteEstablishment(id) {
    try {
      const { data: est } = await supabase.from('educational_institutions').select('name').eq('id', id).maybeSingle();
      const { error } = await supabase.from('educational_institutions').delete().eq('id', id);
      if (error) throw error;
      await EventLogger.logSchoolEvent('school_deleted', id, est?.name || 'Unknown School');
      return true;
    } catch (error) {
      console.error('Error deleting establishment:', error);
      throw error;
    }
  },

  async getDashboardStats(id) {
    try {
      const { data, error } = await supabase.from('educational_institutions').select('student_count').eq('id', id).single();
      if (error) throw error;
      const { count: programCount } = await supabase.from('institution_programs').select('*', { count: 'exact', head: true }).eq('institution_id', id);
      return { totalUsers: data.student_count || 0, activeTests: programCount || 0, completionRate: 0, departmentCount: 0 };
    } catch (e) {
      console.error('Stats error', e);
      return { totalUsers: 0 };
    }
  },

  async getActivityLogs(id, limit = 5) {
     const { data, error } = await supabase.from('establishment_activity_logs').select('*').eq('establishment_id', id).order('created_at', { ascending: false }).limit(limit);
     if (error) return [];
     return data;
  },

  // Real data methods using realEstablishmentDataService
  async getEstablishmentStudents(institutionId, limit = 50, offset = 0) {
    try {
      const { realEstablishmentDataService } = await import('./realEstablishmentDataService');
      return await realEstablishmentDataService.getEstablishmentStudents(institutionId, limit, offset);
    } catch (error) {
      console.error('Error fetching real establishment students:', error);
      return { students: [], total: 0 };
    }
  },

  async getEstablishmentTeachers(institutionId, limit = 50) {
    try {
      const { realEstablishmentDataService } = await import('./realEstablishmentDataService');
      return await realEstablishmentDataService.getEstablishmentStaff(institutionId, limit);
    } catch (error) {
      console.error('Error fetching real establishment teachers:', error);
      return [];
    }
  },

  async getEstablishmentClasses(institutionId, limit = 50) {
    try {
      const { realEstablishmentDataService } = await import('./realEstablishmentDataService');
      return await realEstablishmentDataService.getInstitutionPrograms(institutionId, limit);
    } catch (error) {
      console.error('Error fetching real establishment classes:', error);
      return [];
    }
  },

  async getEstablishmentTestResults(institutionId) {
    try {
      const { realEstablishmentDataService } = await import('./realEstablishmentDataService');
      const recommendations = await realEstablishmentDataService.getStudentRecommendations(institutionId);

      // Aggregate results by profile type
      const profileCounts = {};
      recommendations.forEach(rec => {
        if (rec.dominant_profile) {
          profileCounts[rec.dominant_profile] = (profileCounts[rec.dominant_profile] || 0) + 1;
        }
      });

      return {
        byProfile: Object.entries(profileCounts).map(([name, value]) => ({ name, value })),
        byClass: [],
        byLevel: []
      };
    } catch (error) {
      console.error('Error fetching establishment test results:', error);
      return { byProfile: [], byClass: [], byLevel: [] };
    }
  },

  async getEstablishmentRecommendations(institutionId) {
    try {
      const { realEstablishmentDataService } = await import('./realEstablishmentDataService');
      const { realCareerDataService } = await import('./realCareerDataService');

      const recommendations = await realEstablishmentDataService.getStudentRecommendations(institutionId, 100);

      // Parse and count recommended careers
      const careerCounts = {};
      recommendations.forEach(rec => {
        if (rec.recommended_metiers && Array.isArray(rec.recommended_metiers)) {
          rec.recommended_metiers.forEach(career => {
            const key = career.libelle || career.name || career;
            careerCounts[key] = (careerCounts[key] || 0) + 1;
          });
        }
      });

      const topCareers = Object.entries(careerCounts)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 10)
        .map(([name, value]) => ({ name, value }));

      return {
        topCareers: topCareers.length > 0 ? topCareers : [],
        byProfile: [],
        byClass: []
      };
    } catch (error) {
      console.error('Error fetching establishment recommendations:', error);
      return { topCareers: [], byProfile: [], byClass: [] };
    }
  },

  async getEstablishmentStatistics(institutionId) {
    try {
      const { realEstablishmentDataService } = await import('./realEstablishmentDataService');
      return await realEstablishmentDataService.getEstablishmentStatistics(institutionId);
    } catch (error) {
      console.error('Error fetching establishment statistics:', error);
      return {
        totalStudents: 0,
        activeStudents: 0,
        completedTests: 0,
        completionRate: 0,
        programCount: 0,
        staffCount: 0
      };
    }
  }
};

export { EstablishmentService, EstablishmentService as establishmentService };