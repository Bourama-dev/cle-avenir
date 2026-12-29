import React from 'react';
import { Euro } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getMarcheTravail } from '@/services/statsMetierService';
import { useStatsMetier } from '@/hooks/useStatsMetier';

const euros = (n) => `${Math.round(n).toLocaleString('fr-FR')} €`;

const SalairesMetierCard = ({ romeCode }) => {
  const stats = useStatsMetier(getMarcheTravail, romeCode);
  const salaires = (stats?.salaires ?? []).filter((s) => s.moins35 && s.plus35);

  if (!salaires.length) return null;

  // Certains métiers couvrent beaucoup de familles (14 pour un chef d'équipe bâtiment) : une fourchette suffit.
  const enFourchette = salaires.length > 4;
  const medianes = salaires.map((s) => s.ensemble ?? s.moins35);

  return (
    <Card className="border-slate-200 shadow-sm rounded-2xl">
      <CardHeader className="bg-slate-50/50 border-b border-slate-100">
        <CardTitle className="flex items-center gap-2">
          <Euro className="w-5 h-5 text-indigo-600" /> Salaires constatés
        </CardTitle>
        <p className="text-sm text-slate-600">Combien gagne-t-on par mois, avant impôt et cotisations (brut) ?</p>
      </CardHeader>
      <CardContent className="pt-6 space-y-5">
        {enFourchette && (
          <div className="pb-5 border-b border-slate-100">
            <p className="text-2xl font-bold text-slate-900">
              De {euros(Math.min(...medianes))} à {euros(Math.max(...medianes))}
            </p>
            <p className="text-slate-700 mt-2">Ce métier regroupe {salaires.length} familles de postes : le salaire dépend beaucoup de la spécialité et des responsabilités.</p>
          </div>
        )}
        {!enFourchette && salaires.map((s) => (
          <div key={s.famille} className="pb-5 border-b border-slate-100">
            <p className="font-semibold text-slate-900 mb-3">{s.famille}</p>
            <dl className="grid grid-cols-2 gap-4 max-w-md">
              <div>
                <dt className="text-sm text-slate-600">Moins de 35 ans</dt>
                <dd className="text-2xl font-bold text-slate-900">{euros(s.moins35)}</dd>
              </div>
              <div>
                <dt className="text-sm text-slate-600">35 ans et plus</dt>
                <dd className="text-2xl font-bold text-slate-900">{euros(s.plus35)}</dd>
              </div>
            </dl>
          </div>
        ))}
        <p className="text-sm text-slate-700">
          Ce sont des salaires médians à temps plein, calculés par famille de métiers : la moitié des salariés gagne plus, l'autre moitié gagne moins. En début de carrière, on est souvent en dessous.
        </p>
        <p className="text-xs text-slate-500">
          Source : Insee, via France Travail, France entière{salaires[0].annee ? ` (${salaires[0].annee})` : ''}.
        </p>
      </CardContent>
    </Card>
  );
};

export default SalairesMetierCard;
