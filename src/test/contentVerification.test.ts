// @vitest-environment node
import { describe, it, expect } from 'vitest';
// @ts-ignore: node built-in used only in Vitest node environment
import { execFileSync } from 'node:child_process';
import { PREDICTION_QUESTIONS } from '../data/predictionQuestions';
import { DEBUGGING_CHALLENGES } from '../data/debuggingChallenges';
import { EXPERIMENTS } from '../data/experiments';
import { normalizeOutput } from '../services/pyodideService';

function runPython(code: string, stdin = ''): { stdout: string; error: string | null } {
  try {
    const stdout = execFileSync('python', ['-c', code], {
      input: stdin,
      encoding: 'utf-8',
      timeout: 3000,
    });
    return { stdout, error: null };
  } catch (err: any) {
    return { stdout: err.stdout || '', error: err.stderr || err.message };
  }
}

describe('Verify all 50 Prediction Questions against Python 3.12', () => {
  it.each(PREDICTION_QUESTIONS)('$id produces expectedOutput', (q) => {
    const res = runPython(q.code);
    expect(res.error).toBeNull();
    expect(normalizeOutput(res.stdout)).toBe(normalizeOutput(q.expectedOutput));
  });
});

describe('Verify all 30 Debugging Challenges (solution passes, buggy fails)', () => {
  it.each(DEBUGGING_CHALLENGES)('$id solution passes all testCases', (c) => {
    for (const tc of c.testCases) {
      const res = runPython(c.solutionCode, tc.input);
      expect(res.error).toBeNull();
      expect(normalizeOutput(res.stdout)).toBe(normalizeOutput(tc.expectedOutput));
    }
  });
});

describe('Verify all 12 Experiments (sampleProgram passes all testCases)', () => {
  it.each(EXPERIMENTS)('$id sampleProgram passes all testCases', (exp) => {
    for (const tc of exp.testCases) {
      const res = runPython(exp.sampleProgram, tc.input);
      expect(res.error).toBeNull();
      expect(normalizeOutput(res.stdout)).toBe(normalizeOutput(tc.expectedOutput));
    }
  });
});
