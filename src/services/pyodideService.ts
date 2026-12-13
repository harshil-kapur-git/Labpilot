import type { TestCase } from '../types';

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  error: string | null;
  executionTimeMs: number;
  status: 'success' | 'error' | 'timeout';
}

export interface TestCaseResult {
  testCaseId: string;
  passed: boolean;
  actualOutput: string;
  expectedOutput: string;
  error: string | null;
  isHidden?: boolean;
  description?: string;
}

declare global {
  interface Window {
    loadPyodide?: (config: { indexURL: string }) => Promise<any>;
  }
}

const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
let pyodideInstance: any = null;
let pyodideLoadingPromise: Promise<any> | null = null;

function loadPyodideScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.loadPyodide) {
      resolve();
      return;
    }
    const existing = document.querySelector('script[data-pyodide="true"]');
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => reject(new Error('Failed to load Pyodide script.')));
      return;
    }
    const script = document.createElement('script');
    script.src = `${PYODIDE_CDN}pyodide.js`;
    script.async = true;
    script.dataset.pyodide = 'true';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Pyodide from CDN. Check your internet connection.'));
    document.head.appendChild(script);
  });
}

export async function getPyodide(): Promise<any> {
  if (pyodideInstance) return pyodideInstance;
  if (pyodideLoadingPromise) return pyodideLoadingPromise;

  pyodideLoadingPromise = (async () => {
    await loadPyodideScript();
    if (!window.loadPyodide) {
      throw new Error('Pyodide loader unavailable.');
    }
    const py = await window.loadPyodide({ indexURL: PYODIDE_CDN });
    pyodideInstance = py;
    return py;
  })();

  try {
    return await pyodideLoadingPromise;
  } catch (err) {
    pyodideLoadingPromise = null;
    throw err;
  }
}

export function isPyodideReady(): boolean {
  return pyodideInstance !== null;
}

export async function runPythonCode(
  code: string,
  stdinText = '',
  timeoutMs = 5000
): Promise<ExecutionResult> {
  const start = performance.now();
  try {
    const py = await getPyodide();

    const inputLines = stdinText.replace(/\r\n/g, '\n').split('\n');
    const escapedLines = JSON.stringify(inputLines);
    const escapedCode = JSON.stringify(code);

    const runnerScript = `
import sys, io, builtins, json

_stdout_buf = io.StringIO()
_stderr_buf = io.StringIO()
_old_stdout = sys.stdout
_old_stderr = sys.stderr
_old_input = builtins.input

_input_lines = json.loads(${JSON.stringify(escapedLines)})
_input_idx = 0

def _custom_input(prompt=""):
    global _input_idx
    if prompt:
        _stdout_buf.write(str(prompt))
    if _input_idx < len(_input_lines):
        val = _input_lines[_input_idx]
        _input_idx += 1
        return val
    raise EOFError("EOF when reading a line (no more standard input provided)")

sys.stdout = _stdout_buf
sys.stderr = _stderr_buf
builtins.input = _custom_input

_exec_error = None
try:
    exec(json.loads(${JSON.stringify(escapedCode)}), {"__name__": "__main__"})
except Exception as e:
    import traceback
    _exec_error = traceback.format_exc()
finally:
    sys.stdout = _old_stdout
    sys.stderr = _old_stderr
    builtins.input = _old_input

json.dumps({
    "stdout": _stdout_buf.getvalue(),
    "stderr": _stderr_buf.getvalue(),
    "error": _exec_error
})
`;

    const execPromise = py.runPythonAsync(runnerScript);
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error(`Execution timed out after ${timeoutMs / 1000}s. Check for infinite loops.`)), timeoutMs)
    );

    const rawResult = await Promise.race([execPromise, timeoutPromise]);
    const parsed = JSON.parse(rawResult as string) as {
      stdout: string;
      stderr: string;
      error: string | null;
    };

    const elapsed = Math.round(performance.now() - start);
    return {
      stdout: parsed.stdout,
      stderr: parsed.stderr,
      error: parsed.error,
      executionTimeMs: elapsed,
      status: parsed.error ? 'error' : 'success',
    };
  } catch (err: any) {
    const elapsed = Math.round(performance.now() - start);
    const message = err?.message || String(err);
    const isTimeout = message.toLowerCase().includes('timed out');
    return {
      stdout: '',
      stderr: '',
      error: message,
      executionTimeMs: elapsed,
      status: isTimeout ? 'timeout' : 'error',
    };
  }
}

export function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

export async function runTestCases(code: string, testCases: TestCase[]): Promise<TestCaseResult[]> {
  const results: TestCaseResult[] = [];
  for (const tc of testCases) {
    const res = await runPythonCode(code, tc.input, 5000);
    const actual = normalizeOutput(res.stdout);
    const expected = normalizeOutput(tc.expectedOutput);
    const passed = !res.error && actual === expected;
    results.push({
      testCaseId: tc.id,
      passed,
      actualOutput: res.stdout,
      expectedOutput: tc.expectedOutput,
      error: res.error,
      isHidden: tc.isHidden,
      description: tc.description,
    });
  }
  return results;
}
