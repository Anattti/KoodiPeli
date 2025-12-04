export type Language = 'fi' | 'en';

export type QuestionType = 
  | 'identify'      // "Mikä tämä on?"
  | 'output'        // "Mitä tulostuu?"
  | 'debug'         // "Mikä on väärin?"
  | 'why'           // "Miksi X tekee Y?"
  | 'when'          // "Milloin kannattaa käyttää?"
  | 'complete';     // "Täydennä koodi"

export interface CodeQuestion {
  id: string;
  code: string; // Koodinpätkä
  questionFi: string; // Kysymys suomeksi
  questionEn: string; // Kysymys englanniksi
  correctAnswer: string; // Oikea vastaus
  wrongAnswers: string[]; // Väärät vastaukset (3 kpl)
  explanationFi: string; // Selitys suomeksi
  explanationEn: string; // Selitys englanniksi
  hintFi?: string; // Vihje suomeksi (valinnainen)
  hintEn?: string; // Vihje englanniksi (valinnainen)
  weight: number;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questionType?: QuestionType; // Kysymystyyppi oppimisen parantamiseksi
  prerequisite?: string[]; // Edeltävät kysymys-ID:t (oppimisjärjestys)
}

export interface GameProgress {
  correctAnswers: number;
  incorrectAnswers: number;
  incorrectQuestions: string[]; // Kysymys-ID:t
}

export interface StreakRound {
  question: CodeQuestion;
  choices: string[];
}

export interface StreakStats {
  current: number;
  best: number;
}

export interface Translations {
  common: {
    backToMenu: string;
    question: string;
    questions: string;
  };
  menu: {
    title: string;
    subtitle: string;
    practice: string;
    play: string;
    challenge: string;
    streak: string;
    switchLanguage: string;
  };
  practice: {
    title: string;
    backToMenu: string;
    clickToReveal: string;
    selectCategory: string;
  };
  play: {
    correct: string;
    incorrect: string;
    score: string;
    progress: string;
    selectCategory: string;
    startGame: string;
    showExplanation: string;
    showHint: string;
    learnMore: string;
    continue: string;
    correctAnswer: string;
    difficulty: {
      easy: string;
      medium: string;
      hard: string;
    };
  };
  challenge: {
    title: string;
    placeholder: string;
    submit: string;
    correct: string;
    incorrect: string;
    showAnswer: string;
    score: string;
    progress: string;
    selectCategory: string;
    startGame: string;
  };
  streak: {
    title: string;
    description: string;
    start: string;
    dragPrompt: string;
    current: string;
    best: string;
    newBest: string;
    streakLost: string;
    retry: string;
  };
  results: {
    title: string;
    scoreLabel: string;
    feedback: {
      excellent: string;
      great: string;
      good: string;
      keepTrying: string;
    };
    playAgain: string;
    practiceWrong: string;
    backToMenu: string;
  };
}

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}
