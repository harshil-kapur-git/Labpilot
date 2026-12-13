import React from 'react';
import { SEOHead } from '../../components/SEOHead';

export const AboutPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="About LabPilot — Global Programming Laboratory"
        description="LabPilot is a free-first educational platform built to help university students worldwide demonstrate practical Python competence."
        canonicalPath="/about"
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 space-y-5">
        <h1 className="text-3xl font-bold tracking-tight">About LabPilot</h1>
        <p className="text-[var(--text-secondary)] leading-relaxed">
          Most coding platforms focus on competitive algorithms. University practical examinations test something
          different: can you write clean, working programs under time pressure, predict what a snippet will output,
          debug a broken script, and explain your reasoning in a viva?
        </p>
        <p className="text-[var(--text-secondary)] leading-relaxed">
          LabPilot was designed for introductory Python students across universities worldwide. Everything runs
          locally in your browser using WebAssembly (Pyodide), keeping the core platform free, fast, and private.
        </p>
      </div>
    </>
  );
};
