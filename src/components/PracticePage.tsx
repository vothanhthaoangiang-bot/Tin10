import { useEffect, useState } from 'react';
import {
  CODE_PREDICT_BANK,
  ESSAY_BANK,
  LESSONS_FLAT,
  TRUE_FALSE_BANK,
  getEssaysForLessons,
  selectCodePredictQuestions,
  selectQuestions,
  selectTrueFalseQuestions,
} from '../data/curriculum';
import {
  ActiveStudent,
  AuthMode,
  CodePredictQuestion,
  DifficultyLevel,
  EssayQuestion,
  LessonPerf,
  PracticeFormat,
  Question,
  TrueFalseQuestion,
} from '../types';
import { CodePredictRunner } from './CodePredictRunner';
import { EssayList } from './EssayList';
import { QuizRunner } from './QuizRunner';
import { TrueFalseRunner } from './TrueFalseRunner';

interface PracticePageProps {
  currentStudent: ActiveStudent | null;
  allQuestions: Question[];
  initialLessonId: number | null;
  initialFormat: PracticeFormat;
  autoStartTrigger: number;
  onOpenAuth: (mode: AuthMode) => void;
  onSaveAttempt: (payload: {
    mode: 'practice';
    format: PracticeFormat;
    correct: number;
    total: number;
    score: number;
    topics: number[];
    lessonPerformance: Record<number, LessonPerf>;
  }) => void;
}

const FORMAT_TABS: Array<{ id: PracticeFormat; label: string }> = [
  { id: 'mcq', label: 'Trắc nghiệm 4 lựa chọn' },
  { id: 'tf', label: 'Trắc nghiệm Đúng / Sai' },
  { id: 'code', label: 'Đoán kết quả Code' },
  { id: 'essay', label: 'Tự luận (tự học)' },
];

type ActiveSession =
  | { kind: 'mcq'; key: number; questions: Question[]; fellBack: boolean }
  | { kind: 'tf'; key: number; questions: TrueFalseQuestion[]; fellBack: boolean }
  | { kind: 'code'; key: number; questions: CodePredictQuestion[] }
  | { kind: 'essay'; key: number; questions: EssayQuestion[] };

export function PracticePage({
  currentStudent,
  allQuestions,
  initialLessonId,
  initialFormat,
  autoStartTrigger,
  onOpenAuth,
  onSaveAttempt,
}: PracticePageProps) {
  const [format, setFormat] = useState<PracticeFormat>(initialFormat || 'mcq');
  const [lessonId, setLessonId] = useState<number>(initialLessonId || 1);
  const [level, setLevel] = useState<DifficultyLevel | 'all'>('all');
  const [session, setSession] = useState<ActiveSession | null>(null);

  const launchPractice = (
    targetFormat: PracticeFormat,
    targetLesson: number,
    targetLevel: DifficultyLevel | 'all'
  ) => {
    const key = Date.now() + Math.random();
    if (targetFormat === 'mcq') {
      const picked = selectQuestions(allQuestions, [targetLesson], targetLevel, 20);
      setSession({
        kind: 'mcq',
        key,
        questions: picked.questions,
        fellBack: picked.fellBackToAllLevels,
      });
    } else if (targetFormat === 'tf') {
      const picked = selectTrueFalseQuestions([targetLesson], targetLevel);
      setSession({
        kind: 'tf',
        key,
        questions: picked.questions,
        fellBack: picked.fellBackToAllLevels,
      });
    } else if (targetFormat === 'code') {
      const picked = selectCodePredictQuestions([targetLesson]);
      setSession({ kind: 'code', key, questions: picked });
    } else {
      const picked = getEssaysForLessons([targetLesson], targetLevel);
      setSession({ kind: 'essay', key, questions: picked });
    }
  };

  useEffect(() => {
    if (initialLessonId) {
      setLessonId(initialLessonId);
      setFormat(initialFormat || 'mcq');
      if (currentStudent && autoStartTrigger > 0) {
        setLevel('all');
        launchPractice(initialFormat || 'mcq', initialLessonId, 'all');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialLessonId, initialFormat, autoStartTrigger, currentStudent]);

  useEffect(() => {
    if (!currentStudent) {
      setSession(null);
    }
  }, [currentStudent]);

  const handleSwitchFormat = (next: PracticeFormat) => {
    setFormat(next);
    setSession(null);
    // If jumping to Python code predict while on a non-CĐ5 lesson, snap to Bài 16 for convenience
    if (next === 'code' && (lessonId < 16 || lessonId > 32)) {
      setLessonId(16);
    }
  };

  const countForLesson = (id: number) => {
    if (format === 'mcq') return allQuestions.filter((q) => q.l === id).length;
    if (format === 'tf') return TRUE_FALSE_BANK.filter((q) => q.l === id).length;
    if (format === 'code') return CODE_PREDICT_BANK.filter((q) => q.l === id).length;
    return ESSAY_BANK.filter((q) => q.l === id).length;
  };

  return (
    <section aria-label="Ôn luyện">
      <div className="bg-white border border-line rounded-[14px] p-5 sm:p-6 my-4">
        <h2 className="text-navy2 text-[25px] font-bold mb-3">
          Nhánh 2 · Ôn luyện
        </h2>

        {!currentStudent ? (
          <div className="bg-notice-bg border border-[#edd084] rounded-lg p-4">
            <strong className="block text-ink mb-1">Chế độ học sinh</strong>
            <p className="text-[17px] mb-3">
              Học sinh cần đăng nhập hoặc đăng ký tài khoản để lưu kết quả ôn
              tập. Khách vẫn có thể xem nội dung bài học, kiến thức trọng tâm và
              tự luận mẫu ở Nhánh 1 mà không cần đăng nhập.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="bg-blue-brand hover:bg-blue-hover text-white rounded-lg px-4 py-2 text-[16px] cursor-pointer transition-colors duration-150"
              >
                Đăng nhập để ôn tập
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className="bg-[#e8f2fb] hover:bg-[#d8e9f8] text-navy2 border border-[#c9dced] rounded-lg px-4 py-2 text-[16px] cursor-pointer transition-colors duration-150"
              >
                Đăng ký tài khoản mới
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-ink text-[17px] mb-4">
              Học sinh: <strong>{currentStudent.name}</strong> · Lớp{' '}
              <strong>{currentStudent.cl}</strong>
            </p>

            <div className="mb-4">
              <span className="block font-bold text-[15.5px] mb-1.5 text-ink">
                Dạng câu hỏi ôn luyện
              </span>
              <div
                role="tablist"
                aria-label="Chọn dạng câu hỏi ôn luyện"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-paper border border-line rounded-lg"
              >
                {FORMAT_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={format === tab.id}
                    onClick={() => handleSwitchFormat(tab.id)}
                    className={`px-3.5 py-1.5 text-[15px] rounded-md cursor-pointer transition-colors whitespace-nowrap ${
                      format === tab.id
                        ? 'bg-white text-navy2 font-semibold border border-line shadow-xs'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`grid grid-cols-1 ${
                format === 'code' ? '' : 'md:grid-cols-2'
              } gap-4 mb-4`}
            >
              <div>
                <label
                  htmlFor="practiceLesson"
                  className="block font-bold text-[16px] mb-1.5 text-ink"
                >
                  Chọn bài học
                </label>
                <select
                  id="practiceLesson"
                  value={lessonId}
                  onChange={(e) => setLessonId(Number(e.target.value))}
                  className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
                >
                  {LESSONS_FLAT.map((lesson) => {
                    const count = countForLesson(lesson.id);
                    return (
                      <option key={lesson.id} value={lesson.id}>
                        Bài {lesson.id}. {lesson.title}
                        {count > 0 ? ` (${count} câu)` : ' (chưa có câu)'}
                      </option>
                    );
                  })}
                </select>
              </div>

              {format !== 'code' && (
                <div>
                  <label
                    htmlFor="practiceLevel"
                    className="block font-bold text-[16px] mb-1.5 text-ink"
                  >
                    Mức độ
                  </label>
                  <select
                    id="practiceLevel"
                    value={level}
                    onChange={(e) =>
                      setLevel(e.target.value as DifficultyLevel | 'all')
                    }
                    className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
                  >
                    <option value="all">Tất cả mức độ</option>
                    <option value="Nhận biết">Cơ bản – Nhận biết</option>
                    <option value="Thông hiểu">Thông hiểu</option>
                    <option value="Vận dụng">Vận dụng</option>
                  </select>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => launchPractice(format, lessonId, level)}
              className="bg-blue-brand hover:bg-blue-hover text-white rounded-lg px-4 py-2.5 text-[16px] cursor-pointer transition-colors duration-150"
            >
              {format === 'essay' ? 'Hiển thị bài tự luận' : 'Bắt đầu luyện tập'}
            </button>

            {session?.kind === 'mcq' && (
              <QuizRunner
                questions={session.questions}
                quizKey={session.key}
                mode="practice"
                fellBackToAllLevels={session.fellBack}
                onComplete={(res) =>
                  onSaveAttempt({ mode: 'practice', format: 'mcq', ...res })
                }
                onRetry={() => launchPractice('mcq', lessonId, level)}
              />
            )}

            {session?.kind === 'tf' && (
              <TrueFalseRunner
                questions={session.questions}
                quizKey={session.key}
                mode="practice"
                fellBackToAllLevels={session.fellBack}
                onComplete={(res) =>
                  onSaveAttempt({ mode: 'practice', format: 'tf', ...res })
                }
                onRetry={() => launchPractice('tf', lessonId, level)}
              />
            )}

            {session?.kind === 'code' && (
              <CodePredictRunner
                questions={session.questions}
                quizKey={session.key}
                mode="practice"
                onComplete={(res) =>
                  onSaveAttempt({ mode: 'practice', format: 'code', ...res })
                }
                onRetry={() => launchPractice('code', lessonId, level)}
              />
            )}

            {session?.kind === 'essay' && (
              <div className="mt-5">
                <EssayList essays={session.questions} showScratchpad />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
