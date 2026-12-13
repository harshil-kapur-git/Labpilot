import React, { useMemo, useState } from 'react';
import { ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { VIVA_QUESTIONS } from '../../data/vivaQuestions';
import { TOPIC_MAP, TOPICS } from '../../data/topics';
import { useProgress } from '../../context/ProgressContext';
import type { TopicId } from '../../types';

export function evaluateVivaAnswer(
  answer: string,
  requiredKeywords: string[],
  optionalKeywords: string[]
) {
  const lower = answer.toLowerCase();
  const matchedRequired = requiredKeywords.filter((k) => lower.includes(k.toLowerCase()));
  const missingRequired = requiredKeywords.filter((k) => !lower.includes(k.toLowerCase()));
  const matchedOptional = optionalKeywords.filter((k) => lower.includes(k.toLowerCase()));

  const reqScore = requiredKeywords.length > 0 ? matchedRequired.length / requiredKeywords.length : 1;
  const optBonus = optionalKeywords.length > 0 ? (matchedOptional.length / optionalKeywords.length) * 0.2 : 0;
  const scoreRatio = Math.min(1, reqScore * 0.8 + optBonus);

  return {
    matchedRequired,
    missingRequired,
    matchedOptional,
    scoreRatio,
  };
}

export const VivaPage: React.FC = () => {
  const { progress, recordVivaPractised } = useProgress();
  const [topicFilter, setTopicFilter] = useState<TopicId | 'all'>('all');
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [evaluation, setEvaluation] = useState<ReturnType<typeof evaluateVivaAnswer> | null>(null);

  const filtered = useMemo(() => {
    return VIVA_QUESTIONS.filter((q) => topicFilter === 'all' || q.topic === topicFilter);
  }, [topicFilter]);

  const current = filtered[index % Math.max(filtered.length, 1)];

  const handleEvaluate = () => {
    if (!current) return;
    const res = evaluateVivaAnswer(answer, current.requiredKeywords, current.optionalKeywords);
    setEvaluation(res);
    recordVivaPractised(current.id, current.topic, res.scoreRatio);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % filtered.length);
    setAnswer('');
    setEvaluation(null);
  };

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Viva Practice Examiner</h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Practised {progress.practisedViva.length} of {VIVA_QUESTIONS.length} viva questions · Deterministic rubric engine
          </p>
        </div>

        <select
          aria-label="Filter viva by topic"
          value={topicFilter}
          onChange={(e) => {
            setTopicFilter(e.target.value as TopicId | 'all');
            setIndex(0);
            setAnswer('');
            setEvaluation(null);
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
      </div>

      {current && (
        <div className="border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-secondary)] p-5 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[var(--accent-primary)]">
                Q{index + 1} / {filtered.length}
              </span>
              <span className="px-2 py-0.5 rounded bg-[var(--bg-tertiary)] text-[var(--text-secondary)]">
                {TOPIC_MAP[current.topic]?.shortTitle}
              </span>
              <span className="px-2 py-0.5 rounded bg-[var(--bg-tertiary)] text-[var(--text-secondary)] capitalize">
                {current.difficulty}
              </span>
            </div>
          </div>

          <h2 className="text-base font-medium leading-relaxed">{current.question}</h2>

          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
              Your Explanation
            </label>
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              rows={4}
              placeholder="Explain the concept clearly in your own words..."
              className="w-full p-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-sm"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleEvaluate}
              disabled={!answer.trim()}
              className="px-4 py-2 rounded-md bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] disabled:opacity-50 text-white text-xs font-medium"
            >
              Evaluate Answer
            </button>
            <button
              onClick={handleNext}
              className="ml-auto inline-flex items-center gap-1 px-3 py-2 rounded-md border border-[var(--border-strong)] text-xs font-medium hover:bg-[var(--bg-tertiary)]"
            >
              <span>Next Question</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {evaluation && (
            <div className="p-4 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold flex items-center gap-1.5">
                  {evaluation.scoreRatio >= 0.6 ? (
                    <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-[var(--warning)]" />
                  )}
                  Rubric Coverage: {Math.round(evaluation.scoreRatio * 100)}%
                </span>
              </div>

              {evaluation.missingRequired.length > 0 && (
                <div>
                  <span className="text-[var(--text-muted)]">Missing key concepts: </span>
                  <span className="text-[var(--warning)] font-mono">
                    {evaluation.missingRequired.join(', ')}
                  </span>
                </div>
              )}

              <div>
                <div className="font-semibold text-[var(--text-primary)] mb-1">Model Answer:</div>
                <p className="text-[var(--text-secondary)] leading-relaxed">{current.modelAnswer}</p>
              </div>

              <div className="pt-2 border-t border-[var(--border-subtle)]">
                <span className="font-semibold text-[var(--accent-primary)]">Follow-up: </span>
                <span className="text-[var(--text-secondary)]">{current.followUpQuestion}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
