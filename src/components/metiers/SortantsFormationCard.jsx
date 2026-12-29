import React from 'react';
import { TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getAccesEmploi, getMarcheTravail } from '@/services/statsMetierService';
import { useStatsMetier } from '@/hooks/useStatsMetier';

const SortantsFormationCard = ({ romeCode }) => {
  const acces = useStatsMetier(getAccesEmploi, romeCode);
  const marche = useStatsMetier(getMarcheTravail, romeCode);

  if (!acces?.taux) return null;
  const taux = Math.round(acces.taux);

  return (
    <Card className="border-slate-200 shadow-sm rounded-2xl">
      <CardHeader className="bg-slate-50/50 border-b border-slate-100">
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-violet-600" /> Insertion professionnelle
        </CardTitle>
        <p className="text-sm text-slate-600">Trouve-t-on vite du travail dans ce métier ?</p>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
          <p className="text-4xl font-bold text-slate-900 whitespace-nowrap">{taux} sur 100</p>
          <p className="text-slate-700">
            Sur 100 personnes inscrites à France Travail qui cherchent ce métier, {taux} retrouvent un emploi de plus d'un mois en moins de 6 mois.
          </p>
        </div>
        <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden" aria-hidden="true">
          <div className="h-full bg-violet-600 rounded-full" style={{ width: `${taux}%` }} />
        </div>
        {marche?.formationSpecifique >= 4 && (
          <p className="text-slate-700">
            Ce métier demande le plus souvent une formation précise : choisissez-la avec soin parmi celles proposées ci-dessous.
          </p>
        )}
        <p className="text-xs text-slate-500">
          Ce chiffre compte tous les demandeurs d'emploi, pas seulement les jeunes diplômés. Source : France Travail, France entière
          {acces.periode ? ` (${acces.periode})` : ''}.
        </p>
      </CardContent>
    </Card>
  );
};

export default SortantsFormationCard;
