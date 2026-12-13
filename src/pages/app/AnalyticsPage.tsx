import React from 'react';
import { useProgress } from '../../context/ProgressContext';
import { TOPICS } from '../../data/topics';

export const AnalyticsPage: React.FC = () => {
  const { progress } = useProgress();

  const totalAttempted = Object.values(progress.topicStats).reduce((s, t) => s + t.attempted, 0);
  const totalCorrect = Object.values(progress.topicStats).reduce((s, t) => s + t.correct, 0);
  const overallAccuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Performance Analytics</h1>
        <p className="text-xs text-[var(--text-secondary)]">
          Topic-wise accuracy and practical examination history.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <div className="text-xs text-[var(--text-muted)]">Overall Accuracy</div>
          <div className="text-2xl font-bold font-mono mt-1">{overallAccuracy}%</div>
        </div>
        <div className="p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <div className="text-xs text-[var(--text-muted)]">Questions Attempted</div>
          <div className="text-2xl font-bold font-mono mt-1">{totalAttempted}</div>
        </div>
        <div className="p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <div className="text-xs text-[var(--text-muted)]">Exams Completed</div>
          <div className="text-2xl font-bold font-mono mt-1">{progress.examAttempts.length}</div>
        </div>
      </div>

      <div className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] space-y-3">
        <h2 className="text-sm font-semibold">Topic Mastery</h2>
        <div className="space-y-2.5">
          {TOPICS.map((t) => {
            const stat = progress.topicStats[t.id] || { attempted: 0, correct: 0 };
            const pct = stat.attempted > 0 ? Math.round((stat.correct / stat.attempted) * 100) : 0;
            return (
              <div key={t.id} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>{t.title}</span>
                  <span className="font-mono text-[var(--text-muted)]">
                    {stat.attempted > 0 ? `${pct}% (${stat.correct}/${stat.attempted})` : 'No attempts'}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[var(--bg-tertiary)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--accent-primary)] transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] space-y-3">
        <h2 className="text-sm font-semibold">Recent Practical Exams</h2>
        {progress.examAttempts.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)]">No practical exams completed yet.</p>
        ) : (
          <div className="space-y-2">
            {progress.examAttempts.map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between p-3 rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-xs"
              >
                <div>
                  <div className="font-medium">{a.examTitle}</div>
                  <div className="text-[var(--text-muted)]">{new Date(a.date).toLocaleDateString()}</div>
                </div>
                <div className="font-mono font-semibold text-[var(--accent-primary)]">
                  {a.score} / {a.maxScore}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
