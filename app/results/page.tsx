'use client';

import { motion } from 'framer-motion';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { useEffect, useState, Suspense } from 'react';
import Button from '@/components/Button';
import PageTransition from '@/components/PageTransition';
import ScreenHeader from '@/components/ScreenHeader';
import { getProgress, clearProgress, saveBestScore } from '@/utils/storage';
import { calculatePercentage, getFeedbackLevel, getFeedbackEmoji } from '@/utils/gameLogic';

function ResultsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useLanguage();
  
  const [progress, setProgress] = useState<{
    correctAnswers: number;
    incorrectAnswers: number;
    incorrectQuestions: string[];
  } | null>(null);
  
  const gameMode = searchParams.get('mode') || 'play';
  
  useEffect(() => {
    const savedProgress = getProgress();
    if (savedProgress) {
      setProgress(savedProgress);
      saveBestScore(savedProgress.correctAnswers);
    } else {
      router.push('/');
    }
  }, [router]);
  
  if (!progress) {
    return (
      <PageTransition>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">⏳</div>
            <p className="text-xl text-slate-600">Ladataan tuloksia...</p>
          </div>
        </div>
      </PageTransition>
    );
  }
  
  const total = progress.correctAnswers + progress.incorrectAnswers;
  const percentage = calculatePercentage(progress.correctAnswers, total);
  const feedbackLevel = getFeedbackLevel(percentage);
  const emoji = getFeedbackEmoji(percentage);
  
  const handlePlayAgain = () => {
    clearProgress();
    router.push(`/${gameMode}`);
  };
  
  const handleBackToMenu = () => {
    clearProgress();
    router.push('/');
  };
  
  const showConfetti = percentage >= 90;
  
  return (
    <PageTransition>
      <div className="min-h-screen p-4 md:p-8 flex flex-col relative">
        <ScreenHeader className="mb-8" />

        {/* Confetti-animaatio */}
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-3xl"
                initial={{
                  x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                  y: -50,
                  rotate: 0,
                }}
                animate={{
                  y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 50,
                  rotate: 360,
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  delay: Math.random() * 0.5,
                  ease: 'linear',
                }}
              >
                {['🎉', '🌟', '✨', '🎊', '🚀'][Math.floor(Math.random() * 5)]}
              </motion.div>
            ))}
          </div>
        )}
        <div className="flex-1 flex items-center justify-center">
          <motion.div
            className="max-w-2xl w-full text-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
          {/* Otsikko */}
          <h1 className="text-3xl md:text-5xl font-bold text-slate-800 mb-8">
            {t.results.title}
          </h1>
          
          {/* Emoji ja palaute */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              type: 'spring',
              stiffness: 200,
              damping: 10,
              delay: 0.2,
            }}
            className="mb-8"
          >
            <div className="text-8xl md:text-9xl mb-4">
              {emoji}
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-slate-700 mb-2">
              {t.results.feedback[feedbackLevel]}
            </h2>
          </motion.div>
          
          {/* Pisteet */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-8 mb-8 border border-slate-100"
          >
            <p className="text-lg text-slate-600 mb-2">{t.results.scoreLabel}</p>
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="text-5xl md:text-6xl font-bold text-slate-800">
                {progress.correctAnswers}
              </span>
              <span className="text-3xl text-slate-400">/</span>
              <span className="text-3xl text-slate-600">{total}</span>
            </div>
            
            {/* Prosentti */}
            <div className="text-3xl md:text-4xl font-bold mb-6">
              <span
                className={`${
                  percentage >= 90
                    ? 'text-emerald-600'
                    : percentage >= 70
                    ? 'text-blue-600'
                    : percentage >= 50
                    ? 'text-amber-600'
                    : 'text-orange-600'
                }`}
              >
                {percentage}%
              </span>
            </div>
            
            {/* Oikeat ja väärät */}
            <div className="flex items-center justify-center gap-8 text-lg">
              <div className="flex items-center gap-2">
                <span className="text-2xl">✅</span>
                <span className="font-semibold text-emerald-600">
                  {progress.correctAnswers}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">❌</span>
                <span className="font-semibold text-red-600">
                  {progress.incorrectAnswers}
                </span>
              </div>
            </div>
          </motion.div>
          
          {/* Napit */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col gap-4"
          >
            <Button
              onClick={handlePlayAgain}
              variant="success"
              size="large"
            >
              🎮 {t.results.playAgain}
            </Button>
            
            {progress.incorrectQuestions && progress.incorrectQuestions.length > 0 && (
              <Button
                onClick={() => {
                  const wrongQuestionsParam = progress.incorrectQuestions.join(',');
                  clearProgress();
                  router.push(`/${gameMode}?retry=${encodeURIComponent(wrongQuestionsParam)}`);
                }}
                variant="primary"
                size="medium"
              >
                📚 {t.results.practiceWrong} ({progress.incorrectQuestions.length})
              </Button>
            )}
            
            <Button
              onClick={handleBackToMenu}
              variant="secondary"
              size="medium"
            >
              🏠 {t.results.backToMenu}
            </Button>
          </motion.div>
        </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⏳</div>
          <p className="text-xl text-slate-600">Ladataan...</p>
        </div>
      </div>
    }>
      <ResultsPageContent />
    </Suspense>
  );
}
