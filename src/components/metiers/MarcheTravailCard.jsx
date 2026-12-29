import React from 'react';
import { BarChart3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getMarcheTravail } from '@/services/statsMetierService';
import { useStatsMetier } from '@/hooks/useStatsMetier';

// Difficulté à recruter pour les entreprises, de 1 à 5. Vu de l'élève : plus c'est haut, plus il a de chances.
const NIVEAUX = {
  5: { titre: 'Très recherché', texte: "Les entreprises ont beaucoup de mal à trouver des candidats. Avec la bonne formation, vous aurez de vraies chances de trouver un emploi." },
  4: { titre: 'Recherché', texte: "Les entreprises ont souvent du mal à trouver des candidats. C'est un bon point pour votre future recherche d'emploi." },
  3: { titre: 'Équilibré', texte: "Le recrutement est dans la moyenne des métiers. Un stage ou une alternance peut faire la différence." },
  2: { titre: 'Assez disputé', texte: "Les entreprises trouvent plutôt facilement des candidats. Misez sur les stages, l'alternance et une spécialité." },
  1: { titre: 'Très disputé', texte: "Les entreprises trouvent facilement des candidats. Prévoyez aussi un métier proche comme plan B." },
};

const MarcheTravailCard = ({ romeCode }) => {
  const stats = useStatsMetier(getMarcheTravail, romeCode);
  const niveau = stats?.tension?.niveau;
  const lecture = NIVEAUX[niveau];
  const offres = stats?.offres?.nombre;

  if (!lecture && !offres) return null;

  const periodes = [
    lecture && stats.tension.periode && `recrutement ${stats.tension.periode}`,
    offres && stats.offres.periode && `offres au ${stats.offres.periode}`,
  ].filter(Boolean).join(', ');

  return (
    <Card className="border-slate-200 shadow-sm rounded-2xl">
      <CardHeader className="bg-slate-50/50 border-b border-slate-100">
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-teal-600" /> Marché du travail
        </CardTitle>
        <p className="text-sm text-slate-600">Est-ce que ce métier recrute en France ?</p>
      </CardHeader>
      <CardContent className="pt-6 space-y-6">
        {lecture && (
          <div>
            <p className="text-2xl font-bold text-slate-900">{lecture.titre}</p>
            <div className="mt-3 max-w-md">
              <div className="flex gap-1.5" role="img" aria-label={`Niveau ${niveau} sur 5`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <div key={n} className={`h-2.5 flex-1 rounded-full ${n <= niveau ? 'bg-teal-600' : 'bg-slate-200'}`} />
                ))}
              </div>
              <div className="flex justify-between text-xs text-slate-500 mt-1.5" aria-hidden="true">
                <span>Très disputé</span>
                <span>Très recherché</span>
              </div>
            </div>
            <p className="text-slate-700 mt-4">{lecture.texte}</p>
            {stats.conditionsTravail >= 4 && (
              <p className="text-slate-700 mt-2">
                À savoir : les conditions de travail sont plus exigeantes que dans la plupart des métiers. Un stage permet de voir si cela vous convient.
              </p>
            )}
          </div>
        )}

        {offres > 0 && (
          <p className={`text-slate-700 ${lecture ? 'pt-5 border-t border-slate-100' : ''}`}>
            <span className="text-2xl font-bold text-slate-900">{offres.toLocaleString('fr-FR')}</span>{' '}
            offres d'emploi diffusées sur francetravail.fr en un an
          </p>
        )}

        <p className="text-xs text-slate-500">
          Source : France Travail et Dares, France entière{periodes ? ` (${periodes})` : ''}.
        </p>
      </CardContent>
    </Card>
  );
};

export default MarcheTravailCard;
