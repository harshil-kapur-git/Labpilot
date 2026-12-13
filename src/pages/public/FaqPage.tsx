import React from 'react';
import { SEOHead } from '../../components/SEOHead';

const FAQS = [
  {
    q: 'Do I need to create an account to use LabPilot?',
    a: 'No. Guest mode is enabled by default. Your progress, streaks, and exam scores are saved locally in your browser.',
  },
  {
    q: 'How does Python run without a server?',
    a: 'LabPilot uses Pyodide, a port of CPython to WebAssembly, to execute Python 3 directly inside your browser tab. Your code is never sent to an external server.',
  },
  {
    q: 'Are there any limitations to browser-based Python?',
    a: 'Yes. Standard input (input()) reads from the Input panel rather than an interactive terminal, execution is capped at 5 seconds to prevent infinite loops from freezing your tab, and OS-level networking or hardware libraries are not available.',
  },
  {
    q: 'Is LabPilot free?',
    a: 'Yes. All core learning features, including the Python laboratory, 50+ output predictions, 30+ debugging challenges, 12 experiments, 50+ viva questions, and practical exams are free.',
  },
];

export const FaqPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Frequently Asked Questions — LabPilot"
        description="Answers to common questions about LabPilot, browser Python execution, guest mode, and practical exam preparation."
        canonicalPath="/faq"
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
        <h1 className="text-3xl font-bold tracking-tight mb-8">Frequently Asked Questions</h1>
        <div className="space-y-4">
          {FAQS.map((item) => (
            <div key={item.q} className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
              <h2 className="font-semibold text-base mb-1.5">{item.q}</h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
