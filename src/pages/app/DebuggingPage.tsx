import React, { useState } from 'react';
import { Play, CheckCircle2, XCircle, Lightbulb, RotateCcw, Loader2 } from 'lucide-react';
import { DEBUGGING_CHALLENGES } from '../../data/debuggingChallenges';
import { TOPIC_MAP } from '../../data/topics';
import { CodeEditor } from '../../components/CodeEditor';
import { runTestCases, type TestCaseResult } from '../../services/pyodideService';
import { useProgress } from '../../context/ProgressContext';

export const DebuggingPage: React.FC = () => {
  const { progress, recordDebuggingSolved } = useProgress();
  const [selectedId, setSelectedId] = useState(DEBUGGING_CHALLENGES[0].id);
  const challenge = DEBUGGING_CHALLENGES.find((c) => c.id === selectedId) || DEBUGGING_CHALLENGES[0];

  const [code, setCode] = useState(challenge.buggyCode);
  const [hintIndex, setHintIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<TestCaseResult[] | null>(null);

  const selectChallenge = (id: string) => {
    const found = DEBUGGING_CHALLENGES.find((c) => c.id === id);
    if (!found) return;
    setSelectedId(id);
    setCode(found.buggyCode);
    setHintIndex(0);
    setResults(null);
  };

  const handleRunTests = async () => {
    setRunning(true);
    const res = await runTestCases(code, challenge.testCases);
    setResults(res);
    setRunning(false);
    if (res.every((r) => r.passed)) {
      recordDebuggingSolved(challenge.id, challenge.topic);
    }
  };

  const allPassed = results !== null && results.every((r) => r.passed);

  return (
    <div className="grid lg:grid-cols-12 gap-5">
      {/* Challenge list */}
      <div className="lg:col-span-4 border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-secondary)] p-3 max-h-[75vh] overflow-y-auto space-y-1.5">
        <div className="px-2 py-1 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
          Debugging Challenges ({progress.solvedDebugging.length}/{DEBUGGING_CHALLENGES.length})
        </div>
        {DEBUGGING_CHALLENGES.map((c, idx) => {
          const solved = progress.solvedDebugging.includes(c.id);
          const active = c.id === challenge.id;
          return (
            <button
              key={c.id}
              onClick={() => selectChallenge(c.id)}
              className={`w-full text-left px-3 py-2 rounded-md text-xs transition-colors flex items-center justify-between gap-2 ${
                active
                  ? 'bg-[var(--accent-subtle)] text-[var(--accent-primary)] font-medium'
                  : 'hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'
              }`}
            >
              <span className="truncate">
                {idx + 1}. {c.title}
              </span>
              {solved && <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success)] shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Workspace */}
      <div className="lg:col-span-8 space-y-4">
        <div className="border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-secondary)] p-4">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded bg-[var(--bg-tertiary)] text-xs font-mono uppercase">
              {challenge.errorType}
            </span>
            <span className="px-2 py-0.5 rounded bg-[var(--bg-tertiary)] text-xs">
              {TOPIC_MAP[challenge.topic]?.shortTitle}
            </span>
            <span className="px-2 py-0.5 rounded bg-[var(--bg-tertiary)] text-xs capitalize">
              {challenge.difficulty}
            </span>
          </div>
          <h1 className="text-lg font-semibold mb-1">{challenge.title}</h1>
          <p className="text-sm text-[var(--text-secondary)]">{challenge.description}</p>
        </div>

        <CodeEditor value={code} onChange={setCode} height="300px" />

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleRunTests}
            disabled={running}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] disabled:opacity-50 text-white text-xs font-medium"
          >
            {running ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
            <span>{running ? 'Running Tests...' : 'Run & Verify'}</span>
          </button>

          <button
            onClick={() => setHintIndex((prev) => Math.min(prev + 1, challenge.hints.length))}
            disabled={hintIndex >= challenge.hints.length}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-50"
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
            <span>Show Hint ({hintIndex}/{challenge.hints.length})</span>
          </button>

          <button
            onClick={() => {
              setCode(challenge.buggyCode);
              setResults(null);
            }}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-md border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>

        {hintIndex > 0 && (
          <div className="p-3 rounded-md border border-amber-500/30 bg-amber-500/5 text-xs space-y-1">
            {challenge.hints.slice(0, hintIndex).map((h, i) => (
              <div key={i}>
                <strong>Hint {i + 1}:</strong> {h}
              </div>
            ))}
          </div>
        )}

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
                    Test Case {i + 1} {r.isHidden ? '(Hidden)' : ''}
                  </span>
                  <span>{r.passed ? 'PASS' : 'FAIL'}</span>
                </div>
                {!r.passed && !r.isHidden && (
                  <div className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
                    <div>Expected: {JSON.stringify(r.expectedOutput)}</div>
                    <div>Actual: {JSON.stringify(r.actualOutput.trim())}</div>
                    {r.error && <div className="text-[var(--error)] mt-1">{r.error}</div>}
                  </div>
                )}
              </div>
            ))}

            {allPassed && (
              <div className="p-4 rounded-md border border-emerald-500/30 bg-emerald-500/5 text-xs space-y-1">
                <div className="font-semibold text-[var(--success)]">All test cases passed!</div>
                <p className="text-[var(--text-secondary)]">{challenge.explanation}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
