import { supabase } from '../lib/customSupabaseClient';
import { getCachedMetier, setCachedMetier } from './metierCacheService';
import { queueRequest } from './requestQueueService';
import { mockMetiers } from '@/data/mockMetiers';
import { romeApiService } from './romeApiService';

const TABLE_NAME = 'rome_metiers';

// Quand l'API France Travail ne répond pas, on ne reçoit que la fiche de base (sans compétences) :
// elle s'affiche, mais ne doit pas rester 24 h en cache à la place de la fiche complète.
const isFullMetier = (metier) =>
  [metier?.competencesMobilisees, metier?.competencesMobiliseesPrincipales]
    .some((list) => Array.isArray(list) && list.length > 0);

const cacheIfFull = (code, metier) => {
  if (isFullMetier(metier)) setCachedMetier(code, metier);
};

// Lexique RIASEC (français) utilisé pour affiner le profil de chaque métier à partir de son texte.
// Le catalogue ne fournit qu'un RIASEC majeur/mineur : sans cela des centaines de métiers ont
// exactement le même vecteur et donc le même score.
const RIASEC_LEXICON = {
  R: ['machine', 'outil', 'chantier', 'réparer', 'maintenance', 'installation', 'conduite', 'véhicule', 'atelier', 'fabrication', 'construction', 'mécanique', 'terrain', 'agricole', 'élevage', 'manuel', 'équipement', 'électrique', 'bâtiment', 'production'],
  I: ['analyse', 'recherche', 'étude', 'scientifique', 'laboratoire', 'diagnostic', 'données', 'expérience', 'ingénieur', 'développement', 'modélis', 'informatique', 'technique', 'conception', 'calcul', 'expertise', 'biolog', 'chimi', 'physique', 'logiciel'],
  A: ['création', 'créatif', 'artistique', 'design', 'dessin', 'image', 'musique', 'spectacle', 'mode', 'graphi', 'photograph', 'décor', 'écriture', 'rédaction', 'esthétique', 'art ', 'culture', 'scénograph', 'illustrat', 'cinéma'],
  S: ['accompagn', 'soin', 'patient', 'enfant', 'éducati', 'enseign', 'formation', 'aide', 'social', 'écoute', 'santé', 'public', 'famille', 'animation', 'conseil', 'handicap', 'personnes', 'insertion', 'relation', 'pédagog'],
  E: ['vente', 'commercial', 'négoci', 'manage', 'direction', 'gestion', 'client', 'développement commercial', 'stratég', 'responsable', 'entreprise', 'marketing', 'encadre', 'dirige', 'budget', 'objectifs', 'pilot', 'projet', 'coordination', 'organisation'],
  C: ['administratif', 'comptab', 'secrétariat', 'saisie', 'classement', 'contrôle', 'facturation', 'paie', 'archiv', 'rigueur', 'procédure', 'documents', 'courrier', 'bureautique', 'assurance', 'banque', 'réglementation', 'conformité', 'tableaux', 'archivage'],
};

const textRiasecVector = (text) => {
  const t = (text || '').toLowerCase();
  const counts = {};
  let total = 0;
  for (const [dim, words] of Object.entries(RIASEC_LEXICON)) {
    let c = 0;
    for (const w of words) if (t.includes(w)) c += 1;
    counts[dim] = c;
    total += c;
  }
  if (total < 2) return null; // pas assez de signal : on ne touche pas au vecteur
  const out = {};
  for (const dim of Object.keys(counts)) out[dim] = (counts[dim] / total) * 100;
  return out;
};

export const metierService = {
  /**
   * Generate fallback RIASEC weights if neither adjusted_weights nor riasec_vector is available.
   */
  generateRiasecWeights: (majeur, mineur) => {
    const weights = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    const sumMax = 100;

    if (majeur) {
      const majorChars = majeur.toUpperCase().split('');
      const majorWeight = 50 / majorChars.length;
      for (const char of majorChars) {
        if (weights.hasOwnProperty(char)) {
          weights[char] = Math.round(majorWeight);
        }
      }
    }

    if (mineur) {
      const minorChars = mineur.toUpperCase().split('').filter(char => !majeur?.toUpperCase().includes(char));
      const minorWeight = 30 / Math.max(minorChars.length, 1);
      for (const char of minorChars) {
        if (weights.hasOwnProperty(char)) {
          weights[char] = Math.round(minorWeight);
        }
      }
    }

    // Fill remaining with neutral values
    const total = Object.values(weights).reduce((a, b) => a + b, 0);
    if (total < sumMax) {
      const remaining = (sumMax - total) / Object.values(weights).filter(v => v === 0).length;
      for (const key in weights) {
        if (weights[key] === 0) weights[key] = Math.round(remaining);
      }
    }

    return weights;
  },

  /**
   * Format a raw database metier to a matching-friendly format
   */
  formatMetierForMatching: (rawMetier) => {
    try {
      // Une répartition totalise environ 100. Quelques métiers saisis à la main ont à la place des notes
      // élevées partout, trop plates pour être comparées : leurs deux lettres dominantes suffisent.
      const isDistribution = (vector) => {
        const total = Object.values(vector || {}).reduce((sum, v) => sum + (Number(v) || 0), 0);
        return total > 0 && total <= 150;
      };
      const riasec = [rawMetier.riasec_profile, rawMetier.adjusted_weights, rawMetier.riasec_vector]
        .find(isDistribution)
        || metierService.generateRiasecWeights(
          rawMetier.riasecmajeur || rawMetier.riasecMajeur,
          rawMetier.riasecmineur || rawMetier.riasecMineur
        );

      // Normalize RIASEC weights to ensure consistent scale (0-100)
      const rawNormalized = {
        R: Number(riasec.R || riasec.r || 0),
        I: Number(riasec.I || riasec.i || 0),
        A: Number(riasec.A || riasec.a || 0),
        S: Number(riasec.S || riasec.s || 0),
        E: Number(riasec.E || riasec.e || 0),
        C: Number(riasec.C || riasec.c || 0),
      };

      // Normalize to 0-100 scale if needed
      const total = Object.values(rawNormalized).reduce((a, b) => a + b, 0);
      let normalizedRiasec = rawNormalized;
      if (total > 0 && total !== 100) {
        normalizedRiasec = {};
        for (const [key, val] of Object.entries(rawNormalized)) {
          normalizedRiasec[key] = Math.round((val / total) * 100);
        }
      }

      // Affinage par le texte (libellé + description) : 80 % codage ROME, 20 % lexique
      const textVec = textRiasecVector(`${rawMetier.libelle || ''} ${rawMetier.libelle || ''} ${rawMetier.description || rawMetier.definition || ''}`);
      if (textVec) {
        const blended = {};
        for (const d of Object.keys(normalizedRiasec)) {
          blended[d] = (Number(normalizedRiasec[d]) || 0) * 0.8 + (textVec[d] || 0) * 0.2;
        }
        normalizedRiasec = blended;
      }

      const majeur = rawMetier.riasecmajeur || rawMetier.riasecMajeur;
      const mineur = rawMetier.riasecmineur || rawMetier.riasecMineur;
      const hybridProfile = [];
      if (majeur) hybridProfile.push(majeur.charAt(0).toUpperCase());
      if (mineur && mineur.charAt(0).toUpperCase() !== majeur?.charAt(0).toUpperCase()) {
        hybridProfile.push(mineur.charAt(0).toUpperCase());
      }

      const debouchesLower = (rawMetier.debouches || '').toLowerCase();
      let demandLevel = 'moyenne';
      let growthTrend = 'stable';
      let marketDataKnown = false; // vrai seulement si « débouchés » donne un signal réel

      // Improved demand level detection
      if (
        debouchesLower.includes('très favorable') ||
        debouchesLower.includes('forte demande') ||
        debouchesLower.includes('très élevée') ||
        debouchesLower.includes('explor') ||
        debouchesLower.includes('excellentes perspectives')
      ) {
        marketDataKnown = true;
        demandLevel = 'très_élevée';
        growthTrend = 'croissant';
      } else if (
        debouchesLower.includes('favorable') ||
        debouchesLower.includes('bon potentiel') ||
        debouchesLower.includes('élevée') ||
        debouchesLower.includes('bonne demande')
      ) {
        marketDataKnown = true;
        demandLevel = 'élevée';
        growthTrend = 'croissant';
      } else if (
        debouchesLower.includes('difficile') ||
        debouchesLower.includes('faible') ||
        debouchesLower.includes('très faible') ||
        debouchesLower.includes('decline') ||
        debouchesLower.includes('restreint')
      ) {
        marketDataKnown = true;
        demandLevel = 'faible';
        growthTrend = 'décroissant';
      } else if (debouchesLower.includes('modéré')) {
        demandLevel = 'moyenne';
        growthTrend = 'stable';
      }

      return {
        ...rawMetier,
        code: rawMetier.code,
        name: rawMetier.libelle,
        description: rawMetier.description || rawMetier.definition,
        riasec: normalizedRiasec,
        hybridProfile,
        salaryRange: rawMetier.salaire || "Non renseigné",
        demandLevel,
        growthTrend,
        marketDataKnown,
        sector: "Général",
        educationLevel: rawMetier.niveau_etudes || "Non renseigné",
        emoji: '💼',
        rawMetier: rawMetier
      };
    } catch (err) {
      console.error(`Error formatting metier ${rawMetier.code}:`, err);
      return null;
    }
  },

  getAllMetiersForMatching: async () => {
    try {
      // STRATEGY: Try multiple sources with intelligent fallback
      // 1. Supabase (if database is populated)
      // 2. ROME API (official French job database)
      // 3. ROME Fallback data (hardcoded essential jobs)
      // 4. Mock data (for development)

      console.log('🔍 Fetching métiers: trying Supabase first...');

      // PostgREST plafonne chaque réponse (1000 lignes) : on pagine pour charger tout le catalogue
      const PAGE_SIZE = 1000;
      const MAX_PAGES = 10;
      let data = [];
      let error = null;
      for (let page = 0; page < MAX_PAGES; page++) {
        const { data: rows, error: pageError } = await supabase
          .from(TABLE_NAME)
          .select('code, libelle, description, definition, riasecMajeur:riasecmajeur, riasecMineur:riasecmineur, riasec_profile, adjusted_weights, riasec_vector, salaire, debouches, niveau_etudes')
          .order('code', { ascending: true })
          .range(page * PAGE_SIZE, (page + 1) * PAGE_SIZE - 1);
        if (pageError) { error = pageError; break; }
        data = data.concat(rows || []);
        if (!rows || rows.length < PAGE_SIZE) break;
      }
      // Une erreur sur une page suivante ne doit pas jeter les pages déjà chargées
      if (error && data.length > 0) error = null;

      if (!error && data && data.length > 0) {
        console.log(`✅ Supabase: Found ${data.length} métiers`);
        const formatted = data
          .map(metierService.formatMetierForMatching)
          .filter(m => m !== null);
        return formatted;
      }

      // Supabase failed or empty, try ROME API
      console.warn('⚠️ Supabase empty or error, trying ROME API...');

      const romeMetiers = await romeApiService.fetchAllMetiers();
      if (romeMetiers && romeMetiers.length > 0) {
        console.log(`✅ ROME API: Found ${romeMetiers.length} métiers`);
        const formatted = romeMetiers
          .map(metierService.formatMetierForMatching)
          .filter(m => m !== null);
        return formatted;
      }

      // ROME API failed, use hardcoded ROME fallback
      console.warn('⚠️ ROME API failed, using ROME fallback data...');
      const fallbackMetiers = romeApiService.getFallbackMetiers();
      if (fallbackMetiers && fallbackMetiers.length > 0) {
        console.log(`✅ ROME Fallback: Using ${fallbackMetiers.length} essential métiers`);
        const formatted = fallbackMetiers
          .map(metierService.formatMetierForMatching)
          .filter(m => m !== null);
        return formatted;
      }

      // Last resort: use mock data
      console.warn('⚠️ All sources failed, using mock métiers for testing');
      const formatted = mockMetiers
        .map(metierService.formatMetierForMatching)
        .filter(m => m !== null);

      if (formatted.length === 0) {
        throw new Error('No métiers available from any source');
      }

      return formatted;

    } catch (err) {
      console.error('❌ Error in getAllMetiersForMatching:', err);

      // Final fallback: mock data
      try {
        console.warn('Using mock data as last resort...');
        const formatted = mockMetiers
          .map(metierService.formatMetierForMatching)
          .filter(m => m !== null);

        if (formatted.length > 0) {
          return formatted;
        }
      } catch (mockErr) {
        console.error('Even mock data failed:', mockErr);
      }

      // If everything fails, throw meaningful error
      throw new Error('Impossible de charger les données de métiers. Veuillez vérifier votre connexion.');
    }
  },

  getAllMetiers: async () => {
    try {
      const { data, error } = await supabase.from(TABLE_NAME).select('*');
      if (error) throw error;
      return data;
    } catch (err) {
      console.error("Error in getAllMetiers:", err);
      throw err;
    }
  },

  getMetierByCode: async (code) => {
    try {
      const { data, error } = await supabase
        .from(TABLE_NAME)
        .select('*')
        .eq('code', code)
        .single();
      
      if (error) throw error;
      return data;
    } catch (err) {
      console.error(`Error fetching metier by code ${code}:`, err);
      throw err;
    }
  },

  getMetierByRomeCode: async (code) => {
    if (!code) return {};
    
    const cachedData = getCachedMetier(code);
    if (isFullMetier(cachedData)) {
      return cachedData;
    }

    try {
      const { data, error } = await queueRequest(async () => {
        return await supabase.functions.invoke('get-rome-metier-detail', {
          body: { code }
        });
      });
      
      if (error) {
        if (error.status === 429 || (error.message && error.message.includes('429'))) {
           throw new Error("Trop de requêtes. Veuillez réessayer dans quelques secondes.");
        }
        throw error;
      }
      
      if (!data || Object.keys(data).length === 0) {
        const dbData = await metierService.getMetierByCode(code);
        cacheIfFull(code, dbData);
        return dbData;
      }
      
      cacheIfFull(code, data);
      return data;
    } catch (error) {
      console.error('Error fetching metier from Edge Function, falling back to DB:', error);
      
      if (error.message && error.message.includes("Trop de requêtes")) {
         throw error; 
      }
      
      try {
        const dbData = await metierService.getMetierByCode(code);
        cacheIfFull(code, dbData);
        return dbData;
      } catch (dbError) {
         console.error('Fallback DB fetch failed as well:', dbError);
         return { code };
      }
    }
  },

  searchMetiers: async (query) => {
    try {
      const { data, error } = await supabase
        .from(TABLE_NAME)
        .select('*')
        .or(`libelle.ilike.%${query}%,code.ilike.%${query}%`);

      if (error) throw error;
      return data;
    } catch (err) {
      console.error(`Error searching metiers with query ${query}:`, err);
      throw err;
    }
  },

  createMetier: async (metierData) => {
    try {
      const { data, error } = await supabase
        .from(TABLE_NAME)
        .insert([metierData])
        .select();
      if (error) throw error;
      return data[0];
    } catch (err) {
      console.error('Error creating metier:', err);
      throw err;
    }
  },

  updateMetier: async (id, metierData) => {
    try {
      const { data, error } = await supabase
        .from(TABLE_NAME)
        .update(metierData)
        .eq('id', id)
        .select();
      if (error) throw error;
      return data[0];
    } catch (err) {
      console.error(`Error updating metier ${id}:`, err);
      throw err;
    }
  },

  deactivateMetier: async (id) => {
    try {
      const { error } = await supabase
        .from(TABLE_NAME)
        .update({ is_active: false })
        .eq('id', id);
      if (error) throw error;
      return true;
    } catch (err) {
      console.error(`Error deactivating metier ${id}:`, err);
      throw err;
    }
  },
};