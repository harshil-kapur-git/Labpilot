import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, CheckCircle2, Eye, Bug, Timer, AlertCircle } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { TOPIC_MAP } from '../../data/topics';
import type { TopicId } from '../../types';

export const DashboardPage: React.FC = () => {
  const { progress } = useProgress();

  // Find weakest topic with at least 1 attempt
  const topicEntries = Object.entries(progress.topicStats) as [TopicId, { attempted: number; correct: number }][];
  const attemptedTopics = topicEntries.filter(([, s]) => s.attempted > 0);
  const weakest = attemptedTopics.sort((a, b) => a[1].correct / a[1].attempted - b[1].correct / b[1].attempted)[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Welcome back, {progress.profile.name}
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          {progress.profile.isGuest
            ? 'Guest mode active — progress is saved locally in your browser.'
            : 'Your progress is saved locally.'}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-1">
            <span>Streak</span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold font-mono">{progress.streakDays}d</div>
        </div>

        <div className="p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-1">
            <span>Experiments</span>
            <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
          </div>
          <div className="text-2xl font-bold font-mono">{progress.completedExperiments.length} / 12</div>
        </div>

        <div className="p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-1">
            <span>Predictions</span>
            <Eye className="w-4 h-4 text-[var(--accent-primary)]" />
          </div>
          <div className="text-2xl font-bold font-mono">{progress.solvedPredictions.length} / 50</div>
        </div>

        <div className="p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-1">
            <span>Debugging</span>
            <Bug className="w-4 h-4 text-[var(--accent-primary)]" />
          </div>
          <div className="text-2xl font-bold font-mono">{progress.solvedDebugging.length} / 30</div>
        </div>
      </div>

      {/* Recommendation */}
      <div className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h2 className="font-semibold text-sm">
              {weakest
                ? `Weakness detected: ${TOPIC_MAP[weakest[0]]?.title} (${Math.round(
                    (weakest[1].correct / weakest[1].attempted) * 100
                  )}% accuracy)`
                : 'Recommended Starting Plan'}
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              {weakest
                ? 'Based on your recent attempts, focus on these targeted steps:'
                : 'Start building your practical exam readiness with these core steps:'}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                to="/app/paths"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[var(--bg-tertiary)] hover:bg-[var(--border-subtle)] text-xs font-medium"
              >
                <span>1. Review Lab Experiments</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
              <Link
                to="/app/predict"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[var(--bg-tertiary)] hover:bg-[var(--border-subtle)] text-xs font-medium"
              >
                <span>2. Practise Output Prediction</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
              <Link
                to="/app/debug"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[var(--bg-tertiary)] hover:bg-[var(--border-subtle)] text-xs font-medium"
              >
                <span>3. Solve Debugging Challenges</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
              <Link
                to="/app/exam"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[var(--accent-primary)] text-white text-xs font-medium"
              >
                <Timer className="w-3 h-3" />
                <span>4. Take Practical Exam</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
