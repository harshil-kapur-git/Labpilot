import React, { useMemo, useState } from 'react';
import { CheckCircle2, XCircle, ChevronRight, RotateCcw } from 'lucide-react';
import { PREDICTION_QUESTIONS } from '../../data/predictionQuestions';
import { TOPIC_MAP, TOPICS } from '../../data/topics';
import { useProgress } from '../../context/ProgressContext';
import { normalizeOutput } from '../../services/pyodideService';
import type { Difficulty, TopicId } from '../../types';

export const PredictionPage: React.FC = () => {
  const { progress, recordPredictionAttempt } = useProgress();
  const [topicFilter, setTopicFilter] = useState<TopicId | 'all'>('all');
  const [diffFilter, setDiffFilter] = useState<Difficulty | 'all'>('all');
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [submitted, setSubmitted] = useState<{
    isCorrect: boolean;
    expectedLines: string[];
    actualLines: string[];
  } | null>(null);

  const filtered = useMemo(() => {
    return PREDICTION_QUESTIONS.filter((q) => {
      if (topicFilter !== 'all' && q.topic !== topicFilter) return false;
      if (diffFilter !== 'all' && q.difficulty !== diffFilter) return false;
      return true;
    });
  }, [topicFilter, diffFilter]);

  const current = filtered[index % Math.max(filtered.length, 1)];

  const handleCheck = () => {
    if (!current) return;
    const normExpected = normalizeOutput(current.expectedOutput);
    const normActual = normalizeOutput(answer);
    const isCorrect = normExpected === normActual;
    setSubmitted({
      isCorrect,
      expectedLines: normExpected.split('\n'),
      actualLines: normActual.split('\n'),
    });
    recordPredictionAttempt(current.id, current.topic, isCorrect);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % filtered.length);
    setAnswer('');
    setSubmitted(null);
  };

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Output Prediction Engine</h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Solved {progress.solvedPredictions.length} of {PREDICTION_QUESTIONS.length} exercises
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            aria-label="Filter by topic"
            value={topicFilter}
            onChange={(e) => {
              setTopicFilter(e.target.value as TopicId | 'all');
              setIndex(0);
              setSubmitted(null);
              setAnswer('');
            }}
            className="px-3 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs"
          >
            <option value="all">All Topics</option>
            {TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by difficulty"
            value={diffFilter}
            onChange={(e) => {
              setDiffFilter(e.target.value as Difficulty | 'all');
              setIndex(0);
              setSubmitted(null);
              setAnswer('');
            }}
            className="px-3 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs"
          >
            <option value="all">All Difficulties</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
      </div>

      {!current ? (
        <div className="p-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-sm text-[var(--text-secondary)]">
          No questions match the selected filters.
        </div>
      ) : (
        <div className="border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-secondary)] overflow-hidden">
          <div className="px-4 py-2.5 border-b border-[var(--border-subtle)] flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[var(--accent-primary)]">
                #{index + 1} / {filtered.length}
              </span>
              <span className="px-2 py-0.5 rounded bg-[var(--bg-tertiary)] text-[var(--text-secondary)]">
                {TOPIC_MAP[current.topic]?.shortTitle}
              </span>
              <span className="px-2 py-0.5 rounded bg-[var(--bg-tertiary)] text-[var(--text-secondary)] capitalize">
                {current.difficulty}
              </span>
            </div>
            {progress.solvedPredictions.includes(current.id) && (
              <span className="text-[var(--success)] font-medium flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Solved
              </span>
            )}
          </div>

          <div className="p-5 space-y-4">
            <div>
              <div className="text-xs font-medium text-[var(--text-muted)] mb-1.5">
                What will this Python program print?
              </div>
              <pre className="p-4 rounded-md bg-[var(--bg-primary)] border border-[var(--border-subtle)] font-mono text-sm overflow-x-auto leading-relaxed">
                {current.code}
              </pre>
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                Your Predicted Output (exact lines)
              </label>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                rows={3}
                placeholder="Type the exact output..."
                className="w-full p-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] font-mono text-sm"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCheck}
                disabled={!answer.trim()}
                className="px-4 py-2 rounded-md bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] disabled:opacity-50 text-white text-xs font-medium transition-colors"
              >
                Check Answer
              </button>
              <button
                onClick={() => {
                  setAnswer('');
                  setSubmitted(null);
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-md border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Clear
              </button>
              <button
                onClick={handleNext}
                className="ml-auto inline-flex items-center gap-1 px-3 py-2 rounded-md border border-[var(--border-strong)] text-xs font-medium hover:bg-[var(--bg-tertiary)]"
              >
                <span>Next Question</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {submitted && (
              <div
                className={`p-4 rounded-md border text-sm space-y-2 ${
                  submitted.isCorrect
                    ? 'border-emerald-500/30 bg-emerald-500/5'
                    : 'border-red-500/30 bg-red-500/5'
                }`}
              >
                <div className="flex items-center gap-2 font-medium">
                  {submitted.isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                      <span className="text-[var(--success)]">Correct output!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-[var(--error)]" />
                      <span className="text-[var(--error)]">Not quite right.</span>
                    </>
                  )}
                </div>

                {!submitted.isCorrect && (
                  <div className="font-mono text-xs space-y-1 pt-1">
                    <div className="text-[var(--text-muted)]">Line-by-line comparison:</div>
                    {submitted.expectedLines.map((expLine, idx) => {
                      const actLine = submitted.actualLines[idx] ?? '(missing)';
                      const match = expLine === actLine;
                      return (
                        <div key={idx} className={match ? 'text-[var(--success)]' : 'text-[var(--error)]'}>
                          Line {idx + 1}: expected {JSON.stringify(expLine)} | got {JSON.stringify(actLine)}
                        </div>
                      );
                    })}
                  </div>
                )}

                <p className="text-xs text-[var(--text-secondary)] pt-1 leading-relaxed">
                  <strong className="text-[var(--text-primary)]">Explanation:</strong> {current.explanation}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
