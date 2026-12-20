import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

// Titres par défaut par route. Les pages qui montent leur propre <PageHelmet> (plus profond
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
  ['/offres-emploi', 'Offres d’emploi'],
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
  ['/careers', 'Recrutement'],
  ['/roadmap', 'Feuille de route'],
  ['/bienvenue', 'Bienvenue'],
];

const RouteTitles = () => {
  const { pathname } = useLocation();
  const match = TITLES.find(([p]) => pathname === p || pathname.startsWith(p + '/'));
  if (!match) return null;
  return (
    <Helmet>
      <title>{`${match[1]} | CléAvenir`}</title>
    </Helmet>
  );
};

export default RouteTitles;
