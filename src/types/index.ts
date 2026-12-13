export type TopicId =
  | 'intro'
  | 'variables'
  | 'operators'
  | 'conditionals'
  | 'loops'
  | 'functions'
  | 'strings'
  | 'lists-tuples'
  | 'sets-dicts'
  | 'files'
  | 'exceptions'
  | 'oop';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  isHidden?: boolean;
  description?: string;
}

export interface PredictionQuestion {
  id: string;
  topic: TopicId;
  difficulty: Difficulty;
  code: string;
  expectedOutput: string;
  explanation: string;
  lineExplanations?: Record<number, string>;
}

export interface DebuggingChallenge {
  id: string;
  title: string;
  topic: TopicId;
  difficulty: Difficulty;
  errorType: 'syntax' | 'runtime' | 'logical';
  description: string;
  buggyCode: string;
  hints: string[];
  testCases: TestCase[];
  explanation: string;
  solutionCode: string;
}

export interface Experiment {
  id: string;
  number: number;
  topic: TopicId;
  title: string;
  objective: string;
  problemStatement: string;
  theory: string;
  algorithm: string[];
  sampleProgram: string;
  expectedOutput: string;
  starterCode: string;
  testCases: TestCase[];
  commonMistakes: string[];
  vivaQuestionIds: string[];
}

export interface VivaQuestion {
  id: string;
  topic: TopicId;
  difficulty: Difficulty;
  question: string;
  requiredKeywords: string[];
  optionalKeywords: string[];
  modelAnswer: string;
  followUpQuestion: string;
}

export type ExamQuestionType = 'predict' | 'write' | 'debug' | 'concept' | 'viva';

export interface ExamQuestion {
  id: string;
  type: ExamQuestionType;
  topic: TopicId;
  marks: number;
  prompt: string;
  code?: string;
  expectedOutput?: string;
  testCases?: TestCase[];
  rubricKeywords?: string[];
  modelAnswer?: string;
}

export interface PracticalExam {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  difficulty: Difficulty;
  topics: TopicId[];
  questions: ExamQuestion[];
}

export interface ExamAttempt {
  id: string;
  examId: string;
  examTitle: string;
  date: string;
  score: number;
  maxScore: number;
  durationUsedSeconds: number;
  topicBreakdown: Record<string, { earned: number; total: number }>;
}

export interface TopicStats {
  attempted: number;
  correct: number;
}

export interface StudentProgress {
  profile: {
    name: string;
    isGuest: boolean;
    email?: string;
    weeklyGoalMinutes: number;
  };
  streakDays: number;
  lastActiveDate: string;
  totalMinutesPractised: number;
  completedExperiments: string[];
  solvedPredictions: string[];
  failedPredictions: string[];
  solvedDebugging: string[];
  practisedViva: string[];
  examAttempts: ExamAttempt[];
  topicStats: Record<TopicId, TopicStats>;
  badges: string[];
  customSyllabus: {
    courseName: string;
    topics: string[];
    mappedTopicIds: TopicId[];
  } | null;
}
