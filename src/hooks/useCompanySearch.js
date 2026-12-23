import { useState, useCallback, useEffect, useRef } from 'react';
import { invokeEdge } from '@/lib/edgeFunctions';

const PAGE_SIZE = 20;

const useCompanySearch = ({ location, romeCodes, contract, distance, keywords }) => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);   // null | 'credentials_missing' | 'auth_failed' | 'not_subscribed' | string
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  // Seule la dernière recherche lancée a le droit d'afficher son résultat
  const requestRef = useRef(0);

  const fetchCompanies = useCallback(async (pageNum = 1) => {
    const requestId = ++requestRef.current;
    const isStale = () => requestId !== requestRef.current;

    // Require valid coordinates
    const lat = location?.lat ? Number(location.lat) : null;
    const lon = location?.lon ? Number(location.lon) : null;
    if (!lat || !lon || isNaN(lat) || isNaN(lon)) {
      setCompanies([]);
      setTotal(0);
      setTotalPages(0);
      setError(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const payload = {
        latitude: lat,
        longitude: lon,
        distance: distance ?? 30,
        page: pageNum,
        page_size: PAGE_SIZE,
      };
      if (romeCodes) payload.rome_codes = romeCodes;
      if (keywords && keywords.trim().length > 1) payload.job = keywords.trim();
      if (contract && contract !== 'all') payload.contract = contract;

      const data = await invokeEdge('get-companies', payload);
      if (isStale()) return;

      if (data.warning) {
        setError(data.warning);
        setCompanies([]);
        setTotal(0);
        setTotalPages(0);
        return;
      }

      setCompanies(data.companies ?? []);
      setTotal(data.total ?? 0);
      setTotalPages(Math.ceil((data.total ?? 0) / PAGE_SIZE));
      setPage(pageNum);

    } catch (err) {
      if (isStale()) return;
      console.error('[useCompanySearch]', err);
      setError('Impossible de charger les entreprises. Veuillez réessayer.');
      setCompanies([]);
    } finally {
      if (!isStale()) setLoading(false);
    }
  }, [location?.lat, location?.lon, romeCodes, contract, distance, keywords]);

  // Auto-fetch when params change, reset to page 1
  useEffect(() => {
    setPage(1);
    fetchCompanies(1);
  }, [fetchCompanies]);

  const goToPage = useCallback((p) => {
    fetchCompanies(p);
  }, [fetchCompanies]);

  return { companies, loading, error, total, page, totalPages, goToPage, refetch: () => fetchCompanies(page) };
};

export default useCompanySearch;
