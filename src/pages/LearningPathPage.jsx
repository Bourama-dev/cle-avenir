import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  Sparkles, Star, Zap, Clock, BookOpen, Trophy, CheckCircle2,
  Play, Lock, RotateCcw, ChevronRight, Brain, Target, TrendingUp,
  Award, Layers, ArrowLeft, AlertCircle, Loader2, BarChart3,
  Mic, MicOff, Volume2, VolumeX, MessageSquare, RefreshCw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { learningPathService } from '@/services/learningPathService';
import { activityService } from '@/services/activityService';
import { textToSpeechService } from '@/services/textToSpeechService';
import { speechRecognitionService } from '@/services/speechRecognitionService';
import { supabase } from '@/lib/customSupabaseClient';
import { AnimatedSection, AnimatedItem } from '@/components/ui/AnimatedSection';

// ─────────────────────────────────────────────────────────────────────────────
// Conseil du jour dynamique
// ─────────────────────────────────────────────────────────────────────────────
const TIPS_BY_DOW = [
  'Commencez la semaine avec une activité courte pour relancer votre élan.',       // lundi
  'Un quiz de 10 minutes vaut mieux que rien — lancez-vous !',                    // mardi
  'En milieu de semaine, revoyez vos notes sur les activités déjà faites.',       // mercredi
  'Jeudi : idéal pour une simulation d\'entretien, vous êtes au top de la forme.',// jeudi
  'Terminez la semaine en force avec une réflexion sur vos valeurs.',             // vendredi
  'Le week-end, explorez le catalogue et choisissez votre prochaine activité.',   // samedi
  'Dimanche : planifiez votre semaine d\'apprentissage à venir.',                 // dimanche
];

function getDailyTip(stats, activities) {
  const streak = stats?.current_streak ?? 0;
  const xp     = stats?.total_xp ?? 0;
  const done   = (activities ?? []).filter(a => a.status === 'completed').length;

  if (xp === 0 && done === 0)
    return 'Bienvenue ! Lancez votre première activité pour démarrer votre parcours.';
  if (streak === 0)
    return 'Reprenez votre série aujourd\'hui — même 10 minutes comptent !';
  if (streak >= 30)
    return `Incroyable ! ${streak} jours de série. Vous êtes un exemple de régularité.`;
  if (streak >= 7)
    return `${streak} jours consécutifs — continuez, vous êtes sur une belle lancée !`;
  if (done >= 5)
    return `${done} activités complétées. Explorez des sujets plus avancés pour progresser encore.`;

  const dow = new Date().getDay(); // 0=dim … 6=sam
  return TIPS_BY_DOW[dow === 0 ? 6 : dow - 1];
}

// ─────────────────────────────────────────────────────────────────────────────
// MatchingGame — cliquer pour associer terme ↔ définition
// ─────────────────────────────────────────────────────────────────────────────
const MatchingGame = ({ pairs, onComplete }) => {
  const [shuffledDefs] = useState(() =>
    [...pairs].map((p, i) => ({ ...p, origIdx: i })).sort(() => Math.random() - 0.5)
  );
  const [selectedTerm, setSelectedTerm] = useState(null);
  const [matched, setMatched] = useState(new Set()); // set of pair origIdx that are matched
  const [wrongDef, setWrongDef]   = useState(null);
  const [wrongTerm, setWrongTerm] = useState(null);
  const [done, setDone] = useState(false);

  const handleTermClick = (idx) => {
    if (matched.has(idx) || done) return;
    setSelectedTerm(idx === selectedTerm ? null : idx);
  };

  const handleDefClick = (defIdx) => {
    if (wrongDef !== null || done) return;
    const def = shuffledDefs[defIdx];
    const termOrigIdx = def.origIdx;

    if (matched.has(termOrigIdx)) return;

    if (selectedTerm === null) {
      setSelectedTerm(termOrigIdx);
      return;
    }

    if (selectedTerm === termOrigIdx) {
      const next = new Set([...matched, termOrigIdx]);
      setMatched(next);
      setSelectedTerm(null);
      if (next.size === pairs.length) {
        setDone(true);
        onComplete(100);
      }
    } else {
      setWrongDef(defIdx);
      setWrongTerm(selectedTerm);
      setTimeout(() => { setWrongDef(null); setWrongTerm(null); setSelectedTerm(null); }, 700);
    }
  };

  const isDefMatched = (defIdx) => matched.has(shuffledDefs[defIdx].origIdx);

  return (
    <div className="flex-1 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-600">Cliquez un terme, puis sa définition</p>
        <Badge className="bg-violet-100 text-violet-700 border-0">{matched.size}/{pairs.length} associés</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Termes */}
        <div className="space-y-2">
          {pairs.map((pair, termIdx) => {
            const isMatchedTerm = matched.has(termIdx);
            const isSelected = selectedTerm === termIdx;
            const isWrong = wrongTerm === termIdx;
            return (
              <motion.button
                key={termIdx}
                whileHover={!isMatchedTerm ? { scale: 1.02 } : {}}
                onClick={() => handleTermClick(termIdx)}
                className={cn(
                  'w-full text-left px-3 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all',
                  isMatchedTerm ? 'border-green-300 bg-green-50 text-green-800 cursor-default' :
                  isWrong       ? 'border-red-400  bg-red-50  text-red-800' :
                  isSelected    ? 'border-violet-500 bg-violet-50 text-violet-800 shadow-md ring-2 ring-violet-200' :
                  'border-slate-200 hover:border-violet-300 text-slate-700 cursor-pointer',
                )}
              >
                {pair.term}
                {isMatchedTerm && <CheckCircle2 size={13} className="inline ml-1.5 text-green-600" />}
              </motion.button>
            );
          })}
        </div>

        {/* Définitions */}
        <div className="space-y-2">
          {shuffledDefs.map((def, defIdx) => {
            const isMDef = isDefMatched(defIdx);
            const isWrong = wrongDef === defIdx;
            return (
              <motion.button
                key={defIdx}
                whileHover={!isMDef && selectedTerm !== null ? { scale: 1.02 } : {}}
                onClick={() => !isMDef && handleDefClick(defIdx)}
                className={cn(
                  'w-full text-left px-3 py-2.5 rounded-xl border-2 text-xs leading-relaxed transition-all',
                  isMDef    ? 'border-green-300 bg-green-50 text-green-700 cursor-default' :
                  isWrong   ? 'border-red-400 bg-red-50 text-red-800' :
                  selectedTerm !== null ? 'border-slate-200 hover:border-violet-300 text-slate-600 cursor-pointer' :
                  'border-slate-100 text-slate-400 cursor-default',
                )}
              >
                {def.definition}
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {done && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-green-50 border border-green-200 rounded-xl text-center"
          >
            <p className="text-green-800 font-semibold text-sm">✓ Toutes les paires trouvées !</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// FillBlank — compléter la phrase avec le bon mot
// ─────────────────────────────────────────────────────────────────────────────
const FillBlank = ({ step, onDone }) => {
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(false);

  const check = () => {
    if (!input.trim()) return;
    const accepted = [step.answer, ...(step.alternatives ?? [])].map(a => a.toLowerCase().trim());
    const isCorrect = accepted.includes(input.toLowerCase().trim());
    setCorrect(isCorrect);
    setSubmitted(true);
    onDone(isCorrect);
  };

  const parts = (step.sentence ?? '').split('___');

  return (
    <div className="flex-1 flex flex-col gap-5">
      <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 text-base leading-loose text-slate-800">
        {parts.map((part, i) => (
          <React.Fragment key={i}>
            <span>{part}</span>
            {i < parts.length - 1 && (
              <input
                autoFocus
                value={input}
                onChange={e => !submitted && setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !submitted && check()}
                disabled={submitted}
                placeholder="   ?"
                className={cn(
                  'inline-block border-b-2 mx-2 px-2 py-0.5 w-32 font-bold text-center bg-transparent outline-none text-sm transition-colors',
                  !submitted    ? 'border-violet-400 text-violet-700 focus:border-violet-600' :
                  correct       ? 'border-green-500 text-green-700' :
                  'border-red-400 text-red-600 line-through',
                )}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      {step.hint && !submitted && (
        <p className="text-xs text-slate-400 italic flex items-center gap-1.5">
          <span>💡</span> Indice : {step.hint}
        </p>
      )}

      {!submitted ? (
        <Button
          onClick={check}
          disabled={!input.trim()}
          className="self-start bg-violet-600 hover:bg-violet-700 text-white"
        >
          Vérifier
        </Button>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              'p-4 rounded-2xl border',
              correct ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200',
            )}
          >
            <p className={cn('font-semibold text-sm', correct ? 'text-green-800' : 'text-red-800')}>
              {correct ? '✓ Bonne réponse !' : `✗ Bonne réponse : "${step.answer}"`}
            </p>
            {step.explanation && (
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{step.explanation}</p>
            )}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Cleo Avatar — animée selon l'état
// ─────────────────────────────────────────────────────────────────────────────
const CleoAvatar = ({ speaking, listening, size = 'md' }) => {
  const sizeClass = size === 'lg' ? 'w-24 h-24 text-4xl' : 'w-16 h-16 text-2xl';
  return (
    <div className="relative flex flex-col items-center">
      <motion.div
        animate={
          speaking
            ? { scale: [1, 1.06, 1], boxShadow: ['0 0 0px #7c3aed', '0 0 20px #7c3aed', '0 0 0px #7c3aed'] }
            : listening
            ? { scale: [1, 1.04, 1], boxShadow: ['0 0 0px #059669', '0 0 20px #059669', '0 0 0px #059669'] }
            : { scale: 1, boxShadow: '0 0 0px transparent' }
        }
        transition={{ repeat: Infinity, duration: speaking ? 1.2 : 1.5 }}
        className={cn(
          sizeClass,
          'rounded-full flex items-center justify-center bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg select-none',
        )}
      >
        ✨
      </motion.div>

      {/* Sound wave bars when speaking */}
      {speaking && (
        <div className="flex items-end gap-0.5 mt-2 h-5">
          {[3, 6, 9, 6, 3, 8, 4].map((h, i) => (
            <motion.div
              key={i}
              className="w-1 rounded-full bg-violet-500"
              animate={{ height: [h, h * 2.5, h] }}
              transition={{ repeat: Infinity, duration: 0.5 + i * 0.07, ease: 'easeInOut' }}
              style={{ height: h }}
            />
          ))}
        </div>
      )}

      {/* Ripple when listening */}
      {listening && !speaking && (
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-emerald-400"
          animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
          transition={{ repeat: Infinity, duration: 1.2 }}
        />
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// CleoVoiceStep — étape "interview" ou "simulation"
//
// Structure d'une étape interview :
//   { type: 'interview', question: string, hint?: string, auto_listen?: boolean }
//
// Structure d'une étape simulation :
//   { type: 'simulation', context?: string, cleo_line: string,
//     user_role?: string, hint?: string, auto_listen?: boolean }
// ─────────────────────────────────────────────────────────────────────────────
const CleoVoiceStep = ({ step, onReady }) => {
  const [phase, setPhase] = useState('speaking'); // speaking | waiting | listening | done
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [ttsError, setTtsError] = useState(false);
  const [sttUnsupported, setSttUnsupported] = useState(false);
  const stoppedRef = useRef(false);

  const textToSpeak = step.type === 'simulation' ? step.cleo_line : step.question;
  const hint = step.hint || null;
  const context = step.context || null;

  // ── TTS on mount ──────────────────────────────────────────────────────────
  useEffect(() => {
    stoppedRef.current = false;
    setPhase('speaking');
    setTranscript('');
    setInterimTranscript('');

    if (!textToSpeechService.isAvailable()) {
      setTtsError(true);
      setPhase('waiting');
      return;
    }

    textToSpeechService
      .speak(textToSpeak, {
        onEnd: () => {
          if (!stoppedRef.current) {
            setPhase('waiting');
            // Auto-start listening if configured
            if (step.auto_listen) startListening();
          }
        },
      })
      .catch(() => {
        setTtsError(true);
        setPhase('waiting');
      });

    return () => {
      stoppedRef.current = true;
      textToSpeechService.stop();
      speechRecognitionService.stopListening();
    };
  }, [step, textToSpeak]); // eslint-disable-line react-hooks/exhaustive-deps -- startListening is stable

  // ── STT ───────────────────────────────────────────────────────────────────
  const startListening = () => {
    if (!speechRecognitionService.isAvailable()) {
      setSttUnsupported(true);
      return;
    }
    setPhase('listening');
    speechRecognitionService.startListening(
      ({ final, interim }) => {
        if (final) setTranscript(prev => (prev + ' ' + final).trim());
        setInterimTranscript(interim);
      },
      (err) => {
        console.error('STT error', err);
        setPhase('waiting');
      },
      () => setPhase(p => (p === 'listening' ? 'waiting' : p)),
    );
  };

  const stopListening = () => {
    speechRecognitionService.stopListening();
    setPhase(transcript ? 'done' : 'waiting');
  };

  const resetTranscript = () => {
    speechRecognitionService.stopListening();
    setTranscript('');
    setInterimTranscript('');
    setPhase('waiting');
  };

  const replayTTS = () => {
    setPhase('speaking');
    setTranscript('');
    setInterimTranscript('');
    textToSpeechService.speak(textToSpeak, {
      onEnd: () => setPhase('waiting'),
    });
  };

  // Expose readiness to parent (ActivityPlayer)
  useEffect(() => {
    onReady(phase === 'done' || (phase === 'waiting' && !!transcript));
  }, [phase, transcript, onReady]);

  const fullText = (transcript + (interimTranscript ? ' ' + interimTranscript : '')).trim();

  return (
    <div className="flex flex-col items-center gap-5 py-2">
      {/* Context banner */}
      {context && (
        <div className="w-full bg-amber-50 dark:bg-amber-950/30 border border-amber-200 rounded-xl px-4 py-2 text-xs text-amber-800">
          <strong>Contexte :</strong> {context}
        </div>
      )}

      {/* Cleo avatar */}
      <CleoAvatar
        speaking={phase === 'speaking'}
        listening={phase === 'listening'}
        size="lg"
      />

      {/* Status label */}
      <p className={cn(
        'text-sm font-medium',
        phase === 'speaking'  && 'text-violet-600',
        phase === 'listening' && 'text-emerald-600',
        phase === 'waiting'   && 'text-slate-500',
        phase === 'done'      && 'text-emerald-700',
      )}>
        {phase === 'speaking'  && 'Cléo parle…'}
        {phase === 'listening' && 'Écoute en cours…'}
        {phase === 'waiting'   && (transcript ? 'Réponse enregistrée ✓' : 'En attente de votre réponse')}
        {phase === 'done'      && 'Réponse enregistrée ✓'}
      </p>

      {/* Cleo's text */}
      <div className="w-full bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-700">
        <div className="flex items-start gap-3">
          <div className="w-7 h-7 rounded-full bg-violet-100 flex items-center justify-center shrink-0 mt-0.5 text-sm">✨</div>
          <p className="text-slate-800 dark:text-slate-100 leading-relaxed text-sm">{textToSpeak}</p>
        </div>
        {ttsError && (
          <p className="text-xs text-amber-600 mt-2 ml-10">
            (La synthèse vocale n'est pas disponible — lisez la question ci-dessus)
          </p>
        )}
      </div>

      {/* Hint */}
      {hint && (
        <div className="w-full flex items-start gap-2 bg-blue-50 dark:bg-blue-950/30 border border-blue-100 rounded-xl px-4 py-2 text-xs text-blue-700">
          <MessageSquare size={13} className="shrink-0 mt-0.5" />
          <span><strong>Conseil :</strong> {hint}</span>
        </div>
      )}

      {/* Transcript area */}
      {(transcript || interimTranscript || phase === 'listening') && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full bg-white border-2 border-emerald-200 rounded-2xl p-4 min-h-[80px]"
        >
          <p className="text-xs font-semibold text-emerald-700 mb-1 flex items-center gap-1">
            <Mic size={12} /> Votre réponse
          </p>
          <p className="text-slate-700 text-sm leading-relaxed">
            {transcript}
            {interimTranscript && (
              <span className="text-slate-400 italic"> {interimTranscript}</span>
            )}
            {!fullText && phase === 'listening' && (
              <span className="text-slate-400 italic animate-pulse">Parlez maintenant…</span>
            )}
          </p>
        </motion.div>
      )}

      {/* Controls */}
      <div className="flex items-center gap-3 flex-wrap justify-center">
        {/* Replay TTS */}
        {phase !== 'speaking' && (
          <button
            onClick={replayTTS}
            className="flex items-center gap-1.5 text-xs text-violet-500 hover:text-violet-700 px-3 py-1.5 rounded-lg hover:bg-violet-50 transition-colors"
          >
            <Volume2 size={14} /> Réécouter
          </button>
        )}

        {/* STT unsupported fallback */}
        {sttUnsupported && (
          <p className="text-xs text-amber-600">
            Votre navigateur ne supporte pas la reconnaissance vocale (utilisez Chrome).
          </p>
        )}

        {/* Mic controls */}
        {!sttUnsupported && (
          <>
            {phase === 'waiting' && (
              <Button
                onClick={startListening}
                className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2"
                size="sm"
              >
                <Mic size={16} /> Parler
              </Button>
            )}

            {phase === 'listening' && (
              <Button
                onClick={stopListening}
                className="bg-red-500 hover:bg-red-600 text-white gap-2 animate-pulse"
                size="sm"
              >
                <MicOff size={16} /> Arrêter
              </Button>
            )}

            {(phase === 'done' || (phase === 'waiting' && transcript)) && (
              <button
                onClick={resetTranscript}
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <RefreshCw size={13} /> Recommencer
              </button>
            )}
          </>
        )}

        {/* Text fallback input */}
        {sttUnsupported && phase !== 'speaking' && !transcript && (
          <textarea
            className="w-full border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-xl p-3 text-sm resize-none focus:ring-2 focus:ring-violet-300 outline-none"
            rows={3}
            placeholder="Tapez votre réponse ici…"
            onBlur={(e) => {
              if (e.target.value.trim()) {
                setTranscript(e.target.value.trim());
                setPhase('done');
              }
            }}
          />
        )}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Activity Player Modal
// ─────────────────────────────────────────────────────────────────────────────
const ActivityPlayer = ({ activity, onComplete, onClose }) => {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [voiceReady, setVoiceReady] = useState(false);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [flashcardKnown, setFlashcardKnown] = useState(0);
  const [matchingDone, setMatchingDone] = useState(false);
  const [fillDone, setFillDone] = useState(false);
  const [bonusCorrect, setBonusCorrect] = useState(0);
  const { toast } = useToast();

  const steps = activity?.content?.steps || [];
  const currentStep = steps[step];
  const isLast = step === steps.length - 1;

  // Reset per-step state on step change
  useEffect(() => {
    setVoiceReady(false);
    setSelected(null);
    setAnswered(false);
    setCardFlipped(false);
    setMatchingDone(false);
    setFillDone(false);
  }, [step]);

  // Stop TTS/STT when modal closes
  useEffect(() => {
    return () => {
      textToSpeechService.stop();
      speechRecognitionService.stopListening();
    };
  }, []);

  const handleAnswer = (idx) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === currentStep.correct) {
      setCorrectAnswers(c => c + 1);
    }
  };

  const handleFlashcard = (known) => {
    if (known) setFlashcardKnown(c => c + 1);
    setAnswered(true);
  };

  const handleMatchingComplete = useCallback((pct) => {
    if (pct === 100) setBonusCorrect(c => c + 1);
    setMatchingDone(true);
  }, []);

  const handleFillDone = useCallback((isCorrect) => {
    if (isCorrect) setBonusCorrect(c => c + 1);
    setFillDone(true);
  }, []);

  const handleNext = () => {
    if (isLast) {
      const scorableSteps = steps.filter(s => ['quiz', 'flashcard', 'matching', 'fill'].includes(s.type));
      const score = scorableSteps.length
        ? Math.round(((correctAnswers + flashcardKnown + bonusCorrect) / scorableSteps.length) * 100)
        : 100;
      onComplete(score);
    } else {
      setStep(s => s + 1);
    }
  };

  const canProceed = () => {
    if (!currentStep) return false;
    if (currentStep.type === 'quiz') return answered;
    if (currentStep.type === 'flashcard') return answered;
    if (currentStep.type === 'matching') return matchingDone;
    if (currentStep.type === 'fill') return fillDone;
    if (currentStep.type === 'interview' || currentStep.type === 'simulation') return voiceReady;
    return true;
  };

  if (!activity) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-violet-600 to-indigo-600 p-6 text-white">
          <div className="flex items-start justify-between">
            <div>
              <Badge className="bg-white/20 text-white border-0 mb-2 text-xs">{activity.type}</Badge>
              <h2 className="text-xl font-bold text-white">{activity.title}</h2>
            </div>
            <button
              onClick={() => {
                textToSpeechService.stop();
                speechRecognitionService.stopListening();
                onClose();
              }}
              className="text-white/60 hover:text-white ml-4 text-2xl leading-none"
            >
              &times;
            </button>
          </div>
          <div className="mt-4 flex items-center gap-4 text-sm text-white/80">
            <span className="flex items-center gap-1"><Clock size={14} /> {activity.duration_minutes} min</span>
            <span className="flex items-center gap-1"><Star size={14} /> {activity.xp_reward} XP</span>
            <span>Étape {step + 1} / {steps.length}</span>
          </div>
          <div className="mt-3 h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 min-h-[300px] flex flex-col overflow-y-auto max-h-[60vh]">
          {/* ── TEXT step ───────────────────────────────────────────────── */}
          {currentStep?.type === 'text' && (
            <div className="flex-1">
              {currentStep.title && (
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">{currentStep.title}</h3>
              )}
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base">{currentStep.content}</p>
            </div>
          )}

          {/* ── QUIZ step ───────────────────────────────────────────────── */}
          {currentStep?.type === 'quiz' && (
            <div className="flex-1">
              <p className="font-semibold text-slate-900 dark:text-white text-lg mb-5">{currentStep.question}</p>
              <div className="space-y-3">
                {currentStep.choices.map((choice, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(idx)}
                    disabled={answered}
                    className={cn(
                      'w-full text-left p-4 rounded-xl border-2 transition-all font-medium text-sm',
                      !answered && 'border-slate-200 dark:border-slate-700 hover:border-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/30',
                      answered && idx === currentStep.correct && 'border-green-500 bg-green-50 dark:bg-green-950/30 text-green-800 dark:text-green-200',
                      answered && idx === selected && idx !== currentStep.correct && 'border-red-400 bg-red-50 dark:bg-red-950/30 text-red-800',
                      answered && idx !== selected && idx !== currentStep.correct && 'border-slate-100 dark:border-slate-700/50 bg-slate-50 dark:bg-slate-800/50 text-slate-400',
                    )}
                  >
                    <span className="inline-flex items-center gap-3">
                      <span className={cn(
                        'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
                        answered && idx === currentStep.correct ? 'bg-green-500 text-white' :
                        answered && idx === selected && idx !== currentStep.correct ? 'bg-red-400 text-white' :
                        'bg-slate-100 dark:bg-slate-800 text-slate-500',
                      )}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                      {choice}
                    </span>
                  </button>
                ))}
              </div>
              {answered && currentStep.explanation && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 rounded-xl"
                >
                  <p className="text-blue-800 text-sm">
                    <strong>Explication :</strong> {currentStep.explanation}
                  </p>
                </motion.div>
              )}
            </div>
          )}

          {/* ── FLASHCARD step ──────────────────────────────────────────── */}
          {currentStep?.type === 'flashcard' && (
            <div className="flex-1 flex flex-col items-center gap-5">
              {currentStep.category && (
                <Badge variant="outline" className="text-xs text-slate-500">{currentStep.category}</Badge>
              )}

              {/* Card flip container */}
              <div
                className="w-full cursor-pointer"
                style={{ perspective: 1000 }}
                onClick={() => !answered && setCardFlipped(f => !f)}
              >
                <motion.div
                  animate={{ rotateY: cardFlipped ? 180 : 0 }}
                  transition={{ duration: 0.45, ease: 'easeInOut' }}
                  style={{ transformStyle: 'preserve-3d', position: 'relative', minHeight: 160 }}
                >
                  {/* Front */}
                  <div
                    style={{ backfaceVisibility: 'hidden' }}
                    className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-violet-50 to-indigo-50 border-2 border-violet-200 rounded-2xl p-6 text-center"
                  >
                    <p className="text-xs font-semibold text-violet-400 uppercase tracking-wider mb-3">Question</p>
                    <p className="text-slate-800 font-semibold text-base leading-relaxed">{currentStep.front}</p>
                    {!cardFlipped && (
                      <p className="text-xs text-slate-400 mt-4">Cliquez pour révéler la réponse</p>
                    )}
                  </div>

                  {/* Back */}
                  <div
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-2xl p-6 text-center"
                  >
                    <p className="text-xs font-semibold text-emerald-500 uppercase tracking-wider mb-3">Réponse</p>
                    <p className="text-slate-700 text-sm leading-relaxed">{currentStep.back}</p>
                  </div>
                </motion.div>
              </div>

              {/* Buttons appear after flip */}
              <AnimatePresence>
                {cardFlipped && !answered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-3 w-full"
                  >
                    <Button
                      onClick={() => handleFlashcard(false)}
                      variant="outline"
                      className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
                    >
                      À revoir 🔁
                    </Button>
                    <Button
                      onClick={() => handleFlashcard(true)}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                    >
                      Je savais ✓
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>

              {answered && (
                <p className="text-sm text-slate-500">
                  {flashcardKnown > 0 ? '✓ Réponse enregistrée' : '🔁 Noté pour révision'}
                </p>
              )}
            </div>
          )}

          {/* ── MATCHING step ──────────────────────────────────────────── */}
          {currentStep?.type === 'matching' && (
            <MatchingGame
              key={step}
              pairs={currentStep.pairs}
              onComplete={handleMatchingComplete}
            />
          )}

          {/* ── FILL step ───────────────────────────────────────────────── */}
          {currentStep?.type === 'fill' && (
            <FillBlank
              key={step}
              step={currentStep}
              onDone={handleFillDone}
            />
          )}

          {/* ── INTERVIEW step ──────────────────────────────────────────── */}
          {(currentStep?.type === 'interview' || currentStep?.type === 'simulation') && (
            <CleoVoiceStep
              key={step} // remount on step change to re-trigger TTS
              step={currentStep}
              onReady={setVoiceReady}
            />
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 flex justify-between items-center border-t border-slate-100 dark:border-slate-700/50 pt-4">
          <button
            onClick={() => {
              textToSpeechService.stop();
              speechRecognitionService.stopListening();
              onClose();
            }}
            className="text-slate-400 hover:text-slate-600 text-sm"
          >
            Abandonner
          </button>
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="bg-violet-600 hover:bg-violet-700 text-white disabled:opacity-40"
          >
            {isLast ? (
              <><Trophy size={16} className="mr-2" /> Terminer & Gagner {activity.xp_reward} XP</>
            ) : (
              <>Suivant <ChevronRight size={16} className="ml-1" /></>
            )}
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Activity Card
// ─────────────────────────────────────────────────────────────────────────────
const ActivityCard = ({ activity, index, onStart, isLocked }) => {
  const isCompleted = activity.status === 'completed';
  const isStarted   = activity.status === 'started';

  const difficultyColor = {
    'Débutant':      'bg-green-100 text-green-700',
    'Intermédiaire': 'bg-amber-100 text-amber-700',
    'Avancé':        'bg-orange-100 text-orange-700',
    'Expert':        'bg-red-100 text-red-700',
  }[activity.difficulty] || 'bg-slate-100 text-slate-600';

  const typeIcon = {
    simulation: '🎭',
    quiz:       '🧩',
    workshop:   '🛠️',
    challenge:  '⚡',
    project:    '🚀',
    interview:  '🎤',
  }[activity.type] || '📖';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06 }}
      className={cn(
        'relative bg-white rounded-2xl border-2 p-5 transition-all group',
        isCompleted ? 'border-green-200 bg-green-50/30 dark:bg-green-950/20 dark:border-green-800' :
        isStarted   ? 'border-violet-300' :
        isLocked    ? 'border-slate-100 dark:border-slate-700 opacity-60' :
        'border-slate-200 dark:border-slate-700 hover:border-violet-300 hover:shadow-lg',
      )}
    >
      <div className={cn(
        'absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-md border-2 border-white',
        isCompleted ? 'bg-green-500 text-white' :
        isStarted   ? 'bg-violet-500 text-white' :
        'bg-slate-200 text-slate-500',
      )}>
        {isCompleted ? <CheckCircle2 size={16} /> : index + 1}
      </div>

      <div className="flex items-start gap-4 ml-3">
        <div className="text-2xl shrink-0">{typeIcon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <Badge variant="outline" className={cn('text-[10px] border-0 font-semibold', difficultyColor)}>
              {activity.difficulty}
            </Badge>
            <Badge variant="outline" className="text-[10px] text-slate-500 border-slate-200">
              {activity.type}
            </Badge>
            {isStarted && (
              <Badge className="text-[10px] bg-violet-100 text-violet-700 border-0">En cours</Badge>
            )}
          </div>
          <h3 className="font-bold text-slate-900 leading-tight mb-1">{activity.title}</h3>
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{activity.description}</p>
          <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
            <span className="flex items-center gap-1"><Clock size={10} /> {activity.duration_minutes} min</span>
            <span className="flex items-center gap-1 text-amber-500 font-semibold"><Star size={10} fill="currentColor" /> {activity.xp_reward} XP</span>
            {activity.category?.name && (
              <span className="text-slate-300">• {activity.category.name}</span>
            )}
          </div>
        </div>

        <div className="shrink-0 ml-2">
          {isCompleted ? (
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle2 size={20} className="text-green-600" />
            </div>
          ) : isLocked ? (
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
              <Lock size={16} className="text-slate-400" />
            </div>
          ) : (
            <Button
              size="sm"
              onClick={() => onStart(activity)}
              className={cn(
                'w-10 h-10 p-0 rounded-full',
                isStarted ? 'bg-violet-600 hover:bg-violet-700' : 'bg-slate-900 hover:bg-violet-600',
              )}
            >
              <Play size={14} className="ml-0.5" />
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Main Page
// ─────────────────────────────────────────────────────────────────────────────
const LearningPathPage = () => {
  const { user, userProfile } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [loading,        setLoading]        = useState(true);
  const [generating,     setGenerating]     = useState(false);
  const [pathData,       setPathData]       = useState(null);
  const [stats,          setStats]          = useState({ total_xp: 0, current_streak: 0 });
  const [activeActivity, setActiveActivity] = useState(null);
  const [view,           setView]           = useState('path');
  const [catalog,        setCatalog]        = useState([]);
  const [catalogLoading, setCatalogLoading] = useState(false);
  const [aiTip,          setAiTip]          = useState(null);
  const [tipLoading,     setTipLoading]     = useState(false);

  const loadPath = useCallback(async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const [savedPath, userStats] = await Promise.all([
        learningPathService.getPathWithActivities(user.id),
        activityService.getUserStats(user.id),
      ]);
      setPathData(savedPath);
      setStats(userStats || { total_xp: 0, current_streak: 0 });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => { loadPath(); }, [loadPath]);

  // AI-generated daily tip — cached per user per day
  useEffect(() => {
    if (!user?.id || loading) return;
    const today = new Date().toISOString().slice(0, 10);
    const cacheKey = `cleo_daily_tip_${user.id}_${today}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) { setAiTip(cached); return; }

    setTipLoading(true);
    const done  = (pathData?.activities || []).filter(a => a.status === 'completed').length;
    const total = pathData?.activities?.length || 0;
    const msg   = `Donne-moi un conseil du jour motivant et personnalisé en 1 à 2 phrases maximum. Contexte utilisateur : ${done} activité(s) complétée(s) sur ${total}, ${stats.total_xp || 0} XP total, ${stats.current_streak || 0} jour(s) consécutifs.`;

    supabase.functions.invoke('chat-advisor', {
      body: { message: msg, userId: user.id, mode: 'progress_tracker' },
    }).then(({ data, error }) => {
      if (!error && !data?.error && data?.reply) {
        const tip = data.reply.replace(/^["«»]+|["«»]+$/g, '').trim().slice(0, 220);
        setAiTip(tip);
        localStorage.setItem(cacheKey, tip);
      }
    }).catch(() => {}).finally(() => setTipLoading(false));
  }, [user?.id, loading]); // eslint-disable-line react-hooks/exhaustive-deps -- intentionally fires once after load

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const result = await learningPathService.generatePersonalizedPath(user.id, userProfile);
      if (result.success) {
        setPathData({ path: result.path, activities: result.activities, meta: result.meta });
        toast({ title: '✨ Parcours généré !', description: `${result.activities.length} activités sélectionnées pour votre profil.` });
      } else throw new Error(result.error);
    } catch {
      toast({ variant: 'destructive', title: 'Erreur', description: 'Impossible de générer le parcours.' });
    } finally {
      setGenerating(false);
    }
  };

  const handleStartActivity = (activity) => {
    if (!activity.content?.steps?.length) {
      toast({ title: 'Activité en préparation', description: 'Le contenu de cette activité sera disponible prochainement.' });
      return;
    }
    setActiveActivity(activity);
    activityService.startActivity(user.id, activity.id).catch(console.error);
  };

  const handleCompleteActivity = async (score) => {
    if (!activeActivity) return;
    try {
      const result = await activityService.completeActivity(user.id, activeActivity.id, score);
      setActiveActivity(null);
      toast({
        title: `🎉 +${result.xpGained || activeActivity.xp_reward} XP gagnés !`,
        description: `Score : ${score}%. ${score >= 80 ? 'Excellent travail !' : 'Continuez comme ça !'}`,
      });
      await loadPath();
    } catch {
      toast({ variant: 'destructive', title: 'Erreur', description: "Impossible de valider l'activité." });
      setActiveActivity(null);
    }
  };

  const loadCatalog = async () => {
    setCatalogLoading(true);
    try {
      const acts = await activityService.getActivities(user.id);
      setCatalog(acts);
    } catch (e) {
      console.error(e);
    } finally {
      setCatalogLoading(false);
    }
  };

  useEffect(() => {
    if (view === 'catalog' && catalog.length === 0) loadCatalog();
  }, [view]); // eslint-disable-line react-hooks/exhaustive-deps -- loadCatalog is stable, catalog.length guard is intentional

  const completed = pathData?.activities?.filter(a => a.status === 'completed') || [];
  const total     = pathData?.activities?.length || 0;
  const progress  = total > 0 ? Math.round((completed.length / total) * 100) : 0;
  const level     = Math.floor((stats.total_xp || 0) / 1000) + 1;
  const xpInLevel = (stats.total_xp || 0) % 1000;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-violet-500 mx-auto mb-3" />
          <p className="text-slate-500">Chargement de votre parcours…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Helmet><title>Parcours d'apprentissage – CléAvenir</title></Helmet>

      <AnimatePresence>
        {activeActivity && (
          <ActivityPlayer
            activity={activeActivity}
            onComplete={handleCompleteActivity}
            onClose={() => {
              setActiveActivity(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm">
        <div className="container mx-auto px-4 py-4 max-w-6xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')} className="text-slate-500">
              <ArrowLeft size={16} className="mr-1" /> Dashboard
            </Button>
            <div className="h-5 w-px bg-slate-200" />
            <h1 className="font-bold text-slate-900 flex items-center gap-2">
              <Brain size={20} className="text-violet-600" /> Développement de compétences
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-xs text-slate-400 font-medium">Niv. {level}</span>
              <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all" style={{ width: `${(xpInLevel / 1000) * 100}%` }} />
              </div>
              <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2 py-1 rounded-lg text-xs font-bold">
                <Star size={12} fill="currentColor" /> {stats.total_xp || 0} XP
              </div>
            </div>
            {stats.current_streak > 0 && (
              <div className="flex items-center gap-1 bg-orange-50 text-orange-600 px-2 py-1 rounded-lg text-xs font-bold">
                🔥 {stats.current_streak} jours
              </div>
            )}
          </div>
        </div>
        {/* Tabs */}
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex gap-6 text-sm font-medium border-t border-slate-100">
            {[
              { id: 'path',    label: 'Mon Parcours', icon: Target },
              { id: 'catalog', label: 'Catalogue',    icon: Layers },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setView(tab.id)}
                className={cn(
                  'flex items-center gap-2 py-3 border-b-2 transition-colors',
                  view === tab.id
                    ? 'border-violet-600 text-violet-700'
                    : 'border-transparent text-slate-500 hover:text-slate-700',
                )}
              >
                <tab.icon size={15} /> {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* ═══ MON PARCOURS ═══════════════════════════════════════════════ */}
        {view === 'path' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {!pathData ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-slate-200"
                >
                  <Sparkles className="w-14 h-14 text-violet-300 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Votre parcours personnalisé</h2>
                  <p className="text-slate-500 max-w-md mx-auto mb-8 leading-relaxed">
                    Cléo va analyser votre profil RIASEC, vos compétences actuelles et votre objectif professionnel
                    pour créer un parcours d'apprentissage sur-mesure.
                  </p>
                  <Button
                    onClick={handleGenerate}
                    disabled={generating}
                    size="lg"
                    className="bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-200 px-8"
                  >
                    {generating ? (
                      <><Loader2 size={18} className="animate-spin mr-2" /> Génération en cours…</>
                    ) : (
                      <><Sparkles size={18} className="mr-2" /> Générer mon parcours IA</>
                    )}
                  </Button>
                  {!userProfile?.riasec_profile?.length && (
                    <p className="text-xs text-slate-400 mt-4">
                      💡 Passez d'abord le{' '}
                      <button onClick={() => navigate('/test')} className="text-violet-600 underline">test d'orientation</button>
                      {' '}pour un parcours encore plus précis.
                    </p>
                  )}
                </motion.div>
              ) : (
                <AnimatedSection>
                  <AnimatedItem>
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">{pathData.path?.title}</h2>
                      <p className="text-slate-500 text-sm mt-1">{pathData.path?.description}</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleGenerate}
                      disabled={generating}
                      className="shrink-0 ml-4"
                    >
                      {generating ? <Loader2 size={14} className="animate-spin" /> : <RotateCcw size={14} className="mr-1" />}
                      Regénérer
                    </Button>
                  </div>
                  </AnimatedItem>

                  <AnimatedItem>
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-6 shadow-sm">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-semibold text-slate-700">Progression globale</span>
                      <span className="text-sm font-bold text-violet-700">{completed.length}/{total} activités</span>
                    </div>
                    <Progress value={progress} className="h-3" />
                    <div className="flex justify-between text-xs text-slate-400 mt-2">
                      <span>{progress}% complété</span>
                      <span>~{pathData.path?.estimated_weeks || 4} semaines estimées</span>
                    </div>
                  </div>
                  </AnimatedItem>

                  <AnimatedItem>
                  <div className="relative pl-6 space-y-4">
                    <div className="absolute left-2 top-4 bottom-4 w-0.5 bg-slate-200" />
                    {pathData.activities.map((activity, idx) => (
                      <ActivityCard
                        key={activity.id}
                        activity={activity}
                        index={idx}
                        onStart={handleStartActivity}
                        isLocked={false}
                      />
                    ))}
                  </div>
                  </AnimatedItem>
                </AnimatedSection>
              )}
            </div>

            {/* Sidebar */}
            <AnimatedSection className="space-y-5">
              <AnimatedItem>
              <Card className="border-0 shadow-md bg-gradient-to-br from-violet-600 to-indigo-700 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-1">
                    <Trophy size={18} className="text-amber-300" />
                    <span className="font-bold text-lg">Niveau {level}</span>
                  </div>
                  <div className="text-4xl font-extrabold mb-3">{stats.total_xp || 0} XP</div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full" style={{ width: `${(xpInLevel / 1000) * 100}%` }} />
                  </div>
                  <p className="text-white/70 text-xs mt-2">{1000 - xpInLevel} XP pour le niveau {level + 1}</p>
                </CardContent>
              </Card>
              </AnimatedItem>

              <AnimatedItem>
              <Card className="shadow-sm">
                <CardContent className="p-5">
                  <div className="text-3xl mb-1">🔥</div>
                  <div className="text-3xl font-bold text-slate-900">{stats.current_streak || 0}</div>
                  <p className="text-sm text-slate-500">Jours consécutifs</p>
                  <p className="text-xs text-slate-400 mt-2">Apprenez chaque jour pour maintenir votre série !</p>
                </CardContent>
              </Card>
              </AnimatedItem>

              <AnimatedItem>
              <Card className="shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle2 size={18} className="text-green-500" />
                    <span className="font-semibold text-slate-800">Activités complétées</span>
                  </div>
                  <div className="text-3xl font-bold text-slate-900">{completed.length}</div>
                  <p className="text-xs text-slate-400 mt-1">sur {total} dans ce parcours</p>
                </CardContent>
              </Card>
              </AnimatedItem>

              <AnimatedItem>
              <Card className="shadow-sm border-violet-100 bg-violet-50/50">
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap size={16} className="text-violet-600" />
                    <span className="font-semibold text-violet-900 text-sm">Conseil du jour</span>
                    {tipLoading && <Loader2 size={11} className="animate-spin text-violet-400 ml-auto" />}
                  </div>
                  {tipLoading && !aiTip ? (
                    <div className="space-y-2">
                      <div className="h-3 bg-violet-100 rounded animate-pulse w-full" />
                      <div className="h-3 bg-violet-100 rounded animate-pulse w-3/4" />
                    </div>
                  ) : (
                    <p className="text-slate-600 text-sm leading-relaxed italic">
                      "{aiTip || getDailyTip(stats, pathData?.activities)}"
                    </p>
                  )}
                  {aiTip && (
                    <p className="text-[10px] text-violet-400 mt-2 flex items-center gap-1">
                      <Sparkles size={9} /> Généré par Cléo
                    </p>
                  )}
                </CardContent>
              </Card>
              </AnimatedItem>
            </AnimatedSection>
          </div>
        )}

        {/* ═══ CATALOGUE ══════════════════════════════════════════════════ */}
        {view === 'catalog' && (
          <div>
            <AnimatedSection>
              <AnimatedItem>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-900">Catalogue complet</h2>
                <p className="text-slate-500 text-sm mt-1">Explorez toutes les activités disponibles et lancez-en une quand vous le souhaitez.</p>
              </div>
              </AnimatedItem>
            </AnimatedSection>

            {catalogLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="animate-spin text-violet-500 w-8 h-8" />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {catalog.map((activity, idx) => {
                  const isCompleted = activity.status === 'completed';
                  const typeIcon = { simulation: '🎭', quiz: '🧩', workshop: '🛠️', challenge: '⚡', project: '🚀', interview: '🎤' }[activity.type] || '📖';
                  const diffColor = { 'Débutant': 'text-green-600 bg-green-50', 'Intermédiaire': 'text-amber-600 bg-amber-50', 'Avancé': 'text-orange-600 bg-orange-50', 'Expert': 'text-red-600 bg-red-50' }[activity.difficulty] || '';

                  return (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      className={cn(
                        'bg-white rounded-2xl border-2 p-5 flex flex-col group transition-all hover:shadow-lg',
                        isCompleted ? 'border-green-200' : 'border-slate-200 hover:border-violet-300',
                      )}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <span className="text-2xl">{typeIcon}</span>
                        {isCompleted && <CheckCircle2 size={18} className="text-green-500" />}
                      </div>
                      <div className="flex gap-2 mb-2">
                        <Badge variant="outline" className={cn('text-[10px] border-0 font-semibold', diffColor)}>
                          {activity.difficulty}
                        </Badge>
                        {activity.category?.name && (
                          <Badge variant="outline" className="text-[10px] text-slate-500 border-slate-200">
                            {activity.category.name}
                          </Badge>
                        )}
                      </div>
                      <h3 className="font-bold text-slate-900 mb-2 leading-tight group-hover:text-violet-700 transition-colors">
                        {activity.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2 flex-1 leading-relaxed mb-4">
                        {activity.description}
                      </p>
                      <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100">
                        <div className="flex items-center gap-3 text-xs text-slate-400">
                          <span className="flex items-center gap-1"><Clock size={10} /> {activity.duration_minutes}m</span>
                          <span className="flex items-center gap-1 text-amber-500 font-bold"><Star size={10} fill="currentColor" /> {activity.xp_reward}</span>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => handleStartActivity(activity)}
                          className={cn(
                            'text-xs h-8 px-3',
                            isCompleted ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-violet-600 hover:bg-violet-700 text-white',
                          )}
                        >
                          {isCompleted ? 'Refaire' : 'Commencer'}
                        </Button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default LearningPathPage;
