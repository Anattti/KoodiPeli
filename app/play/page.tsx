'use client';

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState, useEffect, useMemo, Suspense } from 'react';
import GameHUD from '@/components/GameHUD';
import ChoiceButton from '@/components/ChoiceButton';
import CategorySelector from '@/components/CategorySelector';
import Button from '@/components/Button';
import PageTransition from '@/components/PageTransition';
import ScreenHeader from '@/components/ScreenHeader';
import { getCategories, getQuestionsByCategory } from '@/data/questions';
import { CodeQuestion } from '@/types';
import {
  selectWeightedQuestions,
  generateChoices,
  updateWeight,
  shuffleArray,
} from '@/utils/gameLogic';
import { saveProgress } from '@/utils/storage';

function PlayPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t, language } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [gameStarted, setGameStarted] = useState(false);
  const categories = useMemo(() => getCategories(), []);

  const [gameQuestions, setGameQuestions] = useState<CodeQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [incorrectAnswers, setIncorrectAnswers] = useState(0);
  const [incorrectQuestions, setIncorrectQuestions] = useState<string[]>([]);
  const [choices, setChoices] = useState<string[]>([]);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [answerState, setAnswerState] = useState<'default' | 'correct' | 'incorrect'>('default');
  const [showExplanation, setShowExplanation] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Käynnistä peli kun kategoria on valittu
  const startGame = () => {
    const retryParam = searchParams.get('retry');
    const categoryQuestions = getQuestionsByCategory(selectedCategory);

    let selectedQuestions: CodeQuestion[];

    if (retryParam) {
      // Harjoittelu väärinmenneillä kysymyksillä
      const wrongQuestionIds = retryParam.split(',');
      const filteredQuestions = categoryQuestions.filter(q => wrongQuestionIds.includes(q.id));
      selectedQuestions = shuffleArray(filteredQuestions);
    } else {
      // Normaali peli: valitse painotetusti
      selectedQuestions = selectWeightedQuestions(categoryQuestions, Math.min(10, categoryQuestions.length));
    }

    setGameQuestions(selectedQuestions);

    if (selectedQuestions.length > 0) {
      setChoices(generateChoices(selectedQuestions[0]));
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

  const currentQuestion = gameQuestions[currentIndex];

  const handleChoice = (choice: string) => {
    if (answerState !== 'default' || !currentQuestion) return;

    setSelectedChoice(choice);

    const isCorrect = choice === currentQuestion.correctAnswer;

    if (isCorrect) {
      setAnswerState('correct');
      setCorrectAnswers(prev => prev + 1);
      updateWeight(currentQuestion, true);

      // Oikealla vastauksella siirry automaattisesti
      setTimeout(() => {
        goToNextQuestion(true);
      }, 1500);
    } else {
      setAnswerState('incorrect');
      setIncorrectAnswers(prev => prev + 1);
      setIncorrectQuestions(prev => [...prev, currentQuestion.id]);
      updateWeight(currentQuestion, false);
      // Väärällä vastauksella odotetaan käyttäjän painavan "Jatka"
    }
  };

  const goToNextQuestion = (wasCorrect: boolean) => {
    if (currentIndex + 1 < gameQuestions.length) {
      setCurrentIndex(prev => prev + 1);
      setChoices(generateChoices(gameQuestions[currentIndex + 1]));
      setSelectedChoice(null);
      setAnswerState('default');
      setShowExplanation(false);
      setShowHint(false);
    } else {
      // Peli päättyi
      const progress = {
        correctAnswers: wasCorrect ? correctAnswers : correctAnswers,
        incorrectAnswers: wasCorrect ? incorrectAnswers : incorrectAnswers,
        incorrectQuestions: incorrectQuestions,
      };
      saveProgress(progress);
      router.push('/results?mode=play');
    }
  };

  const getChoiceState = (choice: string) => {
    if (answerState === 'default') return 'default';
    if (choice === selectedChoice) {
      return answerState;
    }
    // Näytä oikea vastaus jos valittiin väärin
    if (answerState === 'incorrect' && currentQuestion) {
      if (choice === currentQuestion.correctAnswer) {
        return 'correct';
      }
    }
    return 'disabled';
  };

  // Näytä kategoriavalinta ennen pelin alkua
  if (!gameStarted) {
    return (
      <PageTransition>
        <div className="min-h-screen p-4 md:p-8 flex flex-col relative overflow-hidden">
          {/* Background code pattern */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.02]">
            <pre className="text-xs text-slate-900 whitespace-pre-wrap p-8 font-mono">
              {`const App = () => {
  const [state] = useState();
  return <Component />;
};`}
            </pre>
          </div>

          <ScreenHeader className="mb-8 relative z-10" />

          <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full relative z-10">
            <motion.div
              initial={{ y: shouldReduceMotion ? 0 : -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-center mb-8"
            >
              <motion.div
                initial={{ scale: shouldReduceMotion ? 1 : 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="inline-block mb-4"
              >
                <span className={`text-7xl md:text-8xl filter drop-shadow-xl ${!shouldReduceMotion ? 'animate-bounce-in' : ''}`}>
                  🎮
                </span>
              </motion.div>
              <h1 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-600 mb-3 text-outline">
                {t.play.selectCategory}
              </h1>
            </motion.div>

            <div className="w-full mb-8">
              <CategorySelector
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </div>

            <motion.div
              initial={{ y: shouldReduceMotion ? 0 : 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: shouldReduceMotion ? 0 : 0.3 }}
              className="mt-4"
            >
              <Button
                onClick={startGame}
                variant="success"
                size="large"
                className="px-12 text-xl shadow-lg shadow-emerald-200 hover:shadow-xl hover:shadow-emerald-300 transform hover:-translate-y-1 transition-all"
              >
                🚀 {t.play.startGame}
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
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">⏳</div>
            <p className="text-xl text-slate-600 font-medium">Ladataan peliä...</p>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen p-4 md:p-8 flex flex-col relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100"></div>
        </div>

        <ScreenHeader className="mb-6 relative z-10" />

        {/* Pelin sisältö */}
        <div className="flex-1 flex flex-col items-center justify-start max-w-4xl mx-auto w-full relative z-10">
          {/* HUD */}
          <div className="w-full mb-6">
            <GameHUD
              correct={correctAnswers}
              incorrect={incorrectAnswers}
              total={gameQuestions.length}
              scoreLabel={t.play.score}
              progressLabel={t.play.progress}
            />
          </div>

          {/* Koodinäkymä */}
          <div className="w-full mb-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -20 }}
                className="w-full"
              >
                {/* Koodi-ikkuna */}
                <div className="bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-700">
                  {/* Window header */}
                  <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <span className="text-slate-400 text-sm font-mono ml-2">code.jsx</span>
                  </div>
                  
                  {/* Code content */}
                  <div className="p-4 md:p-6 overflow-x-auto">
                    <pre className="text-sm md:text-base font-mono text-slate-100 whitespace-pre-wrap leading-relaxed">
                      <code>{currentQuestion.code}</code>
                    </pre>
                  </div>
                </div>

                {/* Kysymys ja vaikeustaso */}
                <div className="mt-6 text-center">
                  {/* Vaikeustasobadge */}
                  <div className="flex justify-center gap-2 mb-3">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                      currentQuestion.difficulty === 'easy' 
                        ? 'bg-green-100 text-green-700' 
                        : currentQuestion.difficulty === 'medium'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {t.play.difficulty[currentQuestion.difficulty]}
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                      {currentIndex + 1} / {gameQuestions.length}
                    </span>
                  </div>
                  
                  <h2 className="text-xl md:text-2xl font-bold text-slate-800">
                    {language === 'fi' ? currentQuestion.questionFi : currentQuestion.questionEn}
                  </h2>
                  
                  {/* Vihje-nappi (näytetään vain ennen vastausta) */}
                  {answerState === 'default' && currentQuestion.hintFi && !showHint && (
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onClick={() => setShowHint(true)}
                      className="mt-3 px-4 py-2 text-sm font-medium text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors"
                    >
                      {t.play.showHint}
                    </motion.button>
                  )}
                  
                  {/* Vihje (kun klikattu) */}
                  {showHint && answerState === 'default' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 px-4 py-3 bg-amber-50 border border-amber-200 rounded-xl max-w-xl mx-auto"
                    >
                      <p className="text-sm text-amber-800">
                        💡 {language === 'fi' ? currentQuestion.hintFi : currentQuestion.hintEn}
                      </p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Palaute ja selitys */}
          <div className="min-h-[100px] mb-4 flex flex-col items-center justify-center">
            <AnimatePresence>
              {answerState !== 'default' && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="text-center"
                >
                  <div className="text-2xl md:text-3xl font-black mb-2">
                    {answerState === 'correct' ? (
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-green-600">
                        {t.play.correct}
                      </span>
                    ) : (
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-600">
                        {t.play.incorrect}
                      </span>
                    )}
                  </div>
                  
                  {/* Väärä vastaus: näytä oikea vastaus, selitys ja Jatka-nappi */}
                  {answerState === 'incorrect' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 space-y-4"
                    >
                      {/* Oikea vastaus korostettuna */}
                      <div className="px-4 py-3 bg-emerald-50 border-2 border-emerald-300 rounded-xl max-w-xl mx-auto">
                        <p className="text-xs text-emerald-600 font-semibold uppercase tracking-wide mb-1">
                          {t.play.correctAnswer}
                        </p>
                        <p className="text-base font-bold text-emerald-800">
                          ✓ {currentQuestion.correctAnswer}
                        </p>
                      </div>
                      
                      {/* Selitys */}
                      <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl max-w-xl mx-auto">
                        <p className="text-sm text-slate-700">
                          💡 {language === 'fi' ? currentQuestion.explanationFi : currentQuestion.explanationEn}
                        </p>
                      </div>
                      
                      {/* Jatka-nappi */}
                      <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        onClick={() => goToNextQuestion(false)}
                        className="px-8 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                      >
                        {t.play.continue}
                      </motion.button>
                    </motion.div>
                  )}
                  
                  {/* Oikein: näytä "Lisätietoa" nappi */}
                  {answerState === 'correct' && !showExplanation && (
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onClick={() => setShowExplanation(true)}
                      className="mt-2 px-4 py-2 text-sm font-medium text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors"
                    >
                      {t.play.learnMore}
                    </motion.button>
                  )}
                  
                  {/* Selitys oikealle vastaukselle */}
                  {answerState === 'correct' && showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl max-w-xl"
                    >
                      <p className="text-sm text-emerald-800">
                        📚 {language === 'fi' ? currentQuestion.explanationFi : currentQuestion.explanationEn}
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Vastausvaihtoehdot */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl px-4">
            {choices.map((choice, index) => (
              <motion.div
                key={`${currentIndex}-${choice}`}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: shouldReduceMotion ? 0 : index * 0.1 }}
              >
                <ChoiceButton
                  text={choice}
                  onClick={() => handleChoice(choice)}
                  state={getChoiceState(choice)}
                  disabled={answerState !== 'default'}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

export default function PlayPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">⏳</div>
          <p className="text-xl text-slate-600 font-medium">Ladataan...</p>
        </div>
      </div>
    }>
      <PlayPageContent />
    </Suspense>
  );
}
