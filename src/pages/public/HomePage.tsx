import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Terminal, Eye, Bug, Timer, MessageSquare, BarChart3, ShieldCheck } from 'lucide-react';
import { SEOHead } from '../../components/SEOHead';

const FEATURES = [
  {
    icon: Terminal,
    title: 'Browser Python Laboratory',
    description: 'Write and execute Python 3 directly in your browser using WebAssembly (Pyodide) with standard input, test cases, and execution timeouts.',
    to: '/app/lab',
  },
  {
    icon: Eye,
    title: 'Output Prediction Engine',
    description: 'Train your mental execution model with 50+ verified output-prediction exercises across loops, functions, slicing, and OOP.',
    to: '/app/predict',
  },
  {
    icon: Bug,
    title: 'Debugging Laboratory',
    description: 'Diagnose and fix 30+ broken programs containing syntax, runtime, and logical bugs with progressive hints and hidden test cases.',
    to: '/app/debug',
  },
  {
    icon: Timer,
    title: 'Practical Exam Simulator',
    description: 'Complete timed practical examinations combining output prediction, live coding, debugging, and viva questions with instant analysis.',
    to: '/app/exam',
  },
  {
    icon: MessageSquare,
    title: 'Viva Practice Examiner',
    description: 'Answer oral-style viva questions against a deterministic concept rubric that highlights missing key terms and provides model answers.',
    to: '/app/viva',
  },
  {
    icon: BarChart3,
    title: 'Weakness-Driven Analytics',
    description: 'Track accuracy per topic, identify weak areas automatically, and follow targeted recommendations before your lab exam.',
    to: '/app/analytics',
  },
];

export const HomePage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="LabPilot — Don't just learn to code. Prove you can do it."
        description="Free-first global programming laboratory and practical examination platform for university students studying introductory Python."
        canonicalPath="/"
      />

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs text-[var(--text-secondary)] mb-6">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            <span>Free-first · Runs locally in your browser · No registration required</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.12] mb-5">
            Don&apos;t just learn to code.
            <br />
            <span className="text-[var(--accent-primary)]">Prove you can do it.</span>
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-8 max-w-2xl">
            LabPilot is a practical programming laboratory and examination simulator built for university students.
            Practise lab experiments, predict program outputs, debug broken code, answer viva questions, and take timed practical exams.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/app"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium transition-colors"
            >
              <span>Launch Python Lab</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/app/exam"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)] text-sm font-medium transition-colors"
            >
              <span>Try Practical Exam</span>
            </Link>
          </div>
        </div>

        {/* Minimal code preview */}
        <div className="mt-14 border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-secondary)] overflow-hidden">
          <div className="px-4 py-2.5 border-b border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-muted)] font-mono">
            <span>lab_exam_01.py — Python 3.12 (Pyodide WebAssembly)</span>
            <span>Guest Mode Active</span>
          </div>
          <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]">
            <pre className="p-4 text-xs sm:text-sm font-mono overflow-x-auto text-[var(--text-primary)] leading-relaxed">
{`def analyze_scores(scores):
    if not scores:
        return 0, 0
    avg = sum(scores) / len(scores)
    passed = [s for s in scores if s >= 50]
    return round(avg, 2), len(passed)

print(analyze_scores([72, 45, 88, 91, 39]))`}
            </pre>
            <div className="p-4 bg-[var(--bg-primary)]/50 font-mono text-xs sm:text-sm space-y-2">
              <div className="text-[var(--text-muted)]"># Standard Output</div>
              <div className="text-[var(--success)]">(67.0, 3)</div>
              <div className="pt-3 text-[var(--text-muted)]"># Viva Check</div>
              <div className="text-[var(--text-secondary)]">
                Why does <code className="text-[var(--text-primary)]">if not scores:</code> prevent a ZeroDivisionError?
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-[var(--border-subtle)]">
        <div className="mb-10">
          <h2 className="text-2xl font-semibold tracking-tight mb-2">Built for practical competence</h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Every tool in LabPilot mirrors what university lab assessments actually test.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <Link
                key={f.title}
                to={f.to}
                className="group p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--border-strong)] transition-colors"
              >
                <Icon className="w-5 h-5 text-[var(--accent-primary)] mb-3" />
                <h3 className="font-medium text-base mb-1.5 group-hover:text-[var(--accent-primary)] transition-colors">
                  {f.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{f.description}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
};
