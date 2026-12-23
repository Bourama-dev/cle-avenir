import {
  addMonths, addWeeks, differenceInCalendarWeeks, format, startOfMonth, startOfWeek, subDays,
} from 'date-fns';
import { fr } from 'date-fns/locale';
import { EDUCATION_LEVELS, normalizeEducationLevel } from '@/data/profileOptions';

export const RIASEC_LABELS = {
  R: 'Réaliste',
  I: 'Investigateur',
  A: 'Artistique',
  S: 'Social',
  E: 'Entreprenant',
  C: 'Conventionnel',
};

export const RIASEC_HINTS = {
  R: 'concret, technique, manuel',
  I: 'curieux, scientifique',
  A: 'créatif, expressif',
  S: 'aide, écoute, transmission',
  E: 'initiative, persuasion',
  C: 'organisation, rigueur',
};

// Grands domaines du répertoire ROME (première lettre du code métier).
export const ROME_DOMAINS = {
  A: 'Agriculture, nature et animaux',
  B: "Arts et artisanat d'art",
  C: 'Banque, assurance, immobilier',
  D: 'Commerce et vente',
  E: 'Communication et médias',
  F: 'Construction et BTP',
  G: 'Hôtellerie, tourisme, loisirs',
  H: 'Industrie',
  I: 'Installation et maintenance',
  J: 'Santé',
  K: 'Services aux personnes et à la collectivité',
  L: 'Spectacle',
  M: "Gestion, informatique, support à l'entreprise",
  N: 'Transport et logistique',
};

export const UNKNOWN_LEVEL = 'Non renseigné';

// En dessous de cet écart (en points sur 100) entre les deux premiers profils,
// le test ne fait pas ressortir de dominante nette.
export const CLOSE_PROFILE_GAP = 5;

const MAX_WEEKS = 30;

export const studentLevel = (student) => (
  student.education_level?.trim() ? normalizeEducationLevel(student.education_level.trim()) : UNKNOWN_LEVEL
);

/** 'untested' | 'close' | 'clear' | 'unknown' (test passé, profil non calculé) */
export const studentSituation = (student) => {
  if (!student.tests) return 'untested';
  if (!student.riasec_top || student.riasec_gap == null) return 'unknown';
  return Number(student.riasec_gap) <= CLOSE_PROFILE_GAP ? 'close' : 'clear';
};

const levelRank = (level) => {
  if (level === UNKNOWN_LEVEL) return EDUCATION_LEVELS.length + 1;
  const index = EDUCATION_LEVELS.indexOf(level);
  return index === -1 ? EDUCATION_LEVELS.length : index;
};

export const listLevels = (students) => (
  [...new Set(students.map(studentLevel))].sort((a, b) => levelRank(a) - levelRank(b) || a.localeCompare(b, 'fr'))
);

const countBy = (items) => items.reduce((counts, item) => {
  if (item) counts[item] = (counts[item] || 0) + 1;
  return counts;
}, {});

const ranked = (counts, labels) => Object.entries(counts)
  .map(([key, count]) => ({ key, label: labels ? labels[key] || key : key, count }))
  .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'fr'));

/** Nombre cumulé d'inscrits et d'élèves testés, par semaine (par mois au-delà de 30 semaines). */
export function buildProgress(students, now = new Date()) {
  const signups = students.map((s) => new Date(s.created_at));
  const firstTests = students
    .map((s) => s.first_test_at || s.last_test_at)
    .filter(Boolean)
    .map((value) => new Date(value));
  if (!signups.length) return [];

  const first = new Date(Math.min(...signups, ...firstTests));
  const monthly = differenceInCalendarWeeks(now, first, { weekStartsOn: 1 }) > MAX_WEEKS;
  const step = monthly ? addMonths : addWeeks;
  const start = monthly ? startOfMonth(first) : startOfWeek(first, { weekStartsOn: 1 });

  const points = [];
  for (let i = 0; i === 0 || step(start, i - 1) <= now; i += 1) {
    const limit = step(start, i);
    const lastDay = limit > now ? now : subDays(limit, 1);
    points.push({
      label: format(lastDay, monthly ? 'MMM yy' : 'd MMM', { locale: fr }),
      fullLabel: `Au ${format(lastDay, 'd MMMM yyyy', { locale: fr })}`,
      students: signups.filter((date) => date < limit).length,
      tested: firstTests.filter((date) => date < limit).length,
    });
  }
  return points;
}

export function buildAnalytics(students, now = new Date()) {
  const levels = listLevels(students);
  const tested = students.filter((s) => s.tests > 0);
  const profiled = tested.filter((s) => s.riasec_top);
  const riasecCounts = countBy(profiled.map((s) => s.riasec_top));

  return {
    total: students.length,
    tested: tested.length,
    situations: countBy(students.map(studentSituation)),
    progress: buildProgress(students, now),
    participation: levels.map((level) => {
      const group = students.filter((s) => studentLevel(s) === level);
      return { level, total: group.length, tested: group.filter((s) => s.tests > 0).length };
    }),
    profiled: profiled.length,
    riasec: Object.keys(RIASEC_LABELS).map((key) => ({
      key, label: RIASEC_LABELS[key], hint: RIASEC_HINTS[key], count: riasecCounts[key] || 0,
    })),
    riasecByLevel: levels.map((level) => {
      const group = profiled.filter((s) => studentLevel(s) === level);
      return { level, total: group.length, counts: countBy(group.map((s) => s.riasec_top)) };
    }).filter((row) => row.total > 0),
    withDomains: students.filter((s) => s.career_domains?.length).length,
    domains: ranked(countBy(students.flatMap((s) => [...new Set(s.career_domains || [])])), ROME_DOMAINS),
    withCareer: students.filter((s) => s.top_career).length,
    careers: ranked(countBy(students.map((s) => s.top_career))).slice(0, 8),
  };
}
