import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

// Titres (et descriptions) par défaut par route, repris dans les balises de partage. Les pages qui montent leur propre <PageHelmet> (plus profond
// dans l'arbre) prennent le dessus : ceci évite seulement le titre générique « CléAvenir ».
const TITLES = [
  ['/test', 'Test d’orientation gratuit'],
  ['/adaptive-test', 'Test d’orientation adaptatif'],
  ['/test-results', 'Résultats de ton test d’orientation'],
  ['/test-gate', 'Résultats de ton test'],
  ['/test-formations', 'Formations pour ton profil'],
  ['/test-plan', 'Ton plan d’action'],
  ['/metiers', 'Explorer les métiers'],
  ['/formations', 'Trouver une formation'],
  ['/lycees', 'Lycées et établissements'],
  ['/offres-emploi', 'Offres d\'emploi, Stages et Alternances en France', 'Parcourez des milliers d\'offres d\'emploi, de stages et d\'alternances en France. Trouvez votre prochain poste grâce à notre moteur de recherche intelligent.'],
  ['/login', 'Connexion'],
  ['/signup', 'Créer un compte'],
  ['/auth', 'Connexion'],
  ['/forgot-password', 'Mot de passe oublié'],
  ['/reset-password', 'Réinitialiser le mot de passe'],
  ['/update-password', 'Nouveau mot de passe'],
  ['/dashboard', 'Mon tableau de bord'],
  ['/profile/edit', 'Mon profil'],
  ['/recommendations', 'Mes recommandations'],
  ['/personalized-plan', 'Mon plan personnalisé'],
  ['/account', 'Mon compte'],
  ['/settings', 'Paramètres'],
  ['/cleo', 'Cléo, ton conseiller IA'],
  ['/about', 'À propos'],
  ['/contact', 'Contact'],
  ['/actualites', 'Actualités'],
  ['/faq', 'Questions fréquentes'],
  ['/how-it-works', 'Comment ça marche'],
  ['/plans', 'Offres et tarifs'],
  ['/careers', 'Toutes les Carrières & Secteurs', 'Explorez toutes les carrières disponibles par secteur d\'activité. Trouvez votre voie professionnelle grâce à notre catalogue complet de métiers.'],
  ['/roadmap', 'Feuille de route'],
  ['/bienvenue', 'Bienvenue'],
];

const RouteTitles = () => {
  const { pathname } = useLocation();
  const match = TITLES.find(([p]) => pathname === p || pathname.startsWith(p + '/'));
  if (!match) return null;
  const title = `${match[1]} | CléAvenir`;
  const description = match[2];
  return (
    <Helmet>
      <title>{title}</title>
      <meta property="og:title" content={title} />
      <meta name="twitter:title" content={title} />
      {description && <meta name="description" content={description} />}
      {description && <meta property="og:description" content={description} />}
      {description && <meta name="twitter:description" content={description} />}
    </Helmet>
  );
};

export default RouteTitles;
