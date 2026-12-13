import { describe, it, expect } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { PREDICTION_QUESTIONS } from '../data/predictionQuestions';
import { DEBUGGING_CHALLENGES } from '../data/debuggingChallenges';
import { EXPERIMENTS } from '../data/experiments';
import { VIVA_QUESTIONS } from '../data/vivaQuestions';
import { PRACTICAL_EXAMS } from '../data/practicalExams';
import { normalizeOutput } from '../services/pyodideService';
import { evaluateVivaAnswer } from '../pages/app/VivaPage';
import { App } from '../App';

describe('LabPilot Content Requirements', () => {
  it('has 50 output-prediction questions', () => {
    expect(PREDICTION_QUESTIONS.length).toBe(50);
  });

  it('has 30 debugging challenges', () => {
    expect(DEBUGGING_CHALLENGES.length).toBe(30);
  });

  it('has 12 practical experiments', () => {
    expect(EXPERIMENTS.length).toBe(12);
  });

  it('has 50 viva questions', () => {
    expect(VIVA_QUESTIONS.length).toBe(50);
  });

  it('has 3 complete practical exams', () => {
    expect(PRACTICAL_EXAMS.length).toBe(3);
  });
});

describe('Deterministic Evaluation Helpers', () => {
  it('normalizes trailing spaces and CRLF', () => {
    expect(normalizeOutput('3  \r\n1 \n')).toBe('3\n1');
  });

  it('evaluates viva answers against required keywords', () => {
    const res = evaluateVivaAnswer(
      '== compares value equality while is checks object identity in memory.',
      ['value', 'identity', 'memory'],
      ['equality']
    );
    expect(res.scoreRatio).toBe(1);
    expect(res.missingRequired).toEqual([]);
  });
});

describe('App Rendering', () => {
  it('renders the public home page without crashing', () => {
    render(<App />);
    expect(screen.getByText(/Prove you can do it/i)).toBeInTheDocument();
  });
});
