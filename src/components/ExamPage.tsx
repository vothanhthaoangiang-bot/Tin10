import { useEffect, useState } from 'react';
import {
  CODE_PREDICT_BANK,
  EXAM_PRESET_LESSONS,
  EXAM_TYPE_OPTIONS,
  LESSONS_FLAT,
  TRUE_FALSE_BANK,
  selectCodePredictQuestions,
  selectQuestions,
  selectTrueFalseQuestions,
} from '../data/curriculum';
import {
  ActiveStudent,
  AuthMode,
  CodePredictQuestion,
  ExamFormat,
  ExamType,
  LessonPerf,
  Question,
  TrueFalseQuestion,
} from '../types';
import { CodePredictRunner } from './CodePredictRunner';
import { MixedExamRunner } from './MixedExamRunner';
import { QuizRunner } from './QuizRunner';
import { TrueFalseRunner } from './TrueFalseRunner';

interface ExamPageProps {
  currentStudent: ActiveStudent | null;
  allQuestions: Question[];
  onOpenAuth: (mode: AuthMode) => void;
  onNotify: (message: string, type?: 'info' | 'success' | 'error') => void;
  onSaveAttempt: (payload: {
    mode: 'exam';
    format: ExamFormat;
    correct: number;
    total: number;
    score: number;
    topics: number[];
    lessonPerformance: Record<number, LessonPerf>;
  }) => void;
}

type ActiveExam =
  | { kind: 'mixed'; key: number; mcqs: Question[]; tfs: TrueFalseQuestion[] }
  | { kind: 'mcq'; key: number; questions: Question[] }
  | { kind: 'tf'; key: number; questions: TrueFalseQuestion[] }
  | { kind: 'code'; key: number; questions: CodePredictQuestion[] };

export function ExamPage({
  currentStudent,
  allQuestions,
  onOpenAuth,
  onNotify,
  onSaveAttempt,
}: ExamPageProps) {
  const [examFormat, setExamFormat] = useState<ExamFormat>('mixed');
  const [examType, setExamType] = useState<ExamType>('mid2');
  const [questionCount, setQuestionCount] = useState<number>(12);
  const [tfCount, setTfCount] = useState<number>(4);
  const [singleLessonId, setSingleLessonId] = useState<number>(16);
  const [multiLessonIds, setMultiLessonIds] = useState<number[]>([16, 17, 18, 19]);
  const [activeExam, setActiveExam] = useState<ActiveExam | null>(null);

  useEffect(() => {
    if (!currentStudent) {
      setActiveExam(null);
    }
  }, [currentStudent]);

  const toggleMultiLesson = (id: number) => {
    setMultiLessonIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id].sort((a, b) => a - b)
    );
  };

  const handleStartExam = () => {
    if (!currentStudent) {
      onNotify('Hãy đăng nhập tài khoản học sinh trước.', 'error');
      return;
    }

    let ids: number[] = [];
    if (examType === 'single') {
      ids = [singleLessonId];
    } else if (examType === 'multi') {
      ids = multiLessonIds;
    } else {
      ids = EXAM_PRESET_LESSONS[examType];
    }

    if (ids.length === 0) {
      onNotify('Hãy chọn ít nhất một bài học để tạo đề kiểm tra.', 'error');
      return;
    }

    const key = Date.now() + Math.random();
    if (examFormat === 'mixed') {
      const mcqs = selectQuestions(allQuestions, ids, 'all', questionCount).questions;
      const tfs = selectTrueFalseQuestions(ids, 'all', tfCount).questions;
      setActiveExam({ kind: 'mixed', key, mcqs, tfs });
    } else if (examFormat === 'mcq') {
      const picked = selectQuestions(allQuestions, ids, 'all', questionCount);
      setActiveExam({ kind: 'mcq', key, questions: picked.questions });
    } else if (examFormat === 'tf') {
      const picked = selectTrueFalseQuestions(ids, 'all', tfCount);
      setActiveExam({ kind: 'tf', key, questions: picked.questions });
    } else {
      const picked = selectCodePredictQuestions(ids, questionCount);
      setActiveExam({ kind: 'code', key, questions: picked });
    }
  };

  const selectedPreset = EXAM_TYPE_OPTIONS.find((opt) => opt.value === examType);

  const countLabelForLesson = (id: number) => {
    const m = allQuestions.filter((q) => q.l === id).length;
    const t = TRUE_FALSE_BANK.filter((q) => q.l === id).length;
    const c = CODE_PREDICT_BANK.filter((q) => q.l === id).length;
    if (examFormat === 'mixed') {
      if (m + t === 0) return '';
      return ` (${m} TN, ${t} Đ/S)`;
    }
    if (examFormat === 'mcq') return m ? ` (${m} câu)` : '';
    if (examFormat === 'tf') return t ? ` (${t} câu)` : '';
    return c ? ` (${c} câu)` : '';
  };

  return (
    <section aria-label="Phòng kiểm tra">
      <div className="bg-white border border-line rounded-[14px] p-5 sm:p-6 my-4">
        <h2 className="text-navy2 text-[25px] font-bold mb-3">
          Nhánh 3 · Phòng kiểm tra
        </h2>

        {!currentStudent ? (
          <div className="bg-notice-bg border border-[#edd084] rounded-lg p-4">
            <p className="text-[17px] mb-3">
              Học sinh cần đăng nhập tài khoản học sinh trước khi bắt đầu bài
              kiểm tra.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="bg-blue-brand hover:bg-blue-hover text-white rounded-lg px-4 py-2 text-[16px] cursor-pointer transition-colors duration-150"
              >
                Đăng nhập
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className="bg-[#e8f2fb] hover:bg-[#d8e9f8] text-navy2 border border-[#c9dced] rounded-lg px-4 py-2 text-[16px] cursor-pointer transition-colors duration-150"
              >
                Đăng ký học sinh
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-ink text-[17px] mb-4">
              Học sinh: <strong>{currentStudent.name}</strong> · Lớp{' '}
              <strong>{currentStudent.cl}</strong>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label
                  htmlFor="examFormat"
                  className="block font-bold text-[16px] mb-1.5 text-ink"
                >
                  Dạng đề kiểm tra
                </label>
                <select
                  id="examFormat"
                  value={examFormat}
                  onChange={(e) => {
                    const next = e.target.value as ExamFormat;
                    setExamFormat(next);
                    setActiveExam(null);
                    if (next === 'code' && (examType === 'mid1' || examType === 'final1')) {
                      setExamType('mid2');
                    }
                  }}
                  className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
                >
                  <option value="mixed">Chuẩn GDPT 2018 (TN + Đúng/Sai)</option>
                  <option value="mcq">Chỉ Trắc nghiệm 4 lựa chọn</option>
                  <option value="tf">Chỉ Trắc nghiệm Đúng / Sai</option>
                  <option value="code">Đoán kết quả Code Python (CĐ5)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="examType"
                  className="block font-bold text-[16px] mb-1.5 text-ink"
                >
                  Phạm vi kiểm tra
                </label>
                <select
                  id="examType"
                  value={examType}
                  onChange={(e) => setExamType(e.target.value as ExamType)}
                  className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
                >
                  {EXAM_TYPE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                      {opt.description ? ` (${opt.description})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              {examFormat === 'mixed' ? (
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label
                      htmlFor="examCount"
                      className="block font-bold text-[15px] mb-1.5 text-ink"
                    >
                      Số câu TN
                    </label>
                    <select
                      id="examCount"
                      value={questionCount}
                      onChange={(e) => setQuestionCount(Number(e.target.value))}
                      className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[15.5px] focus:outline-none focus:border-blue-brand"
                    >
                      <option value={8}>8</option>
                      <option value={12}>12</option>
                      <option value={16}>16</option>
                      <option value={24}>24</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="examTfCount"
                      className="block font-bold text-[15px] mb-1.5 text-ink"
                    >
                      Số câu Đ/S
                    </label>
                    <select
                      id="examTfCount"
                      value={tfCount}
                      onChange={(e) => setTfCount(Number(e.target.value))}
                      className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[15.5px] focus:outline-none focus:border-blue-brand"
                    >
                      <option value={2}>2 (8 ý)</option>
                      <option value={4}>4 (16 ý)</option>
                      <option value={6}>6 (24 ý)</option>
                    </select>
                  </div>
                </div>
              ) : examFormat === 'tf' ? (
                <div>
                  <label
                    htmlFor="examTfCount"
                    className="block font-bold text-[16px] mb-1.5 text-ink"
                  >
                    Số câu Đúng / Sai
                  </label>
                  <select
                    id="examTfCount"
                    value={tfCount}
                    onChange={(e) => setTfCount(Number(e.target.value))}
                    className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
                  >
                    <option value={4}>4 câu (16 ý)</option>
                    <option value={6}>6 câu (24 ý)</option>
                    <option value={8}>8 câu (32 ý)</option>
                    <option value={10}>10 câu (40 ý)</option>
                  </select>
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="examCount"
                    className="block font-bold text-[16px] mb-1.5 text-ink"
                  >
                    Số câu hỏi
                  </label>
                  <select
                    id="examCount"
                    value={questionCount}
                    onChange={(e) => setQuestionCount(Number(e.target.value))}
                    className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
                  >
                    <option value={10}>10</option>
                    <option value={12}>12</option>
                    <option value={15}>15</option>
                    <option value={20}>20</option>
                    <option value={25}>25</option>
                  </select>
                </div>
              )}
            </div>

            {examType === 'single' && (
              <div className="mb-4">
                <label
                  htmlFor="examLesson"
                  className="block font-bold text-[16px] mb-1.5 text-ink"
                >
                  Chọn bài
                </label>
                <select
                  id="examLesson"
                  value={singleLessonId}
                  onChange={(e) => setSingleLessonId(Number(e.target.value))}
                  className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
                >
                  {LESSONS_FLAT.map((lesson) => (
                    <option key={lesson.id} value={lesson.id}>
                      Bài {lesson.id}. {lesson.title}
                      {countLabelForLesson(lesson.id)}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {examType === 'multi' && (
              <div className="mb-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="font-bold text-[16px] text-ink">
                    Chọn nhiều bài ({multiLessonIds.length} bài đã chọn)
                  </span>
                  <div className="flex items-center gap-3 text-[14px]">
                    <button
                      type="button"
                      onClick={() =>
                        setMultiLessonIds(LESSONS_FLAT.map((l) => l.id))
                      }
                      className="text-blue-brand hover:underline cursor-pointer"
                    >
                      Chọn tất cả
                    </button>
                    <span className="text-muted" aria-hidden="true">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={() => setMultiLessonIds([])}
                      className="text-muted hover:text-ink hover:underline cursor-pointer"
                    >
                      Bỏ chọn
                    </button>
                  </div>
                </div>
                <div className="border border-[#b9c9d9] rounded-lg max-h-56 overflow-y-auto lesson-scroll p-2 bg-[#fbfdff] grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {LESSONS_FLAT.map((lesson) => {
                    const checked = multiLessonIds.includes(lesson.id);
                    const lbl = countLabelForLesson(lesson.id);
                    return (
                      <label
                        key={lesson.id}
                        className={`flex items-start gap-2 px-2.5 py-1.5 rounded-md text-[15px] cursor-pointer transition-colors ${
                          checked ? 'bg-[#e8f3fc] text-[#064a7b]' : 'hover:bg-paper'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleMultiLesson(lesson.id)}
                          className="mt-1 w-4 h-4 accent-blue-brand shrink-0"
                        />
                        <span className="leading-snug">
                          Bài {lesson.id}. {lesson.title}
                          {lbl && (
                            <span className="text-muted text-[12.5px] tabular-nums">
                              {lbl}
                            </span>
                          )}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {selectedPreset?.description && (
              <p className="text-[15px] text-[#14517e] mb-2">
                Phạm vi đề tham khảo: <strong>{selectedPreset.description}</strong>
              </p>
            )}

            <p className="text-muted text-[15.5px] mb-4">
              Đề chuẩn GDPT 2018 kết hợp Phần I (Trắc nghiệm 4 lựa chọn – 6
              điểm) và Phần II (Đúng/Sai – 4 điểm, chấm theo thang 0,1 / 0,25 /
              0,5 / 1,0 mỗi câu).
            </p>

            <button
              type="button"
              onClick={handleStartExam}
              className="bg-gold hover:bg-gold-hover text-ink font-semibold rounded-lg px-5 py-2.5 text-[16px] cursor-pointer transition-colors duration-150"
            >
              Tạo bài kiểm tra
            </button>

            {activeExam?.kind === 'mixed' && (
              <MixedExamRunner
                mcqQuestions={activeExam.mcqs}
                tfQuestions={activeExam.tfs}
                quizKey={activeExam.key}
                onComplete={(res) =>
                  onSaveAttempt({
                    mode: 'exam',
                    format: 'mixed',
                    correct: res.correct,
                    total: res.total,
                    score: res.score,
                    topics: res.topics,
                    lessonPerformance: res.lessonPerformance,
                  })
                }
                onRetry={handleStartExam}
              />
            )}

            {activeExam?.kind === 'mcq' && (
              <QuizRunner
                questions={activeExam.questions}
                quizKey={activeExam.key}
                mode="exam"
                onComplete={(res) =>
                  onSaveAttempt({ mode: 'exam', format: 'mcq', ...res })
                }
                onRetry={handleStartExam}
              />
            )}

            {activeExam?.kind === 'tf' && (
              <TrueFalseRunner
                questions={activeExam.questions}
                quizKey={activeExam.key}
                mode="exam"
                onComplete={(res) =>
                  onSaveAttempt({ mode: 'exam', format: 'tf', ...res })
                }
                onRetry={handleStartExam}
              />
            )}

            {activeExam?.kind === 'code' && (
              <CodePredictRunner
                questions={activeExam.questions}
                quizKey={activeExam.key}
                mode="exam"
                onComplete={(res) =>
                  onSaveAttempt({ mode: 'exam', format: 'code', ...res })
                }
                onRetry={handleStartExam}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
