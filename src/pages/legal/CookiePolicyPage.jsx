import React, { useState } from 'react';
import LegalLayout from '@/components/legal/LegalLayout';
import { Button } from '@/components/ui/button';
import { Settings } from 'lucide-react';
import CookiePreferences from '@/components/legal/CookiePreferences';
import { useLegalDocument } from '@/hooks/useLegalDocument';
import DynamicLegalContent from '@/components/legal/DynamicLegalContent';

const CookiePolicyPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { content: dbContent, loading: dbLoading } = useLegalDocument('cookies');

  return (
    <DynamicLegalContent dbContent={dbContent} loading={dbLoading}>
    <LegalLayout
      title="Politique des cookies"
      subtitle="Ce que CléAvenir enregistre sur votre appareil, les outils de mesure utilisés, et comment choisir."
      lastUpdated="30 décembre 2026"
    >
      <div className="legal-section">
        <h2>1. De quoi parle-t-on ?</h2>
        <p>
          Un cookie est un petit fichier déposé sur votre appareil par un site web. D'autres techniques jouent un rôle proche : le stockage du navigateur, ou une image invisible qui signale une visite. Cette page les couvre toutes, sous le nom de « cookies ».
        </p>
      </div>

      <div className="legal-section">
        <h2>2. Ce qui est nécessaire au site</h2>
        <p>Ces informations restent dans le stockage de votre navigateur. Elles servent à faire fonctionner ce que vous demandez, sans accord préalable :</p>
        <ul>
          <li><strong>Connexion :</strong> vous garde connecté à votre compte, jusqu'à ce que vous vous déconnectiez.</li>
          <li><strong>Test d'orientation :</strong> garde vos réponses et vos résultats sur l'appareil.</li>
          <li><strong>Inscription en cours :</strong> garde votre saisie, sans le mot de passe, jusqu'à la fermeture de l'onglet.</li>
          <li><strong>Affichage :</strong> retient vos réglages (thème clair ou sombre, filtres) et des contenus déjà chargés.</li>
          <li><strong>Choix des cookies :</strong> retient votre réponse au bandeau pendant 6 mois.</li>
        </ul>
      </div>

      <div className="legal-section">
        <h2>3. Les outils de mesure, seulement avec votre accord</h2>
        <p>Ils ne se chargent que si vous acceptez la catégorie « Analytique & Performance » :</p>
        <ul>
          <li><strong>La mesure interne de CléAvenir :</strong> enregistre dans notre propre base les pages visitées, leur temps de chargement et le type de votre navigateur. Si vous êtes connecté, les pages visitées sont liées à votre compte.</li>
          <li><strong>Metricool :</strong> compte les visites. Il reçoit l'adresse de la page, celle du site d'où vous venez et la taille de votre écran.</li>
          <li><strong>Vercel Web Analytics et Speed Insights :</strong> mesurent les pages vues et la vitesse du site. Vercel héberge aussi CléAvenir.</li>
          <li><strong>Google Tag Manager :</strong> outil de Google qui sert à charger d'autres outils de mesure. À la date de cette page, il n'en charge aucun.</li>
        </ul>
        <p>
          Comme tout service en ligne, ces outils reçoivent votre adresse IP et le type de votre navigateur quand ils se chargent. Lors de notre dernière vérification, aucun d'eux ne déposait de cookie sur votre appareil.
        </p>
        <p>
          Le bandeau propose aussi les catégories « Publicité & Marketing » et « Réseaux Sociaux ». Aucun outil ne les utilise aujourd'hui.
        </p>
      </div>

      <div className="legal-section">
        <h2>4. Les vidéos YouTube</h2>
        <p>
          L'accueil propose des vidéos YouTube. Tant que vous n'en lancez pas, la page affiche seulement une image hébergée par CléAvenir, sans contacter YouTube. Si vous lancez une vidéo, le lecteur « à confidentialité renforcée » (youtube-nocookie.com) se charge : Google reçoit votre adresse IP et peut enregistrer des informations sur votre appareil, selon{' '}
          <a href="https://policies.google.com/privacy?hl=fr" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">les règles de confidentialité de Google</a>.
        </p>
      </div>

      <div className="legal-section">
        <h2>5. Durée et preuve de votre choix</h2>
        <p>
          Votre choix, accord ou refus, est valable <strong>6 mois</strong>. Le bandeau vous est ensuite présenté à nouveau. Si vous êtes connecté, nous enregistrons aussi votre choix et sa date avec votre compte, pour pouvoir le prouver. Sans compte, il reste seulement sur votre appareil.
        </p>
      </div>

      <div className="legal-section bg-slate-50 p-6 rounded-xl border border-slate-200">
        <h2 className="!mt-0">6. Changer d'avis</h2>
        <p>
          Vous pouvez modifier votre choix à tout moment. Si vous retirez votre accord, la page se recharge et les outils de mesure s'arrêtent.
        </p>
        <div className="mt-4">
          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
          >
            <Settings className="w-4 h-4" />
            Gérer mes préférences cookies
          </Button>
        </div>
      </div>

      <div className="legal-section">
        <h2>7. Réglages de votre navigateur</h2>
        <p>
          Vous pouvez aussi bloquer ou effacer les cookies et les données de site dans les réglages de confidentialité de votre navigateur. Si vous effacez tout, vous serez déconnecté et votre choix vous sera redemandé.
        </p>
      </div>

      <div className="legal-section">
        <h2>8. Une question ?</h2>
        <p>
          Écrivez-nous à <a href="mailto:contact@cleavenir.com" className="text-blue-600 hover:underline">contact@cleavenir.com</a>. Vous pouvez aussi vous adresser à la <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">CNIL</a>.
        </p>
      </div>

      {isModalOpen && <CookiePreferences onClose={() => setIsModalOpen(false)} />}
    </LegalLayout>
    </DynamicLegalContent>
  );
};

export default CookiePolicyPage;
