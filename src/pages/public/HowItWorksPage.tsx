import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { ArrowRight } from 'lucide-react';

const STEPS = [
  { step: '01', title: 'Understand the concept', desc: 'Review concise theory, algorithm steps, and common pitfalls in the 12-module Python curriculum.' },
  { step: '02', title: 'Practise the experiment', desc: 'Write and run Python code directly in the browser-based laboratory against verified test cases.' },
  { step: '03', title: 'Predict program outputs', desc: 'Test your mental execution model on tricky expressions, loops, slicing, and mutability.' },
  { step: '04', title: 'Debug broken programs', desc: 'Fix syntax, runtime, and logical errors using progressive hints and hidden test cases.' },
  { step: '05', title: 'Answer viva questions', desc: 'Practise explaining your code clearly against a deterministic concept rubric.' },
  { step: '06', title: 'Take a timed practical exam', desc: 'Simulate exam conditions with a countdown timer, mixed question types, and weak-topic analysis.' },
];

export const HowItWorksPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="How It Works — LabPilot"
        description="Learn how LabPilot prepares university students for Python practical examinations through structured labs, output prediction, debugging, and viva practice."
        canonicalPath="/how-it-works"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
        <h1 className="text-3xl font-bold tracking-tight mb-3">How LabPilot Works</h1>
        <p className="text-[var(--text-secondary)] mb-10">
          A structured workflow designed around how university practical examinations are actually graded.
        </p>

        <div className="space-y-4">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="flex gap-4 p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
            >
              <span className="font-mono text-sm font-semibold text-[var(--accent-primary)] pt-0.5">{s.step}</span>
              <div>
                <h2 className="font-semibold text-base mb-1">{s.title}</h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            to="/app"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--accent-primary)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors"
          >
            <span>Start Practising Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </>
  );
};
