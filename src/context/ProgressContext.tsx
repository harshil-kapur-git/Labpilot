import React, { createContext, useContext, useEffect, useState } from 'react';
import type { ExamAttempt, StudentProgress, TopicId } from '../types';

const STORAGE_KEY = 'labpilot_progress_v1';

const EMPTY_TOPIC_STATS: Record<TopicId, { attempted: number; correct: number }> = {
  intro: { attempted: 0, correct: 0 },
  variables: { attempted: 0, correct: 0 },
  operators: { attempted: 0, correct: 0 },
  conditionals: { attempted: 0, correct: 0 },
  loops: { attempted: 0, correct: 0 },
  functions: { attempted: 0, correct: 0 },
  strings: { attempted: 0, correct: 0 },
  'lists-tuples': { attempted: 0, correct: 0 },
  'sets-dicts': { attempted: 0, correct: 0 },
  files: { attempted: 0, correct: 0 },
  exceptions: { attempted: 0, correct: 0 },
  oop: { attempted: 0, correct: 0 },
};

const DEFAULT_PROGRESS: StudentProgress = {
  profile: {
    name: 'Guest Student',
    isGuest: true,
    weeklyGoalMinutes: 120,
  },
  streakDays: 1,
  lastActiveDate: new Date().toISOString().slice(0, 10),
  totalMinutesPractised: 0,
  completedExperiments: [],
  solvedPredictions: [],
  failedPredictions: [],
  solvedDebugging: [],
  practisedViva: [],
  examAttempts: [],
  topicStats: EMPTY_TOPIC_STATS,
  badges: [],
  customSyllabus: null,
};

interface ProgressContextValue {
  progress: StudentProgress;
  recordPredictionAttempt: (questionId: string, topic: TopicId, isCorrect: boolean) => void;
  recordDebuggingSolved: (challengeId: string, topic: TopicId) => void;
  recordExperimentCompleted: (experimentId: string, topic: TopicId) => void;
  recordVivaPractised: (vivaId: string, topic: TopicId, scoreRatio: number) => void;
  recordExamAttempt: (attempt: ExamAttempt) => void;
  addPracticeMinutes: (minutes: number) => void;
  updateProfile: (name: string, email?: string) => void;
  setCustomSyllabus: (syllabus: StudentProgress['customSyllabus']) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

function computeBadges(p: StudentProgress): string[] {
  const badges = new Set<string>(p.badges);
  if (p.solvedPredictions.length >= 1) badges.add('first-prediction');
  if (p.solvedPredictions.length >= 15) badges.add('output-oracle');
  if (p.solvedDebugging.length >= 1) badges.add('bug-hunter');
  if (p.solvedDebugging.length >= 10) badges.add('debugger-pro');
  if (p.completedExperiments.length >= 1) badges.add('lab-starter');
  if (p.completedExperiments.length >= 6) badges.add('lab-scholar');
  if (p.examAttempts.length >= 1) badges.add('exam-ready');
  if (p.streakDays >= 3) badges.add('consistent-learner');
  return Array.from(badges);
}

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<StudentProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_PROGRESS;
      const parsed = JSON.parse(raw) as Partial<StudentProgress>;
      return {
        ...DEFAULT_PROGRESS,
        ...parsed,
        profile: { ...DEFAULT_PROGRESS.profile, ...(parsed.profile || {}) },
        topicStats: { ...EMPTY_TOPIC_STATS, ...(parsed.topicStats || {}) },
      };
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  // Update daily streak on load
  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    if (progress.lastActiveDate !== today) {
      const last = new Date(progress.lastActiveDate);
      const now = new Date(today);
      const diffDays = Math.round((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
      setProgress((prev) => ({
        ...prev,
        lastActiveDate: today,
        streakDays: diffDays === 1 ? prev.streakDays + 1 : 1,
      }));
    }
  }, []);

  const recordPredictionAttempt = (questionId: string, topic: TopicId, isCorrect: boolean) => {
    setProgress((prev) => {
      const solved = new Set(prev.solvedPredictions);
      const failed = new Set(prev.failedPredictions);
      if (isCorrect) {
        solved.add(questionId);
        failed.delete(questionId);
      } else if (!solved.has(questionId)) {
        failed.add(questionId);
      }
      const prevTopic = prev.topicStats[topic] || { attempted: 0, correct: 0 };
      const next: StudentProgress = {
        ...prev,
        solvedPredictions: Array.from(solved),
        failedPredictions: Array.from(failed),
        topicStats: {
          ...prev.topicStats,
          [topic]: {
            attempted: prevTopic.attempted + 1,
            correct: prevTopic.correct + (isCorrect ? 1 : 0),
          },
        },
      };
      next.badges = computeBadges(next);
      return next;
    });
  };

  const recordDebuggingSolved = (challengeId: string, topic: TopicId) => {
    setProgress((prev) => {
      const solved = new Set(prev.solvedDebugging);
      const isNew = !solved.has(challengeId);
      solved.add(challengeId);
      const prevTopic = prev.topicStats[topic] || { attempted: 0, correct: 0 };
      const next: StudentProgress = {
        ...prev,
        solvedDebugging: Array.from(solved),
        topicStats: {
          ...prev.topicStats,
          [topic]: {
            attempted: prevTopic.attempted + (isNew ? 1 : 0),
            correct: prevTopic.correct + (isNew ? 1 : 0),
          },
        },
      };
      next.badges = computeBadges(next);
      return next;
    });
  };

  const recordExperimentCompleted = (experimentId: string, topic: TopicId) => {
    setProgress((prev) => {
      const completed = new Set(prev.completedExperiments);
      const isNew = !completed.has(experimentId);
      completed.add(experimentId);
      const prevTopic = prev.topicStats[topic] || { attempted: 0, correct: 0 };
      const next: StudentProgress = {
        ...prev,
        completedExperiments: Array.from(completed),
        topicStats: {
          ...prev.topicStats,
          [topic]: {
            attempted: prevTopic.attempted + (isNew ? 1 : 0),
            correct: prevTopic.correct + (isNew ? 1 : 0),
          },
        },
      };
      next.badges = computeBadges(next);
      return next;
    });
  };

  const recordVivaPractised = (vivaId: string, topic: TopicId, scoreRatio: number) => {
    setProgress((prev) => {
      const practised = new Set(prev.practisedViva);
      practised.add(vivaId);
      const prevTopic = prev.topicStats[topic] || { attempted: 0, correct: 0 };
      const next: StudentProgress = {
        ...prev,
        practisedViva: Array.from(practised),
        topicStats: {
          ...prev.topicStats,
          [topic]: {
            attempted: prevTopic.attempted + 1,
            correct: prevTopic.correct + (scoreRatio >= 0.6 ? 1 : 0),
          },
        },
      };
      next.badges = computeBadges(next);
      return next;
    });
  };

  const recordExamAttempt = (attempt: ExamAttempt) => {
    setProgress((prev) => {
      const next: StudentProgress = {
        ...prev,
        examAttempts: [attempt, ...prev.examAttempts].slice(0, 50),
      };
      next.badges = computeBadges(next);
      return next;
    });
  };

  const addPracticeMinutes = (minutes: number) => {
    setProgress((prev) => ({
      ...prev,
      totalMinutesPractised: prev.totalMinutesPractised + minutes,
    }));
  };

  const updateProfile = (name: string, email?: string) => {
    setProgress((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        name: name.trim() || 'Guest Student',
        email: email?.trim() || undefined,
        isGuest: !email?.trim(),
      },
    }));
  };

  const setCustomSyllabus = (customSyllabus: StudentProgress['customSyllabus']) => {
    setProgress((prev) => ({ ...prev, customSyllabus }));
  };

  const resetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        recordPredictionAttempt,
        recordDebuggingSolved,
        recordExperimentCompleted,
        recordVivaPractised,
        recordExamAttempt,
        addPracticeMinutes,
        updateProfile,
        setCustomSyllabus,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
