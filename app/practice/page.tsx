'use client';

import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState, useMemo, useEffect, useCallback } from 'react';
import CategorySelector from '@/components/CategorySelector';
import PageTransition from '@/components/PageTransition';
import ScreenHeader from '@/components/ScreenHeader';
import { getCategories, getQuestionsByCategory } from '@/data/questions';
import { CodeQuestion } from '@/types';

// Vaikeustason värit ja ikonit
const DIFFICULTY_CONFIG = {
  easy: {
    label: { fi: 'Helpot', en: 'Easy' },
    emoji: '🌱',
    color: 'from-green-400 to-emerald-500',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    textColor: 'text-green-700',
  },
  medium: {
    label: { fi: 'Keskitaso', en: 'Medium' },
    emoji: '🌿',
    color: 'from-amber-400 to-orange-500',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    textColor: 'text-amber-700',
  },
  hard: {
    label: { fi: 'Vaikeat', en: 'Hard' },
    emoji: '🌳',
    color: 'from-red-400 to-rose-500',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    textColor: 'text-red-700',
  },
};

interface CodeCardProps {
  question: CodeQuestion;
  language: 'fi' | 'en';
  isRevealed: boolean;
  onReveal: () => void;
  index: number;
}

function CodeCard({ question, language, isRevealed, onReveal, index }: CodeCardProps) {
  const config = DIFFICULTY_CONFIG[question.difficulty];
  const questionText = language === 'fi' ? question.questionFi : question.questionEn;
  const explanation = language === 'fi' ? question.explanationFi : question.explanationEn;
  const hint = language === 'fi' ? question.hintFi : question.hintEn;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={onReveal}
      className={`bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer border-2 transition-all ${
        isRevealed ? 'border-emerald-300 shadow-emerald-100' : 'border-transparent hover:border-violet-200'
      }`}
    >
      {/* Header with difficulty and number */}
      <div className={`px-4 py-2 flex items-center justify-between ${config.bgColor}`}>
        <span className={`text-xs font-bold ${config.textColor} flex items-center gap-1`}>
          {config.emoji} {config.label[language]}
        </span>
        <span className="text-xs font-medium text-slate-500">#{index + 1}</span>
      </div>

      {/* Code Window */}
      <div className="bg-slate-900 p-3">
        <div className="flex gap-1.5 mb-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
        </div>
        <pre className="text-xs font-mono text-slate-100 whitespace-pre-wrap overflow-x-auto max-h-32">
          <code>{question.code}</code>
        </pre>
      </div>
      
      {/* Question & Answer */}
      <div className="p-4">
        <p className="text-sm font-medium text-slate-700 mb-3">{questionText}</p>
        
        {isRevealed ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2"
          >
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
              <p className="text-sm font-bold text-emerald-700">✓ {question.correctAnswer}</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-2">
              <p className="text-xs text-slate-600">{explanation}</p>
            </div>
            {isRevealed && (
              <div className="flex justify-center pt-2">
                <span className="text-emerald-500 text-lg">✅</span>
              </div>
            )}
          </motion.div>
        ) : (
          <div className="space-y-2">
            {hint && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-2">
                <p className="text-xs text-amber-700">💡 {hint}</p>
              </div>
            )}
            <div className="bg-slate-100 rounded-lg p-3 text-center hover:bg-violet-100 transition-colors">
              <span className="text-sm text-slate-500 font-medium">👆 Klikkaa nähdäksesi vastauksen</span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// Difficulty Section Component
interface DifficultySectionProps {
  difficulty: 'easy' | 'medium' | 'hard';
  questions: CodeQuestion[];
  language: 'fi' | 'en';
  revealedIds: Set<string>;
  onReveal: (id: string) => void;
  startIndex: number;
  isExpanded: boolean;
  onToggle: () => void;
}

function DifficultySection({ 
  difficulty, 
  questions, 
  language, 
  revealedIds, 
  onReveal,
  startIndex,
  isExpanded,
  onToggle
}: DifficultySectionProps) {
  const config = DIFFICULTY_CONFIG[difficulty];
  const revealedCount = questions.filter(q => revealedIds.has(q.id)).length;
  const progress = questions.length > 0 ? Math.round((revealedCount / questions.length) * 100) : 0;

  if (questions.length === 0) return null;

  return (
    <div className="mb-8">
      {/* Section Header */}
      <motion.button
        onClick={onToggle}
        className={`w-full flex items-center justify-between p-4 rounded-2xl mb-4 ${config.bgColor} border-2 ${config.borderColor} hover:shadow-md transition-all`}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <div className="flex items-center gap-3">
          <span className="text-3xl">{config.emoji}</span>
          <div className="text-left">
            <h2 className={`text-xl font-bold ${config.textColor}`}>
              {config.label[language]}
            </h2>
            <p className="text-sm text-slate-600">
              {questions.length} {language === 'fi' ? 'kysymystä' : 'questions'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Progress */}
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 bg-white rounded-full overflow-hidden">
              <motion.div
                className={`h-full bg-gradient-to-r ${config.color}`}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <span className={`text-sm font-bold ${config.textColor}`}>
              {revealedCount}/{questions.length}
            </span>
          </div>
          
          {/* Expand/Collapse */}
          <motion.span
            animate={{ rotate: isExpanded ? 180 : 0 }}
            className="text-xl"
          >
            ▼
          </motion.span>
        </div>
      </motion.button>

      {/* Questions Grid */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {questions.map((q, idx) => (
              <CodeCard
                key={q.id}
                question={q}
                language={language}
                isRevealed={revealedIds.has(q.id)}
                onReveal={() => onReveal(q.id)}
                index={startIndex + idx}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function PracticePage() {
  const { t, language } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['easy']));

  // Load revealed IDs from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('practice-revealed');
    if (saved) {
      try {
        setRevealedIds(new Set(JSON.parse(saved)));
      } catch (e) {
        // Ignore parse errors
      }
    }
  }, []);

  // Save revealed IDs to localStorage
  useEffect(() => {
    if (revealedIds.size > 0) {
      localStorage.setItem('practice-revealed', JSON.stringify([...revealedIds]));
    }
  }, [revealedIds]);

  const allQuestions = useMemo(() => getQuestionsByCategory(selectedCategory), [selectedCategory]);
  
  // Group questions by difficulty
  const questionsByDifficulty = useMemo(() => {
    const easy = allQuestions.filter(q => q.difficulty === 'easy');
    const medium = allQuestions.filter(q => q.difficulty === 'medium');
    const hard = allQuestions.filter(q => q.difficulty === 'hard');
    return { easy, medium, hard };
  }, [allQuestions]);

  const handleReveal = useCallback((id: string) => {
    setRevealedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const toggleSection = useCallback((difficulty: string) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      if (next.has(difficulty)) {
        next.delete(difficulty);
      } else {
        next.add(difficulty);
      }
      return next;
    });
  }, []);

  // Calculate total progress
  const totalRevealed = [...revealedIds].filter(id => 
    allQuestions.some(q => q.id === id)
  ).length;
  const totalProgress = allQuestions.length > 0 
    ? Math.round((totalRevealed / allQuestions.length) * 100) 
    : 0;

  // Reset progress
  const resetProgress = useCallback(() => {
    const categoryIds = new Set(allQuestions.map(q => q.id));
    setRevealedIds(prev => {
      const next = new Set([...prev].filter(id => !categoryIds.has(id)));
      return next;
    });
  }, [allQuestions]);

  return (
    <PageTransition>
      <div className="min-h-screen p-4 md:p-8 relative overflow-hidden bg-gradient-to-br from-slate-50 to-violet-50">
        <ScreenHeader className="mb-6 relative z-10" />

        <motion.main
          className="relative z-10 max-w-7xl mx-auto"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: shouldReduceMotion ? 1 : 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="inline-block mb-2"
            >
              <span className="text-5xl md:text-6xl filter drop-shadow-lg">📚</span>
            </motion.div>
            <h1 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-violet-500 mb-2">
              {t.practice.title}
            </h1>
            <p className="text-base md:text-lg text-slate-600 mb-4">
              {language === 'fi' 
                ? 'Opi järjestelmällisesti helposta vaikeaan' 
                : 'Learn systematically from easy to hard'}
            </p>

            {/* Overall Progress */}
            <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-sm">
              <span className="text-sm font-medium text-slate-600">
                {language === 'fi' ? 'Edistyminen:' : 'Progress:'}
              </span>
              <div className="w-32 h-3 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-emerald-400 to-cyan-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${totalProgress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <span className="text-sm font-bold text-emerald-600">
                {totalRevealed}/{allQuestions.length} ({totalProgress}%)
              </span>
              {totalRevealed > 0 && (
                <button
                  onClick={resetProgress}
                  className="text-xs text-slate-400 hover:text-red-500 transition-colors ml-2"
                  title={language === 'fi' ? 'Nollaa edistyminen' : 'Reset progress'}
                >
                  🔄
                </button>
              )}
            </div>
          </div>

          {/* Category Selector */}
          <div className="mb-8">
            <CategorySelector
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                setExpandedSections(new Set(['easy'])); // Always start with easy expanded
              }}
            />
          </div>

          {/* Learning Path Info */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 mb-6 border border-violet-100"
          >
            <div className="flex items-center gap-4 justify-center flex-wrap">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🌱</span>
                <span className="text-sm text-slate-600">
                  {language === 'fi' ? 'Aloita helpoista' : 'Start with easy'}
                </span>
              </div>
              <span className="text-slate-300">→</span>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🌿</span>
                <span className="text-sm text-slate-600">
                  {language === 'fi' ? 'Etene keskitasoon' : 'Progress to medium'}
                </span>
              </div>
              <span className="text-slate-300">→</span>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🌳</span>
                <span className="text-sm text-slate-600">
                  {language === 'fi' ? 'Hallitse vaikeat' : 'Master the hard ones'}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Difficulty Sections */}
          <DifficultySection
            difficulty="easy"
            questions={questionsByDifficulty.easy}
            language={language}
            revealedIds={revealedIds}
            onReveal={handleReveal}
            startIndex={0}
            isExpanded={expandedSections.has('easy')}
            onToggle={() => toggleSection('easy')}
          />

          <DifficultySection
            difficulty="medium"
            questions={questionsByDifficulty.medium}
            language={language}
            revealedIds={revealedIds}
            onReveal={handleReveal}
            startIndex={questionsByDifficulty.easy.length}
            isExpanded={expandedSections.has('medium')}
            onToggle={() => toggleSection('medium')}
          />

          <DifficultySection
            difficulty="hard"
            questions={questionsByDifficulty.hard}
            language={language}
            revealedIds={revealedIds}
            onReveal={handleReveal}
            startIndex={questionsByDifficulty.easy.length + questionsByDifficulty.medium.length}
            isExpanded={expandedSections.has('hard')}
            onToggle={() => toggleSection('hard')}
          />

          {/* Completion Message */}
          {totalProgress === 100 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <span className="text-6xl mb-4 block">🎉</span>
              <h2 className="text-2xl font-bold text-emerald-600 mb-2">
                {language === 'fi' ? 'Loistava työ!' : 'Great job!'}
              </h2>
              <p className="text-slate-600">
                {language === 'fi' 
                  ? 'Olet käynyt läpi kaikki kysymykset tässä kategoriassa!' 
                  : 'You have reviewed all questions in this category!'}
              </p>
            </motion.div>
          )}
        </motion.main>
      </div>
    </PageTransition>
  );
}
