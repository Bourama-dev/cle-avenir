import React from 'react';
import { TrendingUp } from 'lucide-react';

// Mention réservée aux entreprises issues d'une prédiction (La Bonne Boîte, ou les
// « recruiters » de La bonne alternance), jamais aux offres publiées.
// Elle annonce une probabilité : ne pas la reformuler en promesse d'embauche.
// L'horizon de 6 mois est celui annoncé par France Travail pour La Bonne Boîte.
const HiringPredictionBadge = ({ alternance = false }) => (
  <div className="flex items-start gap-2.5 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 mb-3">
    <TrendingUp className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
    <div className="min-w-0">
      <p className="text-sm font-bold text-emerald-900 leading-tight">
        {alternance ? 'Susceptible de recruter en alternance' : 'Susceptible de recruter dans les 6 mois'}
      </p>
      <p className="text-xs text-emerald-800 mt-0.5">
        Même sans annonce publiée, vous pouvez proposer votre candidature.
      </p>
    </div>
  </div>
);

export default HiringPredictionBadge;
