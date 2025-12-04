import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, test, beforeEach } from 'vitest';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { generateChoices } from '@/utils/gameLogic';
import { getQuestionsByCategory } from '@/data/questions';
import { getStreakStats, saveStreakStats } from '@/utils/storage';

function renderWithLanguage(ui: React.ReactElement) {
  return render(<LanguageProvider>{ui}</LanguageProvider>);
}

describe('Streak-tila', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('generateChoices palauttaa oikean vastauksen ja neljä vaihtoehtoa', () => {
    const categoryQuestions = getQuestionsByCategory('all');
    const correctQuestion = categoryQuestions[0];

    const choices = generateChoices(correctQuestion);

    expect(choices).toHaveLength(4);
    expect(choices).toContain(correctQuestion.correctAnswer);
  });

  test('tallentaa ja palauttaa streak-tilan localStoragesta', () => {
    saveStreakStats({ current: 3, best: 7 });
    expect(getStreakStats()).toEqual({ current: 3, best: 7 });
  });

  test('kategorioista saadaan kysymyksiä', () => {
    const questions = getQuestionsByCategory('react-basics');
    expect(questions.length).toBeGreaterThan(0);
    expect(questions[0]).toHaveProperty('code');
    expect(questions[0]).toHaveProperty('correctAnswer');
    expect(questions[0]).toHaveProperty('wrongAnswers');
  });
});
