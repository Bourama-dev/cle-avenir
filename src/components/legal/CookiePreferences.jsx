import React, { useState } from 'react';
import { X } from 'lucide-react';
import './CookiePreferences.css';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { ALL_COOKIES, NO_COOKIES, cookieService } from '@/services/cookieService';
import { useToast } from '@/components/ui/use-toast';

/** À monter seulement quand la fenêtre est ouverte : elle part du choix en cours. */
const CookiePreferences = ({ onClose }) => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [preferences, setPreferences] = useState(() => cookieService.getCookiePreferences());

  const handleToggle = (key) => {
    if (key === 'essential') return;
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const save = async (choice) => {
    onClose();
    await cookieService.saveCookiePreferences(user?.id, choice);
    toast({
      title: "Préférences enregistrées",
      description: "Vos choix en matière de cookies ont été mis à jour.",
      className: "bg-green-50 border-green-200 text-green-800"
    });
  };

  return (
    <div className="cookie-modal-overlay">
      <div className="cookie-modal-content" role="dialog" aria-modal="true" aria-label="Vos préférences de cookies">
        <div className="cookie-modal-header">
          <h2>Vos préférences de cookies</h2>
          <button onClick={onClose} aria-label="Fermer" className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>
        
        <div className="cookie-modal-body">
          <p className="cookie-description">
            Nous utilisons des cookies pour optimiser votre expérience sur notre site. 
            Certains sont essentiels au fonctionnement, tandis que d'autres nous aident à comprendre comment vous utilisez le site.
          </p>

          <div className="cookie-categories">
            {/* Essential */}
            <div className="cookie-category-item">
              <div className="cookie-category-header">
                <label className="cookie-label">
                  <input 
                    type="checkbox" 
                    checked={preferences.essential} 
                    disabled 
                    className="cookie-checkbox"
                  />
                  Cookies Essentiels
                </label>
                <span className="cookie-required-badge">Obligatoire</span>
              </div>
              <p className="cookie-category-desc">
                Nécessaires au fonctionnement technique du site (session, sécurité, préférences). Ne peuvent pas être désactivés.
              </p>
            </div>

            {/* Analytics */}
            <div className="cookie-category-item">
              <div className="cookie-category-header">
                <label className="cookie-label">
                  <input 
                    type="checkbox" 
                    checked={preferences.analytics} 
                    onChange={() => handleToggle('analytics')}
                    className="cookie-checkbox"
                  />
                  Analytique & Performance
                </label>
              </div>
              <p className="cookie-category-desc">
                Nous permettent de mesurer l'audience et d'analyser l'utilisation du site pour améliorer nos services. Si vous êtes connecté, les pages visitées sont liées à votre compte.
              </p>
            </div>

            {/* Marketing */}
            <div className="cookie-category-item">
              <div className="cookie-category-header">
                <label className="cookie-label">
                  <input 
                    type="checkbox" 
                    checked={preferences.marketing} 
                    onChange={() => handleToggle('marketing')}
                    className="cookie-checkbox"
                  />
                  Publicité & Marketing
                </label>
              </div>
              <p className="cookie-category-desc">
                Utilisés pour afficher des publicités pertinentes et mesurer l'efficacité de nos campagnes.
              </p>
            </div>

            {/* Social */}
            <div className="cookie-category-item">
              <div className="cookie-category-header">
                <label className="cookie-label">
                  <input 
                    type="checkbox" 
                    checked={preferences.social} 
                    onChange={() => handleToggle('social')}
                    className="cookie-checkbox"
                  />
                  Réseaux Sociaux
                </label>
              </div>
              <p className="cookie-category-desc">
                Permettent le partage de contenu sur les réseaux sociaux et l'intégration de fonctionnalités sociales.
              </p>
            </div>
          </div>
        </div>

        <div className="cookie-modal-footer">
          <button onClick={() => save(NO_COOKIES)} className="cookie-btn cookie-btn-primary">
            Refuser tous
          </button>
          <button onClick={() => save(preferences)} className="cookie-btn cookie-btn-secondary">
            Enregistrer mes préférences
          </button>
          <button onClick={() => save(ALL_COOKIES)} className="cookie-btn cookie-btn-primary">
            Accepter tous
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookiePreferences;
