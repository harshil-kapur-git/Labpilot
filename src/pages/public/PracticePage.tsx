import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { TOPICS } from '../../data/topics';

export const PracticePage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Python Practice — Output Prediction, Debugging & Lab Experiments | LabPilot"
        description="Free interactive Python practice: 50+ output prediction exercises, 30+ debugging challenges, and 12 structured laboratory experiments."
        canonicalPath="/practice"
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
        <h1 className="text-3xl font-bold tracking-tight mb-3">Python Practical Practice</h1>
        <p className="text-[var(--text-secondary)] mb-8">
          Choose a practice mode below. No account required — your progress is saved locally in your browser.
        </p>

        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          <Link to="/app/predict" className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-primary)] transition-colors">
            <div className="font-mono text-xs text-[var(--accent-primary)] mb-1">50+ QUESTIONS</div>
            <h2 className="font-semibold mb-1">Output Prediction</h2>
            <p className="text-sm text-[var(--text-secondary)]">Predict exact stdout and trace line-by-line execution.</p>
          </Link>
          <Link to="/app/debug" className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-primary)] transition-colors">
            <div className="font-mono text-xs text-[var(--accent-primary)] mb-1">30+ CHALLENGES</div>
            <h2 className="font-semibold mb-1">Debugging Laboratory</h2>
            <p className="text-sm text-[var(--text-secondary)]">Fix syntax, runtime, and logical bugs against test cases.</p>
          </Link>
          <Link to="/app/paths" className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-primary)] transition-colors">
            <div className="font-mono text-xs text-[var(--accent-primary)] mb-1">12 MODULES</div>
            <h2 className="font-semibold mb-1">Lab Experiments</h2>
            <p className="text-sm text-[var(--text-secondary)]">Complete guided university-style Python lab experiments.</p>
          </Link>
        </div>

        <h2 className="text-xl font-semibold mb-4">Curriculum Topics</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {TOPICS.map((t) => (
            <div key={t.id} className="p-4 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
              <div className="font-mono text-xs text-[var(--text-muted)] mb-1">Module {String(t.number).padStart(2, '0')}</div>
              <div className="font-medium text-sm mb-1">{t.title}</div>
              <p className="text-xs text-[var(--text-secondary)]">{t.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
