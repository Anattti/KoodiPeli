'use client';

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState, useEffect, useRef, FormEvent, useMemo, Suspense } from 'react';
import Button from '@/components/Button';
import CategorySelector from '@/components/CategorySelector';
import PageTransition from '@/components/PageTransition';
import ScreenHeader from '@/components/ScreenHeader';
import { getCategories, getQuestionsByCategory } from '@/data/questions';
import { CodeQuestion } from '@/types';
import {
  selectWeightedQuestions,
  updateWeight,
  shuffleArray,
} from '@/utils/gameLogic';
import { saveProgress } from '@/utils/storage';

interface ChallengeHUDProps {
  correct: number;
  incorrect: number;
  total: number;
  combo: number;
  scoreLabel: string;
  progressLabel: string;
}

function ChallengeHUD({
  correct,
  incorrect,
  total,
  combo,
  scoreLabel,
  progressLabel,
}: ChallengeHUDProps) {
  const progress = ((correct + incorrect) / total) * 100;

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="w-full bg-white/90 backdrop-blur-md rounded-3xl shadow-lg border-b-4 border-violet-200 p-4 mb-6 relative overflow-hidden"
    >
      <div className="flex items-center justify-between relative z-10">
        <div className="flex flex-col">
          <p className="text-xs font-bold text-violet-600 uppercase tracking-wider mb-1">{scoreLabel}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black text-slate-800">{correct}</span>
            <span className="text-2xl">✅</span>
          </div>
        </div>

        {combo > 1 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            key={combo}
            className="flex flex-col items-center"
          >
            <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">COMBO</span>
            <span className="text-3xl font-black text-orange-600 italic">{combo}x</span>
          </motion.div>
        )}

        <div className="flex flex-col items-end">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{progressLabel}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-600">{correct + incorrect}/{total}</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-2 bg-slate-100">
        <motion.div
          className="h-full bg-gradient-to-r from-violet-400 to-fuchsia-500"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </motion.div>
  );
}

function ChallengePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t, language } = useLanguage();
  const inputRef = useRef<HTMLInputElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [gameStarted, setGameStarted] = useState(false);

  const [gameQuestions, setGameQuestions] = useState<CodeQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [incorrectAnswers, setIncorrectAnswers] = useState(0);
  const [incorrectQuestions, setIncorrectQuestions] = useState<string[]>([]);
  const [userAnswer, setUserAnswer] = useState('');
  const [answerState, setAnswerState] = useState<'default' | 'correct' | 'incorrect'>('default');
  const [showCorrectAnswer, setShowCorrectAnswer] = useState(false);
  const [combo, setCombo] = useState(0);

  // Käynnistä peli kun kategoria on valittu
  const startGame = () => {
    const retryParam = searchParams.get('retry');
    const categoryQuestions = getQuestionsByCategory(selectedCategory);

    let selectedQuestions: CodeQuestion[];

    if (retryParam) {
      const wrongQuestionIds = retryParam.split(',');
      const filteredQuestions = categoryQuestions.filter(q => wrongQuestionIds.includes(q.id));
      selectedQuestions = shuffleArray(filteredQuestions);
    } else {
      selectedQuestions = selectWeightedQuestions(categoryQuestions, Math.min(10, categoryQuestions.length));
    }

    setGameQuestions(selectedQuestions);

    if (selectedQuestions.length > 0) {
      setGameStarted(true);
    }
  };

  // Aloita peli automaattisesti jos retry-parametri on olemassa
  useEffect(() => {
    const retryParam = searchParams.get('retry');
    if (retryParam) {
      startGame();
    }
  }, [searchParams]);

  // Fokusoi input kun kysymys vaihtuu
  useEffect(() => {
    if (answerState === 'default' && inputRef.current) {
      inputRef.current.focus();
    }
  }, [currentIndex, answerState]);

  const currentQuestion = gameQuestions[currentIndex];

  const normalizeAnswer = (text: string): string => {
    return text.toLowerCase().trim();
  };

  const checkAnswer = () => {
    if (!currentQuestion || userAnswer.trim() === '') return;

    const normalized = normalizeAnswer(userAnswer);
    const correctNormalized = normalizeAnswer(currentQuestion.correctAnswer);

    const isCorrect = normalized === correctNormalized;

    if (isCorrect) {
      setAnswerState('correct');
      setCorrectAnswers(prev => prev + 1);
      setCombo(prev => prev + 1);
      updateWeight(currentQuestion, true);
    } else {
      setAnswerState('incorrect');
      setIncorrectAnswers(prev => prev + 1);
      setIncorrectQuestions(prev => [...prev, currentQuestion.id]);
      setCombo(0);
      updateWeight(currentQuestion, false);
      setShowCorrectAnswer(true);
    }

    // Siirry seuraavaan kysymykseen
    setTimeout(() => {
      if (currentIndex + 1 < gameQuestions.length) {
        setCurrentIndex(prev => prev + 1);
        setUserAnswer('');
        setAnswerState('default');
        setShowCorrectAnswer(false);
      } else {
        const finalCorrect = isCorrect ? correctAnswers + 1 : correctAnswers;
        const finalIncorrect = isCorrect ? incorrectAnswers : incorrectAnswers + 1;
        const finalIncorrectQuestions = isCorrect ? incorrectQuestions : [...incorrectQuestions, currentQuestion.id];

        const progress = {
          correctAnswers: finalCorrect,
          incorrectAnswers: finalIncorrect,
          incorrectQuestions: finalIncorrectQuestions,
        };
        saveProgress(progress);
        router.push('/results?mode=challenge');
      }
    }, 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (answerState === 'default') {
      checkAnswer();
    }
  };

  // Näytä kategoriavalinta ennen pelin alkua
  if (!gameStarted) {
    return (
      <PageTransition>
        <div className="min-h-screen p-4 md:p-8 flex flex-col relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none hidden md:block">
            {!shouldReduceMotion && (
              <>
                <motion.div
                  className="absolute top-20 left-10 text-6xl opacity-20"
                  animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                >
                  🏆
                </motion.div>
                <motion.div
                  className="absolute bottom-20 right-10 text-8xl opacity-10"
                  animate={{ y: [0, -30, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                  🌟
                </motion.div>
              </>
            )}
          </div>

          <ScreenHeader className="mb-8 relative z-10" />

          <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full relative z-10">
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-center mb-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="inline-block mb-4"
              >
                <span className="text-7xl md:text-8xl filter drop-shadow-xl">🏆</span>
              </motion.div>
              <h1 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-600 mb-3 text-outline">
                {t.challenge.title}
              </h1>
              <p className="text-base md:text-lg text-slate-600 font-medium">
                {t.challenge.selectCategory}
              </p>
            </motion.div>

            <div className="w-full mb-8">
              <CategorySelector
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-4"
            >
              <Button
                onClick={startGame}
                variant="success"
                size="large"
                className="px-12 text-xl shadow-lg shadow-emerald-200 hover:shadow-xl hover:shadow-emerald-300 transform hover:-translate-y-1 transition-all"
              >
                🏆 {t.challenge.startGame}
              </Button>
            </motion.div>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (!currentQuestion) {
    return (
      <PageTransition>
        <div className="min-h-screen p-4 md:p-8 flex flex-col items-center justify-center">
          <ScreenHeader className="mb-8" />
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">🎮</div>
            <p className="text-xl text-slate-600 font-medium">Ladataan peliä...</p>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen p-4 md:p-8 flex flex-col relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none hidden md:block">
          {!shouldReduceMotion && (
            <>
              <motion.div
                className="absolute top-1/4 left-20 text-6xl opacity-10"
                animate={{ y: [0, -40, 0], rotate: [0, -10, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              >
                🥇
              </motion.div>
              <motion.div
                className="absolute bottom-1/3 right-20 text-7xl opacity-10"
                animate={{ y: [0, 30, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              >
                ✨
              </motion.div>
            </>
          )}
        </div>

        <ScreenHeader className="mb-6 relative z-10" />

        {/* Pelin sisältö */}
        <div className="flex-1 flex flex-col items-center justify-start max-w-4xl mx-auto w-full relative z-10">
          {/* HUD */}
          <ChallengeHUD
            correct={correctAnswers}
            incorrect={incorrectAnswers}
            total={gameQuestions.length}
            combo={combo}
            scoreLabel={t.challenge.score}
            progressLabel={t.challenge.progress}
          />

          {/* Code Window */}
          <motion.div
            key={currentIndex}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="w-full mb-6"
          >
            <div className="bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-700">
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <span className="text-slate-400 text-sm font-mono ml-2">challenge.jsx</span>
              </div>
              <div className="p-4 md:p-6 overflow-x-auto">
                <pre className="text-sm md:text-base font-mono text-slate-100 whitespace-pre-wrap leading-relaxed">
                  <code>{currentQuestion.code}</code>
                </pre>
              </div>
            </div>

            {/* Kysymys */}
            <div className="mt-6 text-center">
              <h2 className="text-xl md:text-2xl font-bold text-slate-800">
                {language === 'fi' ? currentQuestion.questionFi : currentQuestion.questionEn}
              </h2>
            </div>
          </motion.div>

          {/* Palaute */}
          {answerState !== 'default' && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center mb-6"
            >
              {answerState === 'correct' ? (
                <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border-2 border-emerald-200">
                  <span className="text-3xl md:text-4xl font-black text-emerald-500">
                    {t.challenge.correct}
                  </span>
                </div>
              ) : (
                <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border-2 border-red-100">
                  <span className="text-2xl md:text-3xl font-black text-red-500 block mb-2">
                    {t.challenge.incorrect}
                  </span>
                  {showCorrectAnswer && (
                    <div className="text-lg text-slate-700">
                      <span className="font-semibold text-slate-400 uppercase text-sm block mb-1">{t.challenge.showAnswer}</span>
                      <span className="text-emerald-600 font-black text-xl">
                        {currentQuestion.correctAnswer}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {/* Vastauskenttä */}
          <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <input
                ref={inputRef}
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder={t.challenge.placeholder}
                disabled={answerState !== 'default'}
                className={`w-full px-6 py-4 text-xl text-center rounded-2xl border-3 shadow-lg
                  focus:outline-none focus:ring-4 transition-all duration-300 font-medium
                  ${answerState === 'default'
                    ? 'border-violet-300 focus:border-violet-500 focus:ring-violet-200 bg-white text-slate-800 placeholder-slate-300'
                    : answerState === 'correct'
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                      : 'border-red-500 bg-red-50 text-red-800'
                  }
                  disabled:opacity-50 disabled:cursor-not-allowed
                `}
              />
            </motion.div>

            {answerState === 'default' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Button
                  onClick={checkAnswer}
                  variant="primary"
                  size="large"
                  disabled={userAnswer.trim() === ''}
                  className="w-full shadow-lg shadow-violet-200 hover:shadow-xl hover:shadow-violet-300 transform hover:-translate-y-1 transition-all"
                >
                  ✅ {t.challenge.submit}
                </Button>
              </motion.div>
            )}
          </form>
        </div>
      </div>
    </PageTransition>
  );
}

export default function ChallengePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-50 to-fuchsia-50">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">⏳</div>
          <p className="text-xl text-slate-600 font-medium">Ladataan...</p>
        </div>
      </div>
    }>
      <ChallengePageContent />
    </Suspense>
  );
}
