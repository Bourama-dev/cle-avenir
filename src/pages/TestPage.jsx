import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer, ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, LayoutDashboard } from 'lucide-react';
import { optimizedQuestions, RIASEC_META, TIEBREAK_ACTIVITIES } from '@/data/optimizedQuestions';
import {
  applyTiebreak, computeProfile, computeProfileCode, computeProfileMeta, getTiebreakCandidates,
} from '@/utils/riasecTestScoring';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import PageHelmet from '@/components/SEO/PageHelmet';
import { testPageSEO } from '@/components/SEO/seoPresets';

/* ─── Sub-component: results shown immediately after the last question ──── */

const ResultsPreview = ({ profile, profileCode, onViewResults }) => {
  const sortedEntries = Object.entries(profile).sort(([, a], [, b]) => b - a);
  const [topLetter] = profileCode;
  const topMeta = RIASEC_META[topLetter] || RIASEC_META.R;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-white p-8 md:p-12 rounded-2xl shadow-xl w-full max-w-2xl"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Test complété !</h2>
        <p className="text-slate-500">Voici un aperçu de ton profil RIASEC</p>
      </div>

      {/* Profile code badge */}
      <div className="flex justify-center mb-8">
        <div className="inline-flex flex-col items-center bg-indigo-600 text-white rounded-2xl px-8 py-5 shadow-lg">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-200 mb-1">
            Ton code RIASEC
          </span>
          <span className="text-5xl font-black tracking-widest">{profileCode}</span>
        </div>
      </div>

      {/* Dimension bars */}
      <div className="space-y-3 mb-8">
        {sortedEntries.map(([letter, score], idx) => {
          const meta = RIASEC_META[letter] || {};
          const isTop3 = idx < 3;
          return (
            <div key={letter}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-bold w-28 ${isTop3 ? meta.textColor : 'text-slate-400'}`}>
                    {meta.label}
                  </span>
                  {idx === 0 && (
                    <span className="text-xs bg-indigo-100 text-indigo-700 font-semibold px-2 py-0.5 rounded-full">
                      Dominant
                    </span>
                  )}
                </div>
                <span className={`text-sm font-bold tabular-nums ${isTop3 ? 'text-slate-800' : 'text-slate-400'}`}>
                  {score}%
                </span>
              </div>
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${isTop3 ? meta.color : 'bg-slate-300'}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${score}%` }}
                  transition={{ duration: 0.7, delay: idx * 0.08 }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Dominant type description */}
      <div className={`p-4 rounded-xl border ${topMeta.bgLight} ${topMeta.borderLight} mb-8`}>
        <p className={`text-sm font-semibold ${topMeta.textColor} mb-1`}>
          Profil dominant : {topMeta.label}
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">{topMeta.description}</p>
      </div>

      {/* CTA */}
      <Button
        size="lg"
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-base py-6 font-semibold"
        onClick={onViewResults}
      >
        Voir mes métiers
        <ArrowRight className="w-5 h-5 ml-2" />
      </Button>
    </motion.div>
  );
};

/* ─── Question finale quand les premières dimensions sont trop proches ──── */

const TiebreakQuestion = ({ candidates, onChoose, onBack }) => (
  <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col items-center justify-center p-4">
    <Card className="w-full max-w-2xl border-none shadow-xl bg-white">
      <CardContent className="p-8 md:p-12 text-center space-y-6">
        <p className="text-sm font-semibold text-indigo-700">Dernière question</p>
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
          Que préféreriez-vous faire toute la journée ?
        </h2>
        <p className="text-slate-600">Vos réponses sont très proches. Ce choix aide à les départager.</p>
        <div className="grid gap-3 pt-2">
          {candidates.map((dim) => (
            <button
              key={dim}
              type="button"
              onClick={() => onChoose(dim)}
              className="p-4 rounded-xl border-2 border-slate-200 bg-white text-lg font-medium text-left text-slate-700 hover:border-indigo-400 hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors"
            >
              <span className="mr-3" aria-hidden="true">{TIEBREAK_ACTIVITIES[dim].emoji}</span>
              {TIEBREAK_ACTIVITIES[dim].text}
            </button>
          ))}
        </div>
        <Button variant="ghost" onClick={onBack} className="text-slate-600">
          <ArrowLeft className="w-4 h-4 mr-2" /> Revoir mes réponses
        </Button>
      </CardContent>
    </Card>
  </div>
);

/* ─── Dot navigation — shows answered/unanswered questions ─────────────── */

const QuestionDots = ({ total, current, answers, onJump }) => (
  <div className="flex flex-wrap justify-center gap-1.5 mt-2">
    {Array.from({ length: total }).map((_, i) => {
      const q = optimizedQuestions[i];
      const answered = answers[q.id] !== undefined;
      const isCurrent = i === current;
      return (
        <button
          key={i}
          title={`Question ${i + 1}${answered ? ' ✓' : ' — sans réponse'}`}
          onClick={() => onJump(i)}
          className={`w-4 h-4 rounded-full transition-all border focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
            isCurrent
              ? 'bg-indigo-600 border-indigo-600 scale-125'
              : answered
              ? 'bg-indigo-200 border-indigo-300'
              : 'bg-white border-slate-300 hover:border-indigo-300'
          }`}
        />
      );
    })}
  </div>
);

/* ─── Reprise d'un test en cours (rechargement, retour arrière, onglet fermé) ─── */
const PROGRESS_KEY = 'cleavenir_test_progress';
const PROGRESS_MAX_AGE_MS = 7 * 24 * 3600 * 1000;

function loadTestProgress() {
  try {
    const raw = JSON.parse(localStorage.getItem(PROGRESS_KEY) || 'null');
    if (!raw || Date.now() - (raw.savedAt || 0) > PROGRESS_MAX_AGE_MS) return null;
    const answers = {};
    optimizedQuestions.forEach((q) => {
      const a = raw.answers?.[q.id];
      if (a && a.category === q.category && Number.isInteger(a.value)) answers[q.id] = a;
    });
    if (!Object.keys(answers).length) return null;
    const idx = Number.isInteger(raw.currentIdx) ? Math.min(Math.max(raw.currentIdx, 0), optimizedQuestions.length - 1) : 0;
    return { answers, currentIdx: idx, elapsed: Number.isFinite(raw.elapsed) ? raw.elapsed : 0 };
  } catch {
    return null;
  }
}

const clearTestProgress = () => {
  try { localStorage.removeItem(PROGRESS_KEY); } catch { /* ignore */ }
};

/* ─── Main TestPage component ───────────────────────────────────────────── */

const TestPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [saved] = useState(loadTestProgress);
  const [currentIdx, setCurrentIdx] = useState(saved?.currentIdx ?? 0);
  const [answers, setAnswers] = useState(saved?.answers ?? {});
  const [elapsedSeconds, setElapsedSeconds] = useState(saved?.elapsed ?? 0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const advanceTimeoutRef = useRef(null);

  // Cancel any pending auto-advance on unmount so it can never fire against a
  // question the user has already navigated away from.
  useEffect(() => () => {
    if (advanceTimeoutRef.current) clearTimeout(advanceTimeoutRef.current);
  }, []);

  // Computed profile — only set after handleSubmit
  const [computedProfile, setComputedProfile] = useState(null);
  const [profileCode, setProfileCode] = useState('');
  const [tiebreak, setTiebreak] = useState(null);

  /* ── Timer ── */
  useEffect(() => {
    if (computedProfile) return;
    const timer = setInterval(() => setElapsedSeconds(s => s + 1), 1000);
    return () => clearInterval(timer);
  }, [computedProfile]);

  /* ── Sauvegarde automatique de la progression ── */
  useEffect(() => {
    if (computedProfile) return;
    if (!Object.keys(answers).length) return;
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify({ answers, currentIdx, elapsed: elapsedSeconds, savedAt: Date.now() }));
    } catch { /* stockage indisponible : on continue sans reprise */ }
    // elapsedSeconds volontairement absent : on n'écrit pas à chaque seconde
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers, currentIdx, computedProfile]);

  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  /* ── Answer tracking ── */
  const answeredCount = Object.keys(answers).length;
  const totalQuestions = optimizedQuestions.length;
  const allAnswered = answeredCount === totalQuestions;
  const unansweredCount = totalQuestions - answeredCount;

  /* ── Navigation ── */
  // Cancels any pending auto-advance before a manual navigation happens, so a
  // stale timeout from a previous answer can never override a deliberate click.
  // This never disables the answer buttons — a disabled state blocks real and
  // synthetic click events alike (dead clicks with zero visual feedback), and
  // isn't needed since handleSelect below always reads current state.
  const cancelPendingAdvance = () => {
    if (advanceTimeoutRef.current) {
      clearTimeout(advanceTimeoutRef.current);
      advanceTimeoutRef.current = null;
    }
  };

  const handleSelect = (value) => {
    const question = optimizedQuestions[currentIdx];
    // Merge synchronously instead of reading the (stale, pre-update) `answers`
    // closure — this is what previously let the auto-advance jump to the wrong
    // question when clicks landed close together.
    const updatedAnswers = {
      ...answers,
      [question.id]: { category: question.category, value },
    };
    setAnswers(updatedAnswers);

    // Clear any previously scheduled auto-advance so re-clicking a different
    // option (or the same one) can't leave two timers racing to set currentIdx.
    cancelPendingAdvance();

    // Auto-advance to next unanswered question
    if (currentIdx < totalQuestions - 1) {
      const nextUnanswered = optimizedQuestions.findIndex(
        (q, i) => i > currentIdx && updatedAnswers[q.id] === undefined
      );
      const nextIdx = nextUnanswered !== -1 ? nextUnanswered : currentIdx + 1;
      advanceTimeoutRef.current = setTimeout(() => {
        setCurrentIdx(nextIdx);
        advanceTimeoutRef.current = null;
      }, 260);
    }
  };

  const handlePrevious = () => {
    cancelPendingAdvance();
    if (currentIdx > 0) setCurrentIdx(p => p - 1);
  };
  const handleNext = () => {
    cancelPendingAdvance();
    if (currentIdx < totalQuestions - 1) setCurrentIdx(p => p + 1);
  };

  /* ── Jump to first unanswered (for "Répondre" prompt) ── */
  const jumpToFirstUnanswered = () => {
    cancelPendingAdvance();
    const idx = optimizedQuestions.findIndex(q => answers[q.id] === undefined);
    if (idx !== -1) setCurrentIdx(idx);
  };

  /* ── Submit ── */
  const handleSubmit = () => {
    if (!allAnswered) {
      jumpToFirstUnanswered();
      return;
    }

    const profile = computeProfile(answers);
    const candidates = getTiebreakCandidates(profile);
    if (candidates.length) {
      setTiebreak(candidates);
      window.scrollTo(0, 0);
      return;
    }
    finishTest(profile, answers);
  };

  const handleTiebreak = (choice) => {
    const finalAnswers = {
      ...answers,
      // value 0 : ce choix ne compte pas comme une réponse de plus dans la moyenne.
      departage: { category: choice, value: 0, parmi: tiebreak },
    };
    setAnswers(finalAnswers);
    setTiebreak(null);
    finishTest(applyTiebreak(computeProfile(answers), choice), finalAnswers);
  };

  const finishTest = (profile, finalAnswers) => {
    setIsSubmitting(true);
    const code = computeProfileCode(profile);

    // Persist to localStorage for TestResultsPage and ProfilePage
    localStorage.setItem('test_riasec_profile',      JSON.stringify(profile));
    localStorage.setItem('test_riasec_profile_code', code);
    localStorage.setItem('test_riasec_profile_meta', JSON.stringify(computeProfileMeta(profile)));
    localStorage.setItem('test_riasec_answers',      JSON.stringify(finalAnswers));
    localStorage.setItem('temp_test_answers',        JSON.stringify(finalAnswers));
    localStorage.setItem('temp_test_scores',         JSON.stringify(profile));

    clearTestProgress();
    setComputedProfile(profile);
    setProfileCode(code);
    setIsSubmitting(false);
  };

  /* ── View results (after profile preview) ── */
  const handleViewResults = async () => {
    if (!user) {
      navigate('/login', { state: { from: '/test-results' } });
      return;
    }

    try {
      const { data: profileData } = await supabase
        .from('profiles')
        .select('first_name, education_level, user_status')
        .eq('id', user.id)
        .maybeSingle();

      const profileComplete = !!(
        profileData?.first_name &&
        profileData?.education_level &&
        profileData?.user_status
      );

      if (profileComplete) {
        // Save test result to DB (non-blocking)
        const profile = computedProfile;
        // Moyenne des 3 dimensions dominantes — métrique significative vs moyenne des 6
        const sortedScores = Object.values(profile).sort((a, b) => b - a);
        const testScore = Math.round(
          sortedScores.slice(0, 3).reduce((a, b) => a + b, 0) / 3
        );
        // NB : profile_clarity / profile_gap / profile_engagement n'existent pas dans test_results
        const { error: saveError } = await supabase.from('test_results').insert({
          user_id: user.id,
          riasec_profile: profile,
          answers: answers,
          test_score: testScore,
        });

        if (saveError) {
          // On garde la copie locale pour ne rien perdre, et on laisse l'utilisateur voir ses résultats
          console.warn('[TestPage] Sauvegarde test_results échouée :', saveError.message);
        } else {
          localStorage.removeItem('temp_test_answers');
          localStorage.removeItem('temp_test_scores');
        }
        navigate('/test-results');
      } else {
        // Profile incomplete — go fill it (test_riasec_profile stays in localStorage)
        navigate('/profile/edit');
      }
    } catch {
      // Network error — navigate anyway, localStorage has the profile
      navigate('/test-results');
    }
  };

  /* ── Completed screen ── */
  if (computedProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col items-center justify-center p-4">
        <ResultsPreview
          profile={computedProfile}
          profileCode={profileCode}
          onViewResults={handleViewResults}
        />
        <button
          onClick={() => navigate('/dashboard')}
          className="mt-4 text-sm text-slate-400 hover:text-slate-600 flex items-center gap-1.5 transition-colors"
        >
          <LayoutDashboard className="w-4 h-4" /> Retour au tableau de bord
        </button>
      </div>
    );
  }

  if (tiebreak) {
    return <TiebreakQuestion candidates={tiebreak} onChoose={handleTiebreak} onBack={() => setTiebreak(null)} />;
  }

  /* ── Test in progress ── */
  const currentQuestion = optimizedQuestions[currentIdx];
  const progress = (answeredCount / totalQuestions) * 100;
  const isAnswered = answers[currentQuestion?.id] !== undefined;
  const isLastQuestion = currentIdx === totalQuestions - 1;

  if (!currentQuestion) return null;

  return (
    <>
      <PageHelmet {...testPageSEO()} />
      <h1 className="sr-only">Test d’orientation RIASEC</h1>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col items-center py-10 px-4">
        <div className="w-full max-w-3xl space-y-5">

          {/* ── Header bar ── */}
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
                <Timer className="w-5 h-5" />
              </div>
              <span className="font-mono font-medium text-slate-700">{formatTime(elapsedSeconds)}</span>
            </div>

            <div className="text-center">
              <div className="text-sm font-bold text-slate-700">
                {currentIdx + 1} / {totalQuestions}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                {answeredCount} répondues
              </div>
            </div>

            {unansweredCount > 0 ? (
              <div className="text-xs text-amber-600 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {unansweredCount} restante{unansweredCount > 1 ? 's' : ''}
              </div>
            ) : (
              <div className="text-xs text-green-600 font-medium flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Toutes répondues
              </div>
            )}
          </div>

          {/* ── Progress bar ── */}
          <div>
            <Progress value={progress} className="h-2 bg-slate-100" indicatorClassName="bg-indigo-600" />
          </div>

          {/* ── Dot navigation ── */}
          <QuestionDots
            total={totalQuestions}
            current={currentIdx}
            answers={answers}
            onJump={(idx) => { cancelPendingAdvance(); setCurrentIdx(idx); }}
          />

          {/* ── Question card ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <Card className="border-none shadow-xl bg-white/80 backdrop-blur-sm">
                <CardContent className="p-8 md:p-12 text-center space-y-8">
                  <div className="text-6xl">{currentQuestion.emoji}</div>

                  <h2 className="text-2xl md:text-3xl font-bold text-slate-800 leading-relaxed">
                    {currentQuestion.text}
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    {currentQuestion.options.map((opt, i) => {
                      const isSelected = answers[currentQuestion.id]?.value === opt.value;
                      return (
                        <button
                          key={i}
                          onClick={() => handleSelect(opt.value)}
                          className={`p-4 rounded-xl border-2 transition-all duration-200 text-lg font-medium text-left
                            ${isSelected
                              ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:bg-slate-50'
                            }`}
                        >
                          <span className="mr-2 text-slate-400 text-sm tabular-nums">{i + 1}.</span>
                          {opt.text}
                        </button>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* ── Navigation buttons ── */}
          <div className="flex items-center justify-between pt-2">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentIdx === 0}
              className="border-slate-200 text-slate-600 hover:bg-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Précédent
            </Button>

            {isLastQuestion ? (
              <div className="flex flex-col items-end gap-1">
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className={`font-semibold min-w-[160px] ${
                    allAnswered
                      ? 'bg-green-600 hover:bg-green-700 text-white'
                      : 'bg-amber-500 hover:bg-amber-600 text-white'
                  }`}
                >
                  {isSubmitting
                    ? 'Calcul en cours…'
                    : allAnswered
                    ? <>Voir mes résultats <CheckCircle2 className="w-4 h-4 ml-2" /></>
                    : <>{unansweredCount} question{unansweredCount > 1 ? 's' : ''} restante{unansweredCount > 1 ? 's' : ''} <AlertCircle className="w-4 h-4 ml-2" /></>
                  }
                </Button>
                {!allAnswered && (
                  <span className="text-xs text-amber-600 font-medium">
                    Cliquer pour aller à la première question sans réponse
                  </span>
                )}
              </div>
            ) : (
              <Button
                onClick={handleNext}
                disabled={!isAnswered}
                className="bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                Suivant <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default TestPage;
