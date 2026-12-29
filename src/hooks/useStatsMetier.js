import { useEffect, useState } from 'react';

/** Charge une statistique de métier (voir statsMetierService). Renvoie null tant qu'il n'y a rien à montrer. */
export const useStatsMetier = (charger, romeCode) => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let actif = true;
    setStats(null);
    if (romeCode) charger(romeCode).then((v) => { if (actif) setStats(v); });
    return () => { actif = false; };
  }, [charger, romeCode]);

  return stats;
};
