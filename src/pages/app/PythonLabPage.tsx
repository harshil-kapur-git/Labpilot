import React, { useState } from 'react';
import { Play, RotateCcw, Trash2, Info, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { CodeEditor } from '../../components/CodeEditor';
import { runPythonCode, runTestCases, type ExecutionResult, type TestCaseResult } from '../../services/pyodideService';
import type { TestCase } from '../../types';

interface LabExample {
  id: string;
  title: string;
  code: string;
  stdin: string;
  testCases: TestCase[];
}

const LAB_EXAMPLES: LabExample[] = [
  {
    id: 'factorial',
    title: 'Factorial with Input',
    code: `n = int(input())
result = 1
for i in range(2, n + 1):
    result *= i
print(result)`,
    stdin: '5',
    testCases: [
      { id: 'tc1', input: '5', expectedOutput: '120', description: 'n = 5' },
      { id: 'tc2', input: '0', expectedOutput: '1', description: 'n = 0' },
      { id: 'tc3', input: '6', expectedOutput: '720', description: 'n = 6' },
    ],
  },
  {
    id: 'palindrome',
    title: 'Palindrome Checker',
    code: `text = input().strip().lower()
print("Palindrome" if text == text[::-1] else "Not Palindrome")`,
    stdin: 'Racecar',
    testCases: [
      { id: 'tc1', input: 'Racecar', expectedOutput: 'Palindrome', description: 'Case-insensitive palindrome' },
      { id: 'tc2', input: 'Python', expectedOutput: 'Not Palindrome', description: 'Non-palindrome' },
    ],
  },
  {
    id: 'oop-student',
    title: 'OOP Student Grade',
    code: `class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def average(self):
        return round(sum(self.marks) / len(self.marks), 2)

s = Student("Alex", [85, 90, 78])
print(f"{s.name}: {s.average()}")`,
    stdin: '',
    testCases: [
      { id: 'tc1', input: '', expectedOutput: 'Alex: 84.33', description: 'Default student average' },
    ],
  },
];

export const PythonLabPage: React.FC = () => {
  const [selectedExample, setSelectedExample] = useState<LabExample>(LAB_EXAMPLES[0]);
  const [code, setCode] = useState(LAB_EXAMPLES[0].code);
  const [stdin, setStdin] = useState(LAB_EXAMPLES[0].stdin);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [testResults, setTestResults] = useState<TestCaseResult[] | null>(null);

  const handleSelectExample = (ex: LabExample) => {
    setSelectedExample(ex);
    setCode(ex.code);
    setStdin(ex.stdin);
    setResult(null);
    setTestResults(null);
  };

  const handleRun = async () => {
    setRunning(true);
    setTestResults(null);
    const res = await runPythonCode(code, stdin, 5000);
    setResult(res);
    setRunning(false);
  };

  const handleRunTests = async () => {
    setRunning(true);
    const res = await runTestCases(code, selectedExample.testCases);
    setTestResults(res);
    setRunning(false);
  };

  const handleReset = () => {
    setCode(selectedExample.code);
    setStdin(selectedExample.stdin);
    setResult(null);
    setTestResults(null);
  };

  const handleClear = () => {
    setResult(null);
    setTestResults(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Python Laboratory</h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Local Python 3 execution via Pyodide WebAssembly. Code never leaves your browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Select example"
            value={selectedExample.id}
            onChange={(e) => {
              const found = LAB_EXAMPLES.find((x) => x.id === e.target.value);
              if (found) handleSelectExample(found);
            }}
            className="px-3 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs"
          >
            {LAB_EXAMPLES.map((ex) => (
              <option key={ex.id} value={ex.id}>
                Example: {ex.title}
              </option>
            ))}
          </select>

          <button
            onClick={handleRun}
            disabled={running}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] disabled:opacity-50 text-white text-xs font-medium transition-colors"
          >
            {running ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
            <span>{running ? 'Running...' : 'Run Code'}</span>
          </button>

          <button
            onClick={handleRunTests}
            disabled={running}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)] text-xs font-medium transition-colors"
          >
            <span>Run Tests</span>
          </button>

          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs"
            title="Reset code"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <button
            onClick={handleClear}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs"
            title="Clear output"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <CodeEditor value={code} onChange={setCode} height="420px" />
        </div>

        <div className="space-y-4">
          <div className="border border-[var(--border-subtle)] rounded-md bg-[var(--bg-secondary)] p-3">
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
              Standard Input (stdin — one line per input() call)
            </label>
            <textarea
              value={stdin}
              onChange={(e) => setStdin(e.target.value)}
              rows={3}
              placeholder="Enter input lines..."
              className="w-full p-2 rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] font-mono text-xs"
            />
          </div>

          <div className="border border-[var(--border-subtle)] rounded-md bg-[var(--bg-secondary)] p-3 min-h-[200px] flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-[var(--text-secondary)]">Execution Output</span>
              {result && (
                <span
                  className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                    result.status === 'success'
                      ? 'bg-emerald-500/10 text-[var(--success)]'
                      : 'bg-red-500/10 text-[var(--error)]'
                  }`}
                >
                  {result.status.toUpperCase()} · {result.executionTimeMs}ms
                </span>
              )}
            </div>

            {!result && !testResults && (
              <div className="flex-1 flex items-center justify-center text-xs text-[var(--text-muted)]">
                Click Run Code or Run Tests to execute.
              </div>
            )}

            {result && (
              <div className="space-y-2 font-mono text-xs overflow-auto max-h-[240px]">
                {result.stdout && (
                  <pre className="whitespace-pre-wrap text-[var(--text-primary)]">{result.stdout}</pre>
                )}
                {result.error && (
                  <pre className="whitespace-pre-wrap text-[var(--error)] bg-red-500/5 p-2 rounded border border-red-500/20">
                    {result.error}
                  </pre>
                )}
                {!result.stdout && !result.error && (
                  <span className="text-[var(--text-muted)]">(Program exited with no output)</span>
                )}
              </div>
            )}

            {testResults && (
              <div className="space-y-2 overflow-auto max-h-[240px]">
                {testResults.map((tr, idx) => (
                  <div
                    key={tr.testCaseId}
                    className={`p-2 rounded border text-xs ${
                      tr.passed
                        ? 'border-emerald-500/30 bg-emerald-500/5'
                        : 'border-red-500/30 bg-red-500/5'
                    }`}
                  >
                    <div className="flex items-center justify-between font-medium">
                      <span className="flex items-center gap-1.5">
                        {tr.passed ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success)]" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5 text-[var(--error)]" />
                        )}
                        Test {idx + 1} {tr.description ? `(${tr.description})` : ''}
                      </span>
                      <span>{tr.passed ? 'PASS' : 'FAIL'}</span>
                    </div>
                    {!tr.passed && (
                      <div className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
                        <div>Expected: {JSON.stringify(tr.expectedOutput)}</div>
                        <div>Actual: {JSON.stringify(tr.actualOutput.trim())}</div>
                        {tr.error && <div className="text-[var(--error)]">{tr.error}</div>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-start gap-2.5 p-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs text-[var(--text-secondary)]">
        <Info className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
        <div>
          <strong className="text-[var(--text-primary)]">Browser Execution Limitations:</strong>{' '}
          Python runs locally in WebAssembly (Pyodide). Execution is capped at 5 seconds to prevent infinite loops from freezing your tab.
          Interactive terminal prompts are replaced by the Standard Input panel, and OS-level networking or hardware libraries are unavailable.
        </div>
      </div>
    </div>
  );
};
