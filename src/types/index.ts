export type DifficultyLevel = 'Nhận biết' | 'Thông hiểu' | 'Vận dụng';

export type PageId =
  | 'home'
  | 'lessons'
  | 'practice'
  | 'exam'
  | 'auth'
  | 'stats'
  | 'questionAdmin';

export type AuthMode = 'login' | 'register';

export type ExamType = 'single' | 'multi' | 'mid1' | 'final1' | 'mid2' | 'final2';

export type QuizMode = 'practice' | 'exam';

export type PracticeFormat = 'mcq' | 'tf' | 'code' | 'essay';

export type ExamFormat = 'mixed' | 'mcq' | 'tf' | 'code';

export interface LessonItem {
  id: number;
  title: string;
  topic: string;
}

export interface TopicGroup {
  title: string;
  lessons: Array<{ id: number; title: string }>;
}

export interface KnowledgePoint {
  heading: string;
  content: string;
}

export interface LessonKnowledge {
  lessonId: number;
  summary: KnowledgePoint[];
  sourceLabel: string;
}

export interface Question {
  id?: string;
  l: number;
  level: DifficultyLevel;
  q: string;
  code?: string;
  a: [string, string, string, string];
  c: number;
  e: string;
  source?: string;
  created?: string;
  createdBy?: string;
}

export interface TrueFalseStatement {
  text: string;
  isTrue: boolean;
}

export interface TrueFalseQuestion {
  id: string;
  l: number;
  level: DifficultyLevel;
  stem: string;
  statements: [
    TrueFalseStatement,
    TrueFalseStatement,
    TrueFalseStatement,
    TrueFalseStatement,
  ];
}

export interface EssayQuestion {
  id: string;
  l: number;
  level: DifficultyLevel;
  q: string;
  code?: string;
  answer: string;
  answerCode?: string;
  source: string;
}

export interface CodePredictQuestion {
  id: string;
  l: number;
  code: string;
  output: string;
  explain: string;
  isError?: boolean;
}

export interface DedupAuditItem {
  id: string;
  lessonId: number;
  category: 'Trắc nghiệm' | 'Tự luận' | 'Đoán kết quả Code' | 'Hiệu đính lỗi PDF';
  kept: string;
  removedOrFixed: string;
  reason: string;
}

export interface StudentUser {
  name: string;
  cl: string;
  username: string;
  password: string;
}

export interface StudentProfile {
  name: string;
  cl: string;
  created: string;
}

export interface ActiveStudent {
  name: string;
  cl: string;
}

export interface ActiveUser {
  role: 'admin' | 'student';
  username: string;
  student?: ActiveStudent;
}

export interface LessonPerf {
  correct: number;
  total: number;
}

export interface AttemptRecord {
  name: string;
  cl: string;
  mode: QuizMode;
  format?: PracticeFormat | ExamFormat;
  correct: number;
  total: number;
  score: number;
  date: string;
  topics: number[];
  lessonPerformance: Record<number, LessonPerf>;
}

export interface ToastNotice {
  id: number;
  message: string;
  type: 'info' | 'success' | 'error';
}
