import React, { useEffect, useState } from 'react';
import { Timer, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';
import { PRACTICAL_EXAMS } from '../../data/practicalExams';
import { TOPIC_MAP } from '../../data/topics';
import { CodeEditor } from '../../components/CodeEditor';
import { normalizeOutput, runTestCases } from '../../services/pyodideService';
import { evaluateVivaAnswer } from './VivaPage';
import { useProgress } from '../../context/ProgressContext';
import type { ExamAttempt, PracticalExam } from '../../types';

const EXAM_AUTOSAVE_KEY = 'labpilot_active_exam_v1';

export const ExamSimulatorPage: React.FC = () => {
  const { recordExamAttempt } = useProgress();
  const [activeExam, setActiveExam] = useState<PracticalExam | null>(() => {
    try {
      const saved = localStorage.getItem(EXAM_AUTOSAVE_KEY);
      if (!saved) return null;
      const parsed = JSON.parse(saved);
      return PRACTICAL_EXAMS.find((e) => e.id === parsed.examId) || null;
    } catch {
      return null;
    }
  });
  const [customDuration, setCustomDuration] = useState(20);
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(EXAM_AUTOSAVE_KEY);
      return saved ? JSON.parse(saved).answers || {} : {};
    } catch {
      return {};
    }
  });
  const [secondsLeft, setSecondsLeft] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(EXAM_AUTOSAVE_KEY);
      return saved ? JSON.parse(saved).secondsLeft || 0 : 0;
    } catch {
      return 0;
    }
  });
  const [submitting, setSubmitting] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [result, setResult] = useState<ExamAttempt | null>(null);

  useEffect(() => {
    if (!activeExam || result) {
      localStorage.removeItem(EXAM_AUTOSAVE_KEY);
      return;
    }
    try {
      localStorage.setItem(
        EXAM_AUTOSAVE_KEY,
        JSON.stringify({ examId: activeExam.id, answers, secondsLeft })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [activeExam, answers, secondsLeft, result]);

  const startExam = (exam: PracticalExam) => {
    const initial: Record<string, string> = {};
    exam.questions.forEach((q) => {
      if ((q.type === 'debug' || q.type === 'write') && q.code) {
        initial[q.id] = q.code;
      } else {
        initial[q.id] = '';
      }
    });
    setActiveExam(exam);
    setAnswers(initial);
    setQIndex(0);
    setSecondsLeft(customDuration * 60);
    setResult(null);
    setConfirmSubmit(false);
  };

  useEffect(() => {
    if (!activeExam || result) return;
    if (secondsLeft <= 0) {
      handleSubmitExam();
      return;
    }
    const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [activeExam, secondsLeft, result]);

  const handleSubmitExam = async () => {
    if (!activeExam || submitting) return;
    setSubmitting(true);
    let earned = 0;
    let maxScore = 0;
    const topicBreakdown: Record<string, { earned: number; total: number }> = {};

    for (const q of activeExam.questions) {
      maxScore += q.marks;
      if (!topicBreakdown[q.topic]) topicBreakdown[q.topic] = { earned: 0, total: 0 };
      topicBreakdown[q.topic].total += q.marks;

      const ans = answers[q.id] || '';
      let qEarned = 0;

      if (q.type === 'predict' && q.expectedOutput !== undefined) {
        if (normalizeOutput(ans) === normalizeOutput(q.expectedOutput)) {
          qEarned = q.marks;
        }
      } else if ((q.type === 'write' || q.type === 'debug') && q.testCases) {
        const res = await runTestCases(ans, q.testCases);
        const passedCount = res.filter((r) => r.passed).length;
        qEarned = Math.round((passedCount / q.testCases.length) * q.marks * 10) / 10;
      } else if ((q.type === 'viva' || q.type === 'concept') && q.rubricKeywords) {
        const evalRes = evaluateVivaAnswer(ans, q.rubricKeywords, []);
        qEarned = Math.round(evalRes.scoreRatio * q.marks * 10) / 10;
      }

      earned += qEarned;
      topicBreakdown[q.topic].earned += qEarned;
    }

    const attempt: ExamAttempt = {
      id: `attempt-${Date.now()}`,
      examId: activeExam.id,
      examTitle: activeExam.title,
      date: new Date().toISOString(),
      score: Math.round(earned * 10) / 10,
      maxScore,
      durationUsedSeconds: customDuration * 60 - secondsLeft,
      topicBreakdown,
    };

    recordExamAttempt(attempt);
    setResult(attempt);
    setSubmitting(false);
    setConfirmSubmit(false);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (!activeExam) {
    return (
      <div className="space-y-5 max-w-4xl">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Practical Examination Simulator</h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Select an exam and configure your timer. Answers are autosaved locally during the session.
          </p>
        </div>

        <div className="flex items-center gap-3 p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs">
          <label className="font-medium">Exam Duration (minutes):</label>
          <select
            value={customDuration}
            onChange={(e) => setCustomDuration(Number(e.target.value))}
            className="px-2.5 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)]"
          >
            <option value={15}>15 min</option>
            <option value={20}>20 min</option>
            <option value={30}>30 min</option>
            <option value={45}>45 min</option>
          </select>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {PRACTICAL_EXAMS.map((exam) => (
            <div
              key={exam.id}
              className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="font-mono text-[11px] uppercase text-[var(--accent-primary)] mb-1">
                  {exam.difficulty} · {exam.questions.length} Questions
                </div>
                <h2 className="font-semibold text-base mb-1.5">{exam.title}</h2>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{exam.description}</p>
              </div>
              <button
                onClick={() => startExam(exam)}
                className="w-full py-2 rounded-md bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white text-xs font-medium transition-colors"
              >
                Start Exam
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (result) {
    const pct = Math.round((result.score / Math.max(result.maxScore, 1)) * 100);
    return (
      <div className="space-y-5 max-w-3xl">
        <div className="p-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold">{result.examTitle} — Results</h1>
              <p className="text-xs text-[var(--text-secondary)]">
                Completed in {Math.floor(result.durationUsedSeconds / 60)}m {result.durationUsedSeconds % 60}s
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold font-mono text-[var(--accent-primary)]">
                {result.score} / {result.maxScore}
              </div>
              <div className="text-xs text-[var(--text-muted)]">{pct}%</div>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Topic Breakdown
            </h2>
            {Object.entries(result.topicBreakdown).map(([topic, stats]) => (
              <div key={topic} className="flex items-center justify-between text-xs py-1">
                <span>{TOPIC_MAP[topic as keyof typeof TOPIC_MAP]?.title || topic}</span>
                <span className="font-mono">
                  {stats.earned} / {stats.total}
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={() => setActiveExam(null)}
            className="px-4 py-2 rounded-md bg-[var(--accent-primary)] text-white text-xs font-medium"
          >
            Back to Exam List
          </button>
        </div>
      </div>
    );
  }

  const currentQ = activeExam.questions[qIndex];

  return (
    <div className="space-y-4 max-w-4xl">
      <div className="flex items-center justify-between p-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="text-sm font-semibold truncate">{activeExam.title}</div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-amber-500">
            <Timer className="w-4 h-4" />
            {formatTime(secondsLeft)}
          </span>
          <button
            onClick={() => setConfirmSubmit(true)}
            className="px-3 py-1.5 rounded-md bg-[var(--accent-primary)] text-white text-xs font-medium"
          >
            Submit Exam
          </button>
        </div>
      </div>

      {/* Question navigation */}
      <div className="flex flex-wrap gap-2">
        {activeExam.questions.map((q, idx) => (
          <button
            key={q.id}
            onClick={() => setQIndex(idx)}
            className={`px-3 py-1 rounded text-xs font-mono border ${
              idx === qIndex
                ? 'border-[var(--accent-primary)] bg-[var(--accent-subtle)] text-[var(--accent-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
            }`}
          >
            Q{idx + 1} ({q.marks}m)
          </button>
        ))}
      </div>

      <div className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] space-y-4">
        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span className="uppercase font-mono">{currentQ.type} Question</span>
          <span>{currentQ.marks} Marks</span>
        </div>
        <p className="text-sm font-medium">{currentQ.prompt}</p>

        {currentQ.type === 'predict' && currentQ.code && (
          <pre className="p-3 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)] font-mono text-xs overflow-x-auto">
            {currentQ.code}
          </pre>
        )}

        {(currentQ.type === 'write' || currentQ.type === 'debug') ? (
          <CodeEditor
            value={answers[currentQ.id] || ''}
            onChange={(val) => setAnswers((prev) => ({ ...prev, [currentQ.id]: val }))}
            height="280px"
          />
        ) : (
          <textarea
            value={answers[currentQ.id] || ''}
            onChange={(e) => setAnswers((prev) => ({ ...prev, [currentQ.id]: e.target.value }))}
            rows={4}
            placeholder="Enter your answer..."
            className="w-full p-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-sm font-mono"
          />
        )}
      </div>

      {confirmSubmit && (
        <div className="p-4 rounded-lg border border-amber-500/40 bg-amber-500/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
            <span>Submit your practical exam now? All code test cases will be evaluated.</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setConfirmSubmit(false)}
              className="px-3 py-1.5 rounded border border-[var(--border-subtle)]"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmitExam}
              disabled={submitting}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[var(--accent-primary)] text-white font-medium"
            >
              {submitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
              <span>{submitting ? 'Grading...' : 'Confirm Submit'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
