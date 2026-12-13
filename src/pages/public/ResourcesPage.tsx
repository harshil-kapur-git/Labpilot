import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';

const GUIDES = [
  {
    title: 'Python Viva Questions & Answers Guide',
    desc: '50 curated viva questions covering mutability, scope, exceptions, file modes, and OOP.',
    to: '/app/viva',
  },
  {
    title: 'Browser Python Execution Limitations',
    desc: 'Understand how Pyodide WebAssembly runs Python locally, including stdin handling and 5-second execution timeouts.',
    to: '/app/lab',
  },
  {
    title: 'Common Python Practical Exam Mistakes',
    desc: 'Off-by-one range() errors, mutable default arguments, and integer division vs float division.',
    to: '/app/debug',
  },
];

export const ResourcesPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Learning Resources — Python Practical Guides | LabPilot"
        description="Free study guides for Python practical examinations, viva preparation, and common debugging mistakes."
        canonicalPath="/resources"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
        <h1 className="text-3xl font-bold tracking-tight mb-3">Learning Resources</h1>
        <p className="text-[var(--text-secondary)] mb-8">
          Focused reference guides for introductory Python laboratory courses.
        </p>

        <div className="space-y-4">
          {GUIDES.map((g) => (
            <Link
              key={g.title}
              to={g.to}
              className="block p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-primary)] transition-colors"
            >
              <h2 className="font-semibold text-base mb-1">{g.title}</h2>
              <p className="text-sm text-[var(--text-secondary)]">{g.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};
