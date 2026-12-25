import React, { useMemo, useState } from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  CLOSE_PROFILE_GAP, RIASEC_LABELS, buildAnalytics, listLevels, studentLevel,
} from '@/lib/establishmentAnalytics';

const BLUE = '#2563eb';
const GREY = '#64748b';
const ALL_LEVELS = '';
const MAX_DOMAINS = 8;
const FEW_TESTS = 10;
const MIN_SHADED = 5;

const plural = (count, word) => `${count} ${word}${count > 1 ? 's' : ''}`;
const percent = (count, total) => (total ? Math.round((count / total) * 100) : 0);

const ChartCard = ({ title, description, className, children }) => (
  <Card className={className}>
    <CardHeader>
      <CardTitle className="text-lg">{title}</CardTitle>
      {description && <CardDescription>{description}</CardDescription>}
    </CardHeader>
    <CardContent>{children}</CardContent>
  </Card>
);

const EmptyNote = ({ children }) => <p className="text-sm text-slate-500">{children}</p>;
const NO_TEST = "Disponible dès que vos élèves auront passé le test d'orientation.";

const LegendItem = ({ color, children }) => (
  <span className="flex items-baseline gap-1.5">
    <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ backgroundColor: color }} />
    {children}
  </span>
);

/** Barres horizontales : la longueur est la part de `total`, la valeur est toujours écrite. */
const BarList = ({ items, total }) => (
  <ul className="space-y-3">
    {items.map((item) => (
      <li key={item.key}>
        <div className="flex justify-between gap-3 text-sm mb-1">
          <span className="text-slate-700">
            {item.label}
            {item.hint && <span className="text-slate-500"> · {item.hint}</span>}
          </span>
          <span className="text-slate-600 whitespace-nowrap tabular-nums">
            {plural(item.count, 'élève')} · {percent(item.count, total)} %
          </span>
        </div>
        <div className="h-2.5 rounded-r bg-slate-100">
          <div
            className="h-full rounded-r"
            style={{ width: `${total ? (item.count / total) * 100 : 0}%`, backgroundColor: BLUE }}
          />
        </div>
      </li>
    ))}
  </ul>
);

const ProgressTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-md">
      <p className="font-medium text-slate-900">{point.fullLabel}</p>
      <LegendItem color={GREY}>{plural(point.students, 'inscrit')}</LegendItem>
      <LegendItem color={BLUE}>{plural(point.tested, 'élève')} avec test</LegendItem>
    </div>
  );
};

const ProgressChart = ({ points }) => {
  const last = points[points.length - 1];
  return (
    <>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600 mb-3">
        <LegendItem color={GREY}>Inscrits : {last.students}</LegendItem>
        <LegendItem color={BLUE}>Ont passé le test : {last.tested}</LegendItem>
      </div>
      <div
        className="h-64"
        role="img"
        aria-label={`Évolution : ${last.students} élèves inscrits et ${last.tested} ayant passé le test à ce jour.`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={points} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="label" tick={{ fontSize: 12, fill: GREY }} tickLine={false} axisLine={{ stroke: '#cbd5e1' }} minTickGap={24} />
            <YAxis allowDecimals={false} width={32} tick={{ fontSize: 12, fill: GREY }} tickLine={false} axisLine={false} />
            <Tooltip content={<ProgressTooltip />} cursor={{ stroke: '#94a3b8' }} />
            <Line type="linear" dataKey="students" stroke={GREY} strokeWidth={2} dot={false} activeDot={{ r: 5, stroke: '#fff', strokeWidth: 2 }} isAnimationActive={false} />
            <Line type="linear" dataKey="tested" stroke={BLUE} strokeWidth={2} dot={false} activeDot={{ r: 5, stroke: '#fff', strokeWidth: 2 }} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

const SITUATIONS = [
  { key: 'clear', label: 'Profil net', text: 'Une dominante ressort du test.', color: BLUE },
  { key: 'close', label: 'Profil à préciser', text: `Deux profils à ${CLOSE_PROFILE_GAP} points d'écart ou moins : à explorer en entretien.`, color: '#d97706' },
  { key: 'unknown', label: 'Test sans profil', text: "Le test n'a pas produit de profil complet : à repasser.", color: '#94a3b8' },
  { key: 'untested', label: 'Sans test', text: "Inscrits, mais n'ont pas encore passé le test : à relancer.", color: '#cbd5e1' },
];

const SituationCard = ({ situations, total, onShowStudents }) => {
  const rows = SITUATIONS.filter(({ key }) => situations[key]);
  return (
    <>
      <div className="flex h-4 gap-0.5 mb-4" aria-hidden="true">
        {rows.map(({ key, color }, index) => (
          <div
            key={key}
            className={`${index === 0 ? 'rounded-l' : ''} ${index === rows.length - 1 ? 'rounded-r' : ''}`}
            style={{ flexGrow: situations[key], flexBasis: 0, backgroundColor: color }}
          />
        ))}
      </div>
      <ul className="divide-y">
        {rows.map(({ key, label, text, color }) => (
          <li key={key} className="py-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900">
                <LegendItem color={color}>{label} : {plural(situations[key], 'élève')} ({percent(situations[key], total)} %)</LegendItem>
              </p>
              <p className="text-sm text-slate-500 mt-0.5">{text}</p>
            </div>
            <Button variant="outline" size="sm" className="shrink-0" onClick={() => onShowStudents(key)} aria-label={`Voir les élèves : ${label}`}>
              Voir la liste
            </Button>
          </li>
        ))}
      </ul>
    </>
  );
};

const ParticipationChart = ({ rows }) => (
  <>
    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600 mb-4">
      <LegendItem color={BLUE}>Test passé</LegendItem>
      <LegendItem color="#cbd5e1">Pas encore</LegendItem>
    </div>
    <ul className="space-y-3">
      {rows.map(({ level, total, tested }) => (
        <li key={level}>
          <div className="flex justify-between gap-3 text-sm mb-1">
            <span className="text-slate-700">{level}</span>
            <span className="text-slate-600 whitespace-nowrap tabular-nums">{tested} sur {total} · {percent(tested, total)} %</span>
          </div>
          <div className="flex h-2.5 gap-0.5">
            {tested > 0 && <div className={tested === total ? 'rounded-r' : ''} style={{ flexGrow: tested, flexBasis: 0, backgroundColor: BLUE }} />}
            {tested < total && <div className="rounded-r" style={{ flexGrow: total - tested, flexBasis: 0, backgroundColor: '#cbd5e1' }} />}
          </div>
        </li>
      ))}
    </ul>
  </>
);

// Une seule teinte, du clair au foncé, selon la part du profil dans le niveau.
const heatStyle = (share) => {
  if (!share) return { backgroundColor: '#f8fafc', color: '#64748b' };
  if (share < 0.15) return { backgroundColor: '#dbeafe', color: '#0f172a' };
  if (share < 0.3) return { backgroundColor: '#93c5fd', color: '#0f172a' };
  if (share < 0.5) return { backgroundColor: '#2563eb', color: '#ffffff' };
  return { backgroundColor: '#1e3a8a', color: '#ffffff' };
};

const ProfileHeatmap = ({ rows }) => (
  <div className="overflow-x-auto">
    <table className="w-full min-w-[42rem] table-fixed text-sm border-separate border-spacing-0.5">
      <thead>
        <tr className="text-slate-500">
          <th scope="col" className="w-40 py-1 pr-3 text-left font-medium">Niveau</th>
          {Object.entries(RIASEC_LABELS).map(([key, label]) => (
            <th key={key} scope="col" className="py-1 px-1 font-medium">{label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(({ level, total, counts }) => (
          <tr key={level}>
            <th scope="row" className="py-1 pr-3 text-left font-normal text-slate-700 whitespace-nowrap">
              {level} <span className="text-slate-500">({total})</span>
            </th>
            {Object.entries(RIASEC_LABELS).map(([key, label]) => {
              const count = counts[key] || 0;
              return (
                <td
                  key={key}
                  className="h-9 rounded text-center tabular-nums"
                  style={heatStyle(total < MIN_SHADED ? 0 : count / total)}
                  title={`${level}, ${label} : ${plural(count, 'élève')} sur ${total} (${percent(count, total)} %)`}
                >
                  {count}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const OrientationAnalytics = ({ students, onShowStudents }) => {
  const [selectedLevel, setSelectedLevel] = useState(ALL_LEVELS);
  const levels = useMemo(() => listLevels(students), [students]);
  // Le niveau choisi peut disparaître après une actualisation des données.
  const level = levels.includes(selectedLevel) ? selectedLevel : ALL_LEVELS;
  const data = useMemo(
    () => buildAnalytics(level ? students.filter((s) => studentLevel(s) === level) : students),
    [students, level],
  );

  if (!students.length) {
    return (
      <Card>
        <CardContent className="py-10 text-center text-sm text-slate-500">
          Les graphiques apparaîtront dès que vos premiers élèves seront rattachés. Partagez votre code établissement pour commencer.
        </CardContent>
      </Card>
    );
  }

  const domains = data.domains.slice(0, MAX_DOMAINS);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-sm text-slate-500">
          Des repères pour préparer vos entretiens et vos actions d'orientation, à croiser avec votre connaissance des élèves.
        </p>
        {levels.length > 1 && (
          <label className="flex items-center gap-2 text-sm text-slate-600 shrink-0">
            Niveau
            <select
              value={level}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={ALL_LEVELS}>Tous les niveaux</option>
              {levels.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
        )}
      </div>

      {data.tested > 0 && data.tested < FEW_TESTS && (
        <p className="text-sm text-slate-600 rounded-lg border border-slate-200 bg-white px-4 py-3">
          {plural(data.tested, 'élève')} {data.tested > 1 ? 'ont' : 'a'} passé le test : trop peu pour dégager une tendance, lisez ces pourcentages avec prudence.
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Où en sont vos élèves" description="Qui relancer, et qui recevoir en priorité.">
          <SituationCard
            situations={data.situations}
            total={data.total}
            onShowStudents={(situation) => onShowStudents({ situation, level })}
          />
        </ChartCard>

        <ChartCard title="Progression" description="Nombre total d'élèves inscrits et d'élèves ayant passé le test.">
          <ProgressChart points={data.progress} />
        </ChartCard>

        <ChartCard title="Participation par niveau" description="Part des élèves inscrits ayant passé le test.">
          <ParticipationChart rows={data.participation} />
        </ChartCard>

        <ChartCard title="Profils dominants" description="Premier profil RIASEC de chaque élève, à son dernier test.">
          {data.profiled
            ? <BarList items={data.riasec} total={data.profiled} />
            : <EmptyNote>{NO_TEST}</EmptyNote>}
        </ChartCard>

        <ChartCard
          title="Domaines professionnels"
          description="Élèves ayant au moins un métier recommandé dans le domaine. Un élève peut compter dans plusieurs domaines, le total dépasse donc 100 %."
        >
          {domains.length
            ? <BarList items={domains} total={data.withDomains} />
            : <EmptyNote>{NO_TEST}</EmptyNote>}
        </ChartCard>

        <ChartCard title="Métiers les plus recommandés" description="Métier classé premier pour chaque élève.">
          {data.careers.length
            ? <BarList items={data.careers} total={data.withCareer} />
            : <EmptyNote>{NO_TEST}</EmptyNote>}
        </ChartCard>

        {data.riasecByLevel.length > 1 && (
          <ChartCard
            className="lg:col-span-2"
            title="Profils par niveau"
            description="Nombre d'élèves par profil dominant. Plus la case est foncée, plus le profil pèse dans le niveau (couleur à partir de 5 élèves testés)."
          >
            <ProfileHeatmap rows={data.riasecByLevel} />
          </ChartCard>
        )}
      </div>
    </div>
  );
};

export default OrientationAnalytics;
