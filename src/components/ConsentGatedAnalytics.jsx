import React, { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { consentManager } from '@/services/consentManager';

/**
 * Vercel Analytics / Speed Insights ne sont montés qu'après consentement
 * aux cookies de mesure d'audience (RGPD).
 */
const ConsentGatedAnalytics = () => {
  const [allowed, setAllowed] = useState(() => consentManager.hasAnalyticsConsent());

  useEffect(() => {
    const onConsent = (e) => setAllowed(!!e.detail?.analytics);
    window.addEventListener('cleavenir:consent', onConsent);
    return () => window.removeEventListener('cleavenir:consent', onConsent);
  }, []);

  if (!allowed) return null;
  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
};

export default ConsentGatedAnalytics;
