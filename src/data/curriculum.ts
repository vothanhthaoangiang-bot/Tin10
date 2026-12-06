import {
  CodePredictQuestion,
  DifficultyLevel,
  EssayQuestion,
  ExamType,
  LessonItem,
  Question,
  TopicGroup,
  TrueFalseQuestion,
} from '../types';
import { MCQ_BANK } from './mcqBank';
import { TRUE_FALSE_BANK } from './trueFalseBank';
import { CODE_PREDICT_BANK, ESSAY_BANK } from './essayAndCodeBank';

export { MCQ_BANK, TRUE_FALSE_BANK, ESSAY_BANK, CODE_PREDICT_BANK };

export const TOPIC_GROUPS: TopicGroup[] = [
  {
    title: 'Chủ đề 1. Máy tính và xã hội tri thức',
    lessons: [
      { id: 1, title: 'Thông tin và xử lí thông tin' },
      { id: 2, title: 'Vai trò của thiết bị thông minh và tin học đối với xã hội' },
      { id: 3, title: 'Một số kiểu dữ liệu và dữ liệu văn bản' },
      { id: 4, title: 'Hệ nhị phân và dữ liệu số nguyên' },
      { id: 5, title: 'Dữ liệu logic' },
      { id: 6, title: 'Dữ liệu âm thanh và hình ảnh' },
      { id: 7, title: 'Thực hành sử dụng thiết bị số thông dụng' },
    ],
  },
  {
    title: 'Chủ đề 2. Mạng máy tính và Internet',
    lessons: [
      { id: 8, title: 'Mạng máy tính trong cuộc sống hiện đại' },
      { id: 9, title: 'An toàn trên không gian mạng' },
      { id: 10, title: 'Thực hành khai thác tài nguyên trên Internet' },
    ],
  },
  {
    title: 'Chủ đề 3. Đạo đức, pháp luật và văn hóa trong môi trường số',
    lessons: [
      { id: 11, title: 'Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền' },
    ],
  },
  {
    title: 'Chủ đề 4. Ứng dụng tin học',
    lessons: [
      { id: 12, title: 'Phần mềm thiết kế đồ họa' },
      { id: 13, title: 'Bổ sung các đối tượng đồ họa' },
      { id: 14, title: 'Làm việc với đối tượng đường và văn bản' },
      { id: 15, title: 'Hoàn thiện hình ảnh đồ họa' },
    ],
  },
  {
    title: 'Chủ đề 5. Giải quyết vấn đề với sự trợ giúp của máy tính',
    lessons: [
      { id: 16, title: 'Ngôn ngữ lập trình bậc cao và Python' },
      { id: 17, title: 'Biến và lệnh gán' },
      { id: 18, title: 'Các lệnh vào ra đơn giản' },
      { id: 19, title: 'Câu lệnh rẽ nhánh if' },
      { id: 20, title: 'Câu lệnh lặp for' },
      { id: 21, title: 'Câu lệnh lặp while' },
      { id: 22, title: 'Kiểu dữ liệu danh sách' },
      { id: 23, title: 'Một số lệnh làm việc với dữ liệu danh sách' },
      { id: 24, title: 'Xâu kí tự' },
      { id: 25, title: 'Một số lệnh làm việc với xâu kí tự' },
      { id: 26, title: 'Hàm trong Python' },
      { id: 27, title: 'Tham số của hàm' },
      { id: 28, title: 'Phạm vi của biến' },
      { id: 29, title: 'Nhận biết lỗi chương trình' },
      { id: 30, title: 'Kiểm thử và gỡ lỗi chương trình' },
      { id: 31, title: 'Thực hành viết chương trình đơn giản' },
      { id: 32, title: 'Ôn tập lập trình Python' },
    ],
  },
  {
    title: 'Chủ đề 6. Hướng nghiệp với tin học',
    lessons: [
      { id: 33, title: 'Nghề thiết kế đồ họa máy tính' },
      { id: 34, title: 'Nghề phát triển phần mềm' },
    ],
  },
];

export const LESSONS_FLAT: LessonItem[] = TOPIC_GROUPS.flatMap((group) =>
  group.lessons.map((lesson) => ({
    id: lesson.id,
    title: lesson.title,
    topic: group.title,
  }))
);

export const TOTAL_LESSONS = LESSONS_FLAT.length;

export const DEFAULT_QUESTION_BANK: Question[] = MCQ_BANK;

export const EXAM_TYPE_OPTIONS: Array<{
  value: ExamType;
  label: string;
  description?: string;
}> = [
  { value: 'single', label: 'Ôn từng bài' },
  { value: 'multi', label: 'Ôn nhiều bài' },
  { value: 'mid1', label: 'Ôn giữa kì I', description: 'Bài 1 – Bài 11' },
  { value: 'final1', label: 'Ôn cuối kì I', description: 'Bài 1 – Bài 16' },
  { value: 'mid2', label: 'Ôn giữa kì II', description: 'Bài 16 – Bài 24' },
  { value: 'final2', label: 'Ôn cuối kì II', description: 'Bài 16 – Bài 34' },
];

export const EXAM_PRESET_LESSONS: Record<Exclude<ExamType, 'single' | 'multi'>, number[]> = {
  mid1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  final1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
  mid2: [16, 17, 18, 19, 20, 21, 22, 23, 24],
  final2: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34],
};

export const DIFFICULTY_LEVELS: DifficultyLevel[] = [
  'Nhận biết',
  'Thông hiểu',
  'Vận dụng',
];

export const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
export const STATEMENT_LETTERS = ['a', 'b', 'c', 'd'] as const;

// Thang điểm Đúng/Sai chính thức theo chuẩn GDPT 2018 (tối đa 1.0 điểm / câu 4 ý)
export function scoreTrueFalseQuestion(correctCount: number): number {
  switch (correctCount) {
    case 1:
      return 0.1;
    case 2:
      return 0.25;
    case 3:
      return 0.5;
    case 4:
      return 1.0;
    default:
      return 0;
  }
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function selectQuestions(
  allQuestions: Question[],
  lessonIds: number[],
  level: DifficultyLevel | 'all',
  count?: number
): { questions: Question[]; fellBackToAllLevels: boolean } {
  const idSet = new Set(lessonIds.map(Number));
  const exact = allQuestions.filter(
    (q) => idSet.has(Number(q.l)) && (level === 'all' || q.level === level)
  );
  if (exact.length > 0) {
    const shuffled = shuffleArray(exact);
    return {
      questions: count ? shuffled.slice(0, count) : shuffled,
      fellBackToAllLevels: false,
    };
  }
  const fallback = allQuestions.filter((q) => idSet.has(Number(q.l)));
  const shuffled = shuffleArray(fallback);
  return {
    questions: count ? shuffled.slice(0, count) : shuffled,
    fellBackToAllLevels: level !== 'all' && fallback.length > 0,
  };
}

export function selectTrueFalseQuestions(
  lessonIds: number[],
  level: DifficultyLevel | 'all',
  count?: number
): { questions: TrueFalseQuestion[]; fellBackToAllLevels: boolean } {
  const idSet = new Set(lessonIds.map(Number));
  const exact = TRUE_FALSE_BANK.filter(
    (q) => idSet.has(q.l) && (level === 'all' || q.level === level)
  );
  if (exact.length > 0) {
    const shuffled = shuffleArray(exact);
    return {
      questions: count ? shuffled.slice(0, count) : shuffled,
      fellBackToAllLevels: false,
    };
  }
  const fallback = TRUE_FALSE_BANK.filter((q) => idSet.has(q.l));
  const shuffled = shuffleArray(fallback);
  return {
    questions: count ? shuffled.slice(0, count) : shuffled,
    fellBackToAllLevels: level !== 'all' && fallback.length > 0,
  };
}

export function selectCodePredictQuestions(
  lessonIds: number[],
  count?: number
): CodePredictQuestion[] {
  const idSet = new Set(lessonIds.map(Number));
  const pool = shuffleArray(CODE_PREDICT_BANK.filter((q) => idSet.has(q.l)));
  return count ? pool.slice(0, count) : pool;
}

export function getEssaysForLessons(
  lessonIds: number[],
  level: DifficultyLevel | 'all' = 'all'
): EssayQuestion[] {
  const idSet = new Set(lessonIds.map(Number));
  return ESSAY_BANK.filter(
    (q) => idSet.has(q.l) && (level === 'all' || q.level === level)
  );
}

export function getLessonResourceCounts(lessonId: number, allMcqs: Question[]) {
  return {
    mcq: allMcqs.filter((q) => Number(q.l) === lessonId).length,
    tf: TRUE_FALSE_BANK.filter((q) => q.l === lessonId).length,
    essay: ESSAY_BANK.filter((q) => q.l === lessonId).length,
    code: CODE_PREDICT_BANK.filter((q) => q.l === lessonId).length,
  };
}

export function isCodeAnswerCorrect(userInput: string, q: CodePredictQuestion): boolean {
  const rawUser = userInput.trim();
  if (!rawUser) return false;

  const stripQuotes = (s: string) => {
    const t = s.trim();
    if (
      (t.startsWith('"') && t.endsWith('"') && t.length >= 2) ||
      (t.startsWith("'") && t.endsWith("'") && t.length >= 2)
    ) {
      return t.slice(1, -1).trim();
    }
    return t;
  };

  if (q.isError) {
    const errType = q.output.split(':')[0].trim().toLowerCase();
    const uLow = stripQuotes(rawUser).toLowerCase();
    return uLow === q.output.toLowerCase() || uLow === errType || uLow.includes(errType);
  }

  const normLines = (s: string) =>
    stripQuotes(s)
      .replace(/\r\n/g, '\n')
      .replace(/\\n/g, '\n')
      .split('\n')
      .map((line) => line.trim())
      .join('\n');

  const uNorm = normLines(rawUser);
  const eNorm = normLines(q.output);
  if (uNorm === eNorm) return true;

  // Allow single-line space-separated equivalent for multi-line outputs
  const collapse = (s: string) => s.replace(/\s+/g, ' ').trim();
  if (eNorm.includes('\n') && collapse(uNorm) === collapse(eNorm)) return true;

  return false;
}
