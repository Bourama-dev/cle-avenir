import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { ALL_COOKIES, NO_COOKIES, cookieService } from '@/services/cookieService';
import CookiePreferences from '@/components/legal/CookiePreferences';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

const CookieConsentBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isCustomizing, setIsCustomizing] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (cookieService.hasChosen()) return undefined;
    // Small delay to ensure it doesn't pop in abruptly
    const timer = setTimeout(() => setIsVisible(true), 1000);
    // Choix fait ici ou depuis la page des cookies
    const hide = () => { clearTimeout(timer); setIsVisible(false); };
    window.addEventListener('cleavenir:consent', hide);
    return () => { clearTimeout(timer); window.removeEventListener('cleavenir:consent', hide); };
  }, []);

  const choose = (preferences) => cookieService.saveCookiePreferences(user?.id, preferences);

  if (!isVisible) return null;

  if (isCustomizing) return <CookiePreferences onClose={() => setIsCustomizing(false)} />;

  return (
    <div role="region" aria-label="Choix des cookies" className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 flex justify-center pointer-events-none">
      <Card className="w-full max-w-4xl bg-white shadow-2xl border-slate-200 pointer-events-auto overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300">
        <div className="p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-indigo-600" />
              <h2 className="text-lg font-bold text-slate-900">Nous respectons votre vie privée</h2>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              Nous utilisons des cookies pour améliorer votre expérience, analyser notre trafic et vous proposer du contenu personnalisé. 
              Vous pouvez accepter tous les cookies, les refuser ou personnaliser vos préférences. Pour en savoir plus, consultez notre{' '}
              <Link to="/legal/cookies" className="text-indigo-600 hover:underline font-medium">politique en matière de cookies</Link>.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row w-full md:w-auto gap-3 shrink-0">
            <Button onClick={() => choose(NO_COOKIES)} className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-medium">
              Tout refuser
            </Button>
            <Button variant="secondary" onClick={() => setIsCustomizing(true)} className="w-full sm:w-auto font-medium bg-slate-100 hover:bg-slate-200">
              Personnaliser
            </Button>
            <Button onClick={() => choose(ALL_COOKIES)} className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-medium">
              Tout accepter
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CookieConsentBanner;
