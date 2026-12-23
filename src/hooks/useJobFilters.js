import { useState, useCallback, useEffect, useRef } from 'react';
import { invokeEdge } from '@/lib/edgeFunctions';
import { calculateDistance } from '@/services/LocationFilterService';

const STORAGE_KEY = 'job_filters_v4';
const PAGE_LIMIT = 20;
// "Sans limite" : rayon maximal accepté par France Travail
const MAX_DISTANCE_KM = 200;

const DEFAULT_FILTERS = {
  search: '',
  location: null, // { name, zipcode, inseeCode, departement, lat, lon }
  radius: null, // km (0 = ville exacte) ou null pour "sans limite"
  contractTypes: [],
  experiences: [],
  teletravauxOnly: false,
  page: 1,
  limit: PAGE_LIMIT,
};

// Lu dès le premier rendu : évite une première recherche sans filtre, aussitôt remplacée.
function loadSavedFilters() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!saved || typeof saved !== 'object') return DEFAULT_FILTERS;
    const lat = Number(saved.location?.lat);
    const lon = Number(saved.location?.lon);
    const validLocation = Boolean(saved.location?.inseeCode) && Number.isFinite(lat) && Number.isFinite(lon);
    return {
      ...DEFAULT_FILTERS,
      search: typeof saved.search === 'string' ? saved.search : '',
      location: validLocation ? { ...saved.location, lat, lon } : null,
      radius: validLocation && Number.isFinite(saved.radius) ? saved.radius : null,
      contractTypes: Array.isArray(saved.contractTypes) ? saved.contractTypes : [],
      experiences: Array.isArray(saved.experiences) ? saved.experiences : [],
      teletravauxOnly: saved.teletravauxOnly === true,
    };
  } catch {
    return DEFAULT_FILTERS;
  }
}

const useJobFilters = () => {
  const [filters, setFilters] = useState(loadSavedFilters);
  const requestRef = useRef(0);

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true); // une recherche part dès l'ouverture
  const [error, setError] = useState(null);
  const [totalCount, setTotalCount] = useState(0); 
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
    } catch {
      // stockage indisponible (navigation privée) : les filtres restent valables pour la visite
    }
  }, [filters]);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const handleFilterChange = useCallback((newFilters) => {
      setFilters(prev => ({
          ...prev,
          ...newFilters,
          page: 1 // Reset to page 1 on filter change
      }));
  }, []);

  const updateFilter = useCallback((key, value) => {
    handleFilterChange({ [key]: value });
  }, [handleFilterChange]);

  const setPage = useCallback((newPage) => {
    setFilters(prev => ({
        ...prev,
        page: newPage
    }));
  }, []);

  const setSearchQuery = useCallback((query) => {
      handleFilterChange({ search: query });
  }, [handleFilterChange]);

  const fetchJobs = useCallback(async () => {
    // Seule la dernière recherche lancée a le droit d'afficher son résultat.
    const requestId = ++requestRef.current;
    const isStale = () => requestId !== requestRef.current;

    setLoading(true);
    setError(null);

    const showNothing = (message) => {
      setJobs([]);
      setTotalCount(0);
      setTotalPages(0);
      setError(message);
    };

    try {
      const { location } = filters;
      const hasLocation = Boolean(location?.inseeCode || location?.zipcode || location?.name);

      const data = await invokeEdge('get-jobs', {
        search: filters.search?.trim() || undefined,
        inseeCode: location?.inseeCode || undefined,
        commune: location?.inseeCode ? undefined : (location?.zipcode || location?.name || undefined),
        // 0 est une valeur valide ("Localisation exacte")
        distance: hasLocation ? (filters.radius ?? MAX_DISTANCE_KM) : undefined,
        contracts: filters.contractTypes.length > 0 ? filters.contractTypes : undefined,
        experiences: filters.experiences.length > 0 ? filters.experiences : undefined,
        teletravauxOnly: filters.teletravauxOnly,
        page: filters.page,
        limit: filters.limit,
        sort: 1,
      });
      if (isStale()) return;

      if (data.warning) {
        console.warn('[get-jobs]', data.warning);
        if (['credentials_missing', 'auth_failed', 'api_error_401', 'api_error_403'].includes(data.warning)) {
          showNothing(data.warning);
        } else if (data.warning === 'location_not_found') {
          showNothing("Cette ville n'a pas été reconnue. Choisissez-la dans la liste proposée.");
        } else {
          showNothing('France Travail ne répond pas pour le moment. Veuillez réessayer.');
        }
        return;
      }

      const userLat = location ? Number(location.lat) : NaN;
      const userLon = location ? Number(location.lon) : NaN;
      const canMeasure = Number.isFinite(userLat) && Number.isFinite(userLon);

      setJobs((data.data?.resultats ?? []).map((job) => {
        const latitude = job.lieuTravail?.latitude ? Number(job.lieuTravail.latitude) : null;
        const longitude = job.lieuTravail?.longitude ? Number(job.lieuTravail.longitude) : null;
        return {
          id: job.id,
          title: job.intitule,
          company: job.entreprise?.nom || 'Entreprise confidentielle',
          company_logo: job.entreprise?.logo,
          location: job.lieuTravail?.libelle,
          latitude,
          longitude,
          contract_type: job.typeContratLibelle,
          salary_range: job.salaire?.libelle,
          experience_level: job.experienceLibelle,
          description: job.description,
          published_at: job.dateCreation,
          url: job.origineOffre?.urlOrigine,
          is_remote: job.teletravail || false,
          sector: job.romeCode,
          skills: job.competences?.map((c) => c.libelle) || [],
          contract_duration: job.dureeTravailLibelleConverti || job.dureeTravailLibelle,
          distanceToUser: canMeasure && latitude && longitude
            ? calculateDistance(userLat, userLon, latitude, longitude)
            : null,
        };
      }));

      // Le rayon est appliqué par France Travail : le total est donc déjà le bon.
      const total = data.meta?.total ?? 0;
      setTotalCount(total);
      setTotalPages(data.meta?.totalPages ?? Math.ceil(total / filters.limit));
    } catch (err) {
      if (!isStale()) showNothing(err.message);
    } finally {
      if (!isStale()) setLoading(false);
    }
  }, [filters]);

  return {
    filters,
    searchQuery: filters.search,
    setSearchQuery,
    updateFilter,
    handleFilterChange,
    resetFilters,
    jobs,
    loading,
    error,
    fetchJobs,
    totalCount,
    totalPages,
    setPage,
  };
};

export default useJobFilters;
