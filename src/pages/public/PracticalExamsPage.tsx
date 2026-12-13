import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { ArrowRight } from 'lucide-react';

export const PracticalExamsPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Python Practical Examination Simulator | LabPilot"
        description="Simulate timed university Python practical exams with output prediction, live coding, debugging, and viva questions."
        canonicalPath="/practical-examinations"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
        <h1 className="text-3xl font-bold tracking-tight mb-3">Practical Examination Simulator</h1>
        <p className="text-[var(--text-secondary)] mb-8">
          Prepare for real university lab assessments under timed conditions with automatic evaluation and weak-topic diagnostics.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
            <h2 className="font-semibold mb-2">What is tested</h2>
            <ul className="text-sm text-[var(--text-secondary)] space-y-1.5 list-disc list-inside">
              <li>Output prediction without running code</li>
              <li>Writing complete Python programs from scratch</li>
              <li>Debugging broken code under time pressure</li>
              <li>Short viva and concept explanations</li>
            </ul>
          </div>
          <div className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
            <h2 className="font-semibold mb-2">Simulator features</h2>
            <ul className="text-sm text-[var(--text-secondary)] space-y-1.5 list-disc list-inside">
              <li>Configurable duration, difficulty, and topics</li>
              <li>Countdown timer with autosaved answers</li>
              <li>Deterministic test-case and rubric grading</li>
              <li>Post-exam weak-topic breakdown</li>
            </ul>
          </div>
        </div>

        <Link
          to="/app/exam"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--accent-primary)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors"
        >
          <span>Open Exam Simulator</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </>
  );
};
