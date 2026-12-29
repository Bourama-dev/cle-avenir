/* global describe, it, expect */
/* eslint-env jest */
import { ACTIVITY_METIERS } from '../data/activityMetiers.js';
import { optimizedQuestions } from '../data/optimizedQuestions.js';
import { getActivityAffinity, recommendMetiers } from '../services/testRecommendationService.js';
import { answersMatchProfile, applyTiebreak, computeProfile } from '../utils/riasecTestScoring.js';

const answer = (likes) => Object.fromEntries(
  optimizedQuestions.map(({ id, category }) => [id, { category, value: likes[id] ?? 0 }])
);
const social = { R: 0, I: 0, A: 0, S: 100, E: 0, C: 0 };
const metier = (code) => ({ code, name: code, riasec: social, hybridProfile: ['S'], marketDataKnown: false });
const codes = (list) => list.map((m) => m.metierCode);

describe('métiers proposés après le test', () => {
  it('relie chaque question du test à des métiers', () => {
    expect(Object.keys(ACTIVITY_METIERS).sort()).toEqual(optimizedQuestions.map((q) => q.id).sort());
  });

  it('départage deux élèves de même profil selon les activités aimées', () => {
    const enfants = answer({ s12: 100 });
    const soin = answer({ s14: 100 });
    expect(computeProfile(enfants)).toEqual(computeProfile(soin));
    const catalogue = [metier('K1303'), metier('J1506')];
    const profile = computeProfile(enfants);
    expect(codes(recommendMetiers(profile, catalogue, { answers: enfants }))[0]).toBe('K1303');
    expect(codes(recommendMetiers(profile, catalogue, { answers: soin }))[0]).toBe('J1506');
  });

  it("n'explique un métier que par une activité vraiment aimée", () => {
    expect(getActivityAffinity('K1303', answer({ s12: 66 })).activity.id).toBe('s12');
    expect(getActivityAffinity('K1303', answer({ s12: 33 })).activity).toBeNull();
    expect(getActivityAffinity('Z9999', answer({ s12: 100 }))).toEqual({ score: 50, activity: null });
  });

  it('limite à deux métiers par famille et range par score', () => {
    const list = recommendMetiers(social, ['K1301', 'K1302', 'K1303', 'J1501'].map(metier));
    expect(codes(list).filter((c) => c.startsWith('K13'))).toHaveLength(2);
    expect(codes(list)).toContain('J1501');
    const scores = list.map((m) => m.finalScore);
    expect(scores).toEqual([...scores].sort((a, b) => b - a));
  });

  it("ne recule pas un métier à études longues pour un élève, mais le fait pour un adulte", () => {
    const infirmier = { ...metier('J1506'), educationLevel: 'Bac+3' };
    const scoreFor = (current_status) => recommendMetiers(social, [infirmier], {
      userCriteria: { found: true, education_level: 'Bac', current_status },
    })[0].finalScore;
    expect(scoreFor('student')).toBe(100);
    expect(scoreFor('Salarié') < 100).toBe(true);
  });

  it("n'utilise que les réponses du test affiché", () => {
    const answers = answer({ s12: 100, a11: 100 });
    const profile = computeProfile(answers);
    expect(answersMatchProfile(answers, profile)).toBe(true);
    expect(answersMatchProfile({ ...answers, departage: { category: 'A' } }, applyTiebreak(profile, 'A'))).toBe(true);
    expect(answersMatchProfile(answers, social)).toBe(false);
    expect(answersMatchProfile({ r1: { value: 100 } }, profile)).toBe(false);
    expect(answersMatchProfile(null, profile)).toBe(false);
  });
});
