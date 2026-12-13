import React, { useState } from 'react';
import { CheckCircle2, XCircle, Play, Loader2, RotateCcw } from 'lucide-react';
import { EXPERIMENTS } from '../../data/experiments';
import { CodeEditor } from '../../components/CodeEditor';
import { runTestCases, type TestCaseResult } from '../../services/pyodideService';
import { useProgress } from '../../context/ProgressContext';

export const LearningPathsPage: React.FC = () => {
  const { progress, recordExperimentCompleted } = useProgress();
  const [selectedId, setSelectedId] = useState(EXPERIMENTS[0].id);
  const exp = EXPERIMENTS.find((e) => e.id === selectedId) || EXPERIMENTS[0];

  const [code, setCode] = useState(exp.starterCode);
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<TestCaseResult[] | null>(null);
  const [tab, setTab] = useState<'problem' | 'theory' | 'sample'>('problem');

  const selectExp = (id: string) => {
    const found = EXPERIMENTS.find((e) => e.id === id);
    if (!found) return;
    setSelectedId(id);
    setCode(found.starterCode);
    setResults(null);
    setTab('problem');
  };

  const handleRunTests = async () => {
    setRunning(true);
    const res = await runTestCases(code, exp.testCases);
    setResults(res);
    setRunning(false);
    if (res.every((r) => r.passed)) {
      recordExperimentCompleted(exp.id, exp.topic);
    }
  };

  return (
    <div className="grid lg:grid-cols-12 gap-5">
      {/* Module List */}
      <div className="lg:col-span-4 border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-secondary)] p-3 max-h-[78vh] overflow-y-auto space-y-1">
        <div className="px-2 py-1 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
          Lab Experiments ({progress.completedExperiments.length}/{EXPERIMENTS.length})
        </div>
        {EXPERIMENTS.map((e) => {
          const done = progress.completedExperiments.includes(e.id);
          const active = e.id === exp.id;
          return (
            <button
              key={e.id}
              onClick={() => selectExp(e.id)}
              className={`w-full text-left px-3 py-2 rounded-md text-xs transition-colors flex items-center justify-between gap-2 ${
                active
                  ? 'bg-[var(--accent-subtle)] text-[var(--accent-primary)] font-medium'
                  : 'hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'
              }`}
            >
              <span className="truncate">
                Exp {String(e.number).padStart(2, '0')}: {e.title}
              </span>
              {done && <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success)] shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Experiment Workspace */}
      <div className="lg:col-span-8 space-y-4">
        <div className="border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-secondary)] p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="font-mono text-xs text-[var(--accent-primary)]">
              EXPERIMENT {String(exp.number).padStart(2, '0')}
            </span>
            <div className="flex gap-1">
              {(['problem', 'theory', 'sample'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-2.5 py-1 rounded text-xs capitalize transition-colors ${
                    tab === t
                      ? 'bg-[var(--accent-subtle)] text-[var(--accent-primary)] font-medium'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <h1 className="text-lg font-semibold mb-2">{exp.title}</h1>

          {tab === 'problem' && (
            <div className="space-y-2 text-sm text-[var(--text-secondary)]">
              <p>
                <strong className="text-[var(--text-primary)]">Objective:</strong> {exp.objective}
              </p>
              <p>
                <strong className="text-[var(--text-primary)]">Problem:</strong> {exp.problemStatement}
              </p>
            </div>
          )}

          {tab === 'theory' && (
            <div className="space-y-3 text-xs text-[var(--text-secondary)]">
              <p className="leading-relaxed">{exp.theory}</p>
              <div>
                <div className="font-semibold text-[var(--text-primary)] mb-1">Algorithm:</div>
                <ol className="list-decimal list-inside space-y-1">
                  {exp.algorithm.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
              <div>
                <div className="font-semibold text-[var(--text-primary)] mb-1">Common Mistakes:</div>
                <ul className="list-disc list-inside space-y-1">
                  {exp.commonMistakes.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {tab === 'sample' && (
            <div className="space-y-2">
              <pre className="p-3 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)] font-mono text-xs overflow-x-auto">
                {exp.sampleProgram}
              </pre>
              <div className="text-xs text-[var(--text-muted)] font-mono">
                Expected Output: {exp.expectedOutput}
              </div>
            </div>
          )}
        </div>

        <CodeEditor value={code} onChange={setCode} height="280px" />

        <div className="flex items-center gap-2">
          <button
            onClick={handleRunTests}
            disabled={running}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] disabled:opacity-50 text-white text-xs font-medium"
          >
            {running ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
            <span>{running ? 'Running...' : 'Run & Submit Experiment'}</span>
          </button>
          <button
            onClick={() => {
              setCode(exp.starterCode);
              setResults(null);
            }}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-md border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>

        {results && (
          <div className="space-y-2">
            {results.map((r, i) => (
              <div
                key={r.testCaseId}
                className={`p-3 rounded-md border text-xs ${
                  r.passed ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-red-500/30 bg-red-500/5'
                }`}
              >
                <div className="flex items-center justify-between font-medium">
                  <span className="flex items-center gap-1.5">
                    {r.passed ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success)]" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 text-[var(--error)]" />
                    )}
                    Test {i + 1} {r.isHidden ? '(Hidden)' : ''}
                  </span>
                  <span>{r.passed ? 'PASS' : 'FAIL'}</span>
                </div>
                {!r.passed && !r.isHidden && (
                  <div className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
                    <div>Expected: {JSON.stringify(r.expectedOutput)}</div>
                    <div>Actual: {JSON.stringify(r.actualOutput.trim())}</div>
                    {r.error && <div className="text-[var(--error)]">{r.error}</div>}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
