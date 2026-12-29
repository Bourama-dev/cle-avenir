import React from 'react';
import { Link } from 'react-router-dom';
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from 'recharts';
import { Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useProfilMetier, useProfilUtilisateur } from '@/hooks/useProfilRiasec';

const DIMENSIONS = [
  { lettre: 'R', nom: 'Réaliste', sens: 'concret, technique, manuel' },
  { lettre: 'I', nom: 'Investigateur', sens: 'curieux, scientifique' },
  { lettre: 'A', nom: 'Artistique', sens: 'créatif, expressif' },
  { lettre: 'S', nom: 'Social', sens: 'aide, écoute, transmission' },
  { lettre: 'E', nom: 'Entreprenant', sens: 'initiative, persuasion' },
  { lettre: 'C', nom: 'Conventionnel', sens: 'organisation, rigueur' },
];
const nom = (lettre) => DIMENSIONS.find((d) => d.lettre === lettre).nom;

const COULEUR_METIER = '#4f46e5';
const COULEUR_ELEVE = '#ea580c';

// Le profil d'un métier est une répartition, celui du test une note par dimension : leurs valeurs ne se
// comparent pas directement. On ramène chacun à son point le plus fort et on compare les formes.
const forme = (profil) => {
  const max = Math.max(...Object.values(profil));
  return Object.fromEntries(Object.entries(profil).map(([l, v]) => [l, Math.round((v / max) * 100)]));
};

const classement = (profil) => Object.keys(profil).sort((a, b) => profil[b] - profil[a]);

const phraseBilan = (metier, eleve) => {
  const valeurs = Object.values(eleve);
  const [fort] = classement(metier);
  if (Math.max(...valeurs) - Math.min(...valeurs) <= 5) {
    return `Votre test ne fait pas ressortir de profil dominant. Ce métier, lui, est surtout ${nom(fort)}.`;
  }
  const [premier, second] = classement(eleve);
  if (premier === fort) return `Bon point : ${nom(fort)} est le trait dominant de ce métier, et aussi le vôtre.`;
  if (second === fort) return `Ce métier est surtout ${nom(fort)}, votre deuxième trait le plus marqué.`;
  return `Ce métier est surtout ${nom(fort)}, alors que votre test fait ressortir ${nom(premier)}. Ce n'est pas un obstacle : un stage peut vous aider à vous décider.`;
};

const Puce = ({ couleur, children }) => (
  <span className="flex items-center gap-1.5">
    <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: couleur }} />
    {children}
  </span>
);

const ProfilRiasecCard = ({ romeCode }) => {
  const metier = useProfilMetier(romeCode);
  const { profil: eleve, surAppareil, chargement, erreur } = useProfilUtilisateur();

  if (!metier) return null;

  const formeMetier = forme(metier);
  const formeEleve = eleve && forme(eleve);
  const donnees = DIMENSIONS.map(({ lettre }) => ({
    lettre, metier: formeMetier[lettre], eleve: formeEleve?.[lettre],
  }));

  return (
    <Card className="border-slate-200 shadow-sm rounded-2xl">
      <CardHeader className="bg-slate-50/50 border-b border-slate-100">
        <CardTitle className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-indigo-600" /> Profil RIASEC
        </CardTitle>
        <p className="text-sm text-slate-600">Ce métier vous ressemble-t-il ?</p>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        <div aria-hidden="true">
          <ResponsiveContainer width="100%" height={230}>
            <RadarChart data={donnees} outerRadius="74%">
              <PolarGrid stroke="#cbd5e1" />
              <PolarAngleAxis dataKey="lettre" tickSize={14} tick={{ fontSize: 15, fontWeight: 700, fill: '#334155' }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              <Radar dataKey="metier" stroke={COULEUR_METIER} strokeWidth={2} fill={COULEUR_METIER} fillOpacity={0.2} isAnimationActive={false} />
              {eleve && (
                <Radar dataKey="eleve" stroke={COULEUR_ELEVE} strokeWidth={2} fill={COULEUR_ELEVE} fillOpacity={0.15} isAnimationActive={false} />
              )}
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-slate-700">
          <Puce couleur={COULEUR_METIER}>Le métier</Puce>
          {eleve && <Puce couleur={COULEUR_ELEVE}>{surAppareil ? 'Dernier test sur cet appareil' : 'Votre test'}</Puce>}
        </div>

        {eleve && <p className="text-slate-800 font-medium">{phraseBilan(metier, eleve)}</p>}

        <div>
          {eleve && <p className="text-xs text-slate-500 text-right mb-1">Score au test, sur 100</p>}
          <ul className="space-y-1.5">
            {DIMENSIONS.map(({ lettre, nom: n, sens }) => (
              <li key={lettre} className="flex items-baseline gap-2 text-sm">
                <span className="w-4 font-bold text-slate-900">{lettre}</span>
                <span className="flex-1 text-slate-600">
                  <span className="font-medium text-slate-900">{n}</span> : {sens}
                </span>
                {eleve && <span className="font-semibold text-slate-900 tabular-nums">{Math.round(eleve[lettre])}</span>}
              </li>
            ))}
          </ul>
        </div>

        {eleve && (
          <p className="text-xs text-slate-500">
            Dans le graphique, chaque profil est ramené à son point le plus fort : comparez les formes, pas les tailles.
          </p>
        )}
        {!eleve && !chargement && !erreur && (
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <p className="text-slate-700">Passez le test d'orientation pour voir votre profil à côté de celui du métier.</p>
            <Button asChild className="w-full"><Link to="/test">Faire le test</Link></Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProfilRiasecCard;
