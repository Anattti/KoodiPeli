import { CodeQuestion } from '@/types';
import { getWeights, saveWeights } from './storage';

// Vaikeustason järjestys progressiiviseen oppimiseen
const DIFFICULTY_ORDER: Record<string, number> = {
  'easy': 1,
  'medium': 2,
  'hard': 3,
};

/**
 * Valitsee kysymykset painojen mukaan adaptiiviseen oppimiseen
 * Suuremman painon kysymykset valitaan todennäköisemmin
 * progressive = true: järjestää helpot ensin, vaikeat lopuksi
 */
export function selectWeightedQuestions(
  allQuestions: CodeQuestion[],
  count: number = 10,
  progressive: boolean = true
): CodeQuestion[] {
  // Lataa tallennetut painot
  const savedWeights = getWeights();
  
  // Päivitä kysymysten painot tallennetuilla arvoilla
  const questionsWithWeights = allQuestions.map(question => ({
    ...question,
    weight: savedWeights[question.id] ?? question.weight,
  }));
  
  // Valitse kysymykset painotetusti
  const selectedQuestions: CodeQuestion[] = [];
  const availableQuestions = [...questionsWithWeights];
  
  for (let i = 0; i < Math.min(count, availableQuestions.length); i++) {
    if (availableQuestions.length === 0) break;
    
    const currentTotalWeight = availableQuestions.reduce(
      (sum, question) => sum + question.weight,
      0
    );
    
    let random = Math.random() * currentTotalWeight;
    let selectedIndex = 0;
    
    for (let j = 0; j < availableQuestions.length; j++) {
      random -= availableQuestions[j].weight;
      if (random <= 0) {
        selectedIndex = j;
        break;
      }
    }
    
    selectedQuestions.push(availableQuestions[selectedIndex]);
    availableQuestions.splice(selectedIndex, 1);
  }
  
  // Progressiivinen oppiminen: helpot ensin, vaikeat lopuksi
  if (progressive) {
    return selectedQuestions.sort((a, b) => 
      DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty]
    );
  }
  
  // Ei progressiivinen: sekoita satunnaisesti
  return shuffleArray(selectedQuestions);
}

/**
 * Generoi 4 vastausvaihtoehtoa: 1 oikea + 3 väärää
 */
export function generateChoices(
  question: CodeQuestion
): string[] {
  const choices: string[] = [question.correctAnswer, ...question.wrongAnswers];
  
  // Sekoita vaihtoehdot
  return shuffleArray(choices);
}

/**
 * Päivittää kysymyksen painon vastauksen perusteella
 */
export function updateWeight(
  question: CodeQuestion,
  isCorrect: boolean
): void {
  const savedWeights = getWeights();
  
  if (isCorrect) {
    // Oikea vastaus: vähennä painoa (min 1)
    savedWeights[question.id] = Math.max(1, (savedWeights[question.id] ?? question.weight) - 0.5);
  } else {
    // Väärä vastaus: lisää painoa
    savedWeights[question.id] = (savedWeights[question.id] ?? question.weight) + 1;
  }
  
  saveWeights(savedWeights);
}

/**
 * Sekoittaa taulukon (Fisher-Yates shuffle)
 */
export function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Laskee prosenttiosuuden
 */
export function calculatePercentage(correct: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
}

/**
 * Palauttaa palauteviestin prosenttiosuuden perusteella
 */
export function getFeedbackLevel(percentage: number): 'excellent' | 'great' | 'good' | 'keepTrying' {
  if (percentage >= 90) return 'excellent';
  if (percentage >= 70) return 'great';
  if (percentage >= 50) return 'good';
  return 'keepTrying';
}

/**
 * Palauttaa emoji-ikonin prosenttiosuuden perusteella
 */
export function getFeedbackEmoji(percentage: number): string {
  if (percentage >= 90) return '🎉';
  if (percentage >= 70) return '😊';
  if (percentage >= 50) return '💪';
  return '🌱';
}
