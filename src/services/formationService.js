import { supabase } from '@/lib/customSupabaseClient';
import { queueRequest } from './requestQueueService';
import { getFormationById } from './parcoursup';

// Met une formation Parcoursup au format attendu par la page de détail.
function toFormationDetails(f) {
  if (!f) return null;
  const ps = f.parcoursup ?? {};
  const pct = (v) => (v === null || v === undefined ? null : `${Math.round(v)} %`);
  const facts = [
    ps.selectivite && `Admission : ${ps.selectivite}`,
    ps.capacite !== null && ps.capacite !== undefined && `${ps.capacite} places proposées (session ${ps.session})`,
    ps.voeux !== null && ps.voeux !== undefined && `${ps.voeux} vœux reçus`,
    pct(ps.taux_acces) && `Taux d'accès : ${pct(ps.taux_acces)}`,
  ].filter(Boolean);
  return {
    ...f,
    id: f.id_formation,
    title: f.libelle_formation,
    provider: f.etablissements?.[0]?.nom,
    provider_name: f.etablissements?.[0]?.nom,
    location_city: f.ville,
    region: ps.region,
    level: f.niveau,
    type: ps.filiere,
    provider_url: f.lien,
    objectives: facts.length > 0 ? facts : null,
    tags: [ps.filiere, ps.detail, ps.statut].filter(Boolean),
    diplomas_obtained: [f.libelle_formation],
  };
}

// Met une formation du catalogue ONISEP au même format : seulement des faits, rien d'inventé.
function toOnisepDetails(f) {
  return {
    ...f,
    objectives: (f.description ?? '').split(' ; ').filter(Boolean)
      .map((fact) => fact.charAt(0).toUpperCase() + fact.slice(1)),
  };
}

// Mots d'intitulé qui ne disent rien du métier : « bac » ramènerait « tabac ».
const GENERIC_WORDS = new Set(['bac', 'pro', 'techno', 'general', 'cap', 'bts', 'but', 'licence', 'diplome', 'etat',
  'mention', 'certificat', 'specialisation', 'brevet', 'professionnel', 'formation', 'metiers', 'agricole', 'services', 'sciences']);

const titleKeyword = (title) => title.split(/[\s\-'’(),/]+/).find((w) => {
  const n = w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  return n.length >= 4 && !GENERIC_WORDS.has(n);
});

export const formationService = {
  getFormationStats: async (formationId) => {
    try {
      if (!formationId) return null;

      const { data, error } = await supabase
        .from('formation_stats')
        .select('*')
        .eq('formation_id', String(formationId))
        .maybeSingle();

      if (error) {
        console.error('Erreur lors de la récupération des stats:', error);
        return null;
      }

      return data || null;
    } catch (error) {
      console.error('Erreur inattendue:', error);
      return null;
    }
  },

  getFormationWithDetails: async (id) => {
    try {
      if (!id) return null;

      if (String(id).startsWith('psup_')) return toFormationDetails(await getFormationById(String(id)));

      // Try enriched formations first
      let { data, error } = await supabase
        .from('formations_enriched')
        .select('*')
        .eq('id', String(id))
        .maybeSingle();

      if (!data) {
        // Fallback to regular formations
        const { data: basicData, error: basicError } = await supabase
          .from('formations')
          .select('*')
          .eq('id', String(id))
          .maybeSingle();
        
        if (basicError) throw basicError;
        if (basicData) data = { ...basicData, isBasic: true };
      }

      if (error && !data) throw error;
      return data?.source === 'onisep' ? toOnisepDetails(data) : data;
    } catch (error) {
      console.error('Erreur getFormationWithDetails:', error);
      throw error;
    }
  },

  getLinkedCareers: async (formation) => {
    try {
      if (!formation) return [];

      let careers = [];

      // If we have a direct ROME code
      if (formation.rome_code) {
        const { data } = await supabase
          .from('rome_metiers')
          .select('*')
          .eq('code', formation.rome_code);
        if (data) careers = [...careers, ...data];
      }

      // If we have an array of accessible professions (enriched data)
      if (formation.accessible_professions && formation.accessible_professions.length > 0) {
        const { data } = await supabase
          .from('rome_metiers')
          .select('*')
          .in('libelle', formation.accessible_professions)
          .limit(5);
        if (data) {
          // Merge avoiding duplicates
          const existingCodes = new Set(careers.map(c => c.code));
          const newCareers = data.filter(c => !existingCodes.has(c.code));
          careers = [...careers, ...newCareers];
        }
      }

      // If still empty, attempt full-text search on description if possible, or fallback to dummy
      const keyword = titleKeyword(formation.title ?? '');
      if (careers.length === 0 && keyword) {
        const { data } = await supabase
          .from('rome_metiers')
          .select('*')
          .ilike('libelle', `%${keyword}%`)
          .limit(3);
        if (data) careers = [...data];
      }

      return careers;
    } catch (error) {
      console.error('Erreur getLinkedCareers:', error);
      return [];
    }
  },

  getCareerJobOffers: async (careerCodes) => {
    try {
      if (!careerCodes || careerCodes.length === 0) return [];

      const allOffers = [];

      // Limit to max 2 codes to avoid rate limiting
      const codesToProcess = careerCodes.slice(0, 2);

      for (const code of codesToProcess) {
        const { data, error } = await queueRequest(async () => {
          return await supabase.functions.invoke('get-rome-job-offers', {
            body: { code, limit: 5 }
          });
        });

        if (error) {
          console.error(`Error fetching job offers for code ${code}:`, error);
          continue;
        }

        if (data?.data && Array.isArray(data.data)) {
          const formattedOffers = data.data.map(job => ({
            id: job.id,
            title: job.intitule,
            company: job.entreprise?.nom || 'Entreprise confidentielle',
            location: job.lieuTravail?.libelle || 'Non spécifié',
            contract_type: job.typeContratLibelle,
            url: job.origineOffre?.urlOrigine,
            salary_range: job.salaire?.libelle || "Non précisé"
          }));
          allOffers.push(...formattedOffers);
        } else {
          console.warn(`Unexpected data format for code ${code}:`, data);
        }
      }

      return allOffers;
    } catch (error) {
      console.error('Erreur getCareerJobOffers:', error);
      return [];
    }
  },

  getCareerStatistics: async (careers) => {
    try {
      if (!careers || careers.length === 0) return null;

      // Extract numeric values from strings like "2500€" or "Entre 2000 et 3000"
      const extractSalary = (str) => {
        if (!str) return 0;
        const matches = str.match(/\d+/g);
        if (matches && matches.length > 0) {
          // Join the first match (in case it's formatted like 2 500) or take as is
          const val = parseInt(matches.join(''), 10);
          return val > 100 ? val : val * 1000; // rough heuristic
        }
        return 0;
      };

      let totalMin = 0;
      let totalMax = 0;
      let validSalaries = 0;

      const chartData = careers.map(c => {
        const salaryNum = extractSalary(c.salaire);
        if (salaryNum > 0) {
          totalMin += (salaryNum * 0.8);
          totalMax += (salaryNum * 1.2);
          validSalaries++;
        }
        return {
          name: c.libelle.substring(0, 20) + (c.libelle.length > 20 ? '...' : ''),
          salaireMoyen: salaryNum
        };
      }).filter((c) => c.salaireMoyen > 0);

      // Sans salaire connu, on n'affiche rien plutôt qu'une valeur inventée.
      if (validSalaries === 0) return null;
      const avgMin = Math.round(totalMin / validSalaries);
      const avgMax = Math.round(totalMax / validSalaries);

      // Determine global prospects based on keywords in debouches
      let goodProspects = 0;
      careers.forEach(c => {
        const lower = (c.debouches || '').toLowerCase();
        if (lower.includes('favorable') || lower.includes('bon') || lower.includes('forte')) goodProspects++;
      });
      
      const prospects = goodProspects > (careers.length / 2) ? 'Excellentes' : 'Moyennes';

      return {
        average_salary_min: avgMin,
        average_salary_max: avgMax,
        prospects,
        chartData
      };

    } catch (error) {
      console.error('Erreur getCareerStatistics:', error);
      return null;
    }
  }
};