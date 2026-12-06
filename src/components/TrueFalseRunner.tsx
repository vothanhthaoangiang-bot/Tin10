import { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { STATEMENT_LETTERS, scoreTrueFalseQuestion } from '../data/curriculum';
import { LessonPerf, QuizMode, TrueFalseQuestion } from '../types';
import { RichText } from './RichText';

export interface TrueFalseResult {
  correct: number; // total correct statements
  total: number; // total statements (questions.length * 4)
  score: number; // out of 10 using GDPT 2018 rubric
  rawPoints: number; // out of questions.length
  topics: number[];
  lessonPerformance: Record<number, LessonPerf>;
}

interface TrueFalseRunnerProps {
  questions: TrueFalseQuestion[];
  quizKey: number;
  mode: QuizMode;
  fellBackToAllLevels?: boolean;
  onComplete: (result: TrueFalseResult) => void;
  onRetry: () => void;
}

export function TrueFalseRunner({
  questions,
  quizKey,
  mode,
  fellBackToAllLevels = false,
  onComplete,
  onRetry,
}: TrueFalseRunnerProps) {
  // key: `${qIdx}-${sIdx}` -> boolean
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState<TrueFalseResult | null>(null);

  useEffect(() => {
    setAnswers({});
    setSubmitted(null);
  }, [quizKey]);

  if (questions.length === 0) {
    return (
      <div className="bg-notice-bg border border-[#edd084] rounded-lg px-4 py-3 mt-5 text-[16px]">
        Chưa có câu hỏi Đúng / Sai cho phạm vi bài học đã chọn. Các bài có ngân
        hàng Đúng / Sai gồm: Bài 1–4, 8, 9, 11 và Bài 16–32.
      </div>
    );
  }

  const totalStatements = questions.length * 4;
  const answeredStatements = Object.keys(answers).length;
  const progressPct = Math.round((answeredStatements / totalStatements) * 100);

  const pick = (qIdx: number, sIdx: number, val: boolean) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [`${qIdx}-${sIdx}`]: val }));
  };

  const handleGrade = () => {
    if (submitted) return;
    let totalCorrectStatements = 0;
    let totalRawPoints = 0;
    const lessonPerformance: Record<number, LessonPerf> = {};

    questions.forEach((q, qIdx) => {
      let qCorrect = 0;
      q.statements.forEach((st, sIdx) => {
        const chosen = answers[`${qIdx}-${sIdx}`];
        if (chosen === st.isTrue) {
          qCorrect += 1;
          totalCorrectStatements += 1;
        }
      });
      const pts = scoreTrueFalseQuestion(qCorrect);
      totalRawPoints += pts;

      if (!lessonPerformance[q.l]) {
        lessonPerformance[q.l] = { correct: 0, total: 0 };
      }
      lessonPerformance[q.l].correct += qCorrect;
      lessonPerformance[q.l].total += 4;
    });

    const score =
      Math.round((totalRawPoints / questions.length) * 10 * 100) / 100;
    const topics = [...new Set(questions.map((q) => q.l))].sort((a, b) => a - b);

    const res: TrueFalseResult = {
      correct: totalCorrectStatements,
      total: totalStatements,
      score,
      rawPoints: Math.round(totalRawPoints * 100) / 100,
      topics,
      lessonPerformance,
    };
    setSubmitted(res);
    onComplete(res);
  };

  return (
    <div className="mt-5">
      {fellBackToAllLevels && (
        <div className="bg-notice-bg border border-[#edd084] rounded-lg px-4 py-2.5 mb-4 text-[15px]">
          Chưa có câu Đúng / Sai đúng mức độ đã chọn cho bài này; hệ thống đang
          hiển thị tất cả câu Đúng / Sai hiện có.
        </div>
      )}

      <div className="bg-[#f1f6fb] border border-line rounded-lg px-4 py-2.5 mb-4 text-[14.5px] text-navy2">
        <strong>Thang điểm Đúng / Sai (GDPT 2018):</strong> Trong mỗi câu 4 ý —
        đúng 1 ý: 0,1 điểm · 2 ý: 0,25 điểm · 3 ý: 0,5 điểm · 4 ý: 1,0 điểm
        (quy đổi về thang 10).
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between text-[14px] text-muted mb-1.5 tabular-nums">
          <span>
            Tiến độ trả lời: {answeredStatements}/{totalStatements} ý (
            {questions.length} câu)
          </span>
          <span>{progressPct}%</span>
        </div>
        <svg
          className="w-full h-2.5 rounded-full overflow-hidden block"
          viewBox="0 0 100 10"
          preserveAspectRatio="none"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Tiến độ trả lời câu hỏi Đúng Sai"
        >
          <rect x="0" y="0" width="100" height="10" rx="5" fill="#e3ebf4" />
          <rect
            x="0"
            y="0"
            width={progressPct}
            height="10"
            rx="5"
            fill="#55d6e8"
          />
        </svg>
      </div>

      <div className="space-y-4">
        {questions.map((q, qIdx) => {
          const isGraded = submitted !== null;
          let qCorrect = 0;
          if (isGraded) {
            q.statements.forEach((st, sIdx) => {
              if (answers[`${qIdx}-${sIdx}`] === st.isTrue) qCorrect += 1;
            });
          }
          const qPts = scoreTrueFalseQuestion(qCorrect);

          return (
            <fieldset
              key={`${quizKey}-${q.id}`}
              className="border border-line rounded-xl p-4 sm:p-5 bg-white"
            >
              <legend className="sr-only">
                Câu {qIdx + 1} Đúng/Sai ({q.level})
              </legend>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[15px] text-navy2 font-bold mb-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span>
                    Câu {qIdx + 1} ({q.level})
                  </span>
                  {mode === 'exam' && (
                    <>
                      <span className="text-muted font-normal" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-muted font-normal">Bài {q.l}</span>
                    </>
                  )}
                </div>
                {isGraded && (
                  <span className="text-[14px] font-semibold text-blue-brand tabular-nums">
                    Đúng {qCorrect}/4 ý ({qPts} điểm)
                  </span>
                )}
              </div>

              <p className="text-ink text-[18px] mb-3 leading-relaxed">
                <RichText text={q.stem} />
              </p>

              <div className="space-y-2">
                {q.statements.map((st, sIdx) => {
                  const chosen = answers[`${qIdx}-${sIdx}`];
                  const isCorrect = isGraded && chosen === st.isTrue;
                  const isWrong = isGraded && chosen !== st.isTrue;

                  let rowClass = 'bg-paper border-line/70';
                  if (isCorrect) rowClass = 'bg-good-bg border-[#7cc9a7]';
                  else if (isWrong) rowClass = 'bg-bad-bg border-[#e3a0a0]';

                  return (
                    <div
                      key={sIdx}
                      className={`border rounded-lg px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${rowClass}`}
                    >
                      <div className="text-[16.5px] leading-snug text-ink flex-1">
                        <strong className="font-semibold text-navy2">
                          {STATEMENT_LETTERS[sIdx]})
                        </strong>{' '}
                        <RichText text={st.text} />
                        {isGraded && (
                          <div
                            className={`mt-1 text-[14px] flex items-center gap-1.5 font-semibold ${
                              isCorrect ? 'text-good-ink' : 'text-bad-ink'
                            }`}
                          >
                            {isCorrect ? (
                              <CheckCircle2
                                className="w-4 h-4 shrink-0"
                                aria-hidden="true"
                              />
                            ) : (
                              <XCircle
                                className="w-4 h-4 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            <span>
                              {isCorrect
                                ? `Chính xác (${st.isTrue ? 'Đúng' : 'Sai'})`
                                : chosen === undefined
                                ? `Chưa chọn · Đáp án: ${st.isTrue ? 'Đúng' : 'Sai'}`
                                : `Chưa chính xác · Đáp án: ${st.isTrue ? 'Đúng' : 'Sai'}`}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="inline-flex items-center gap-1.5 shrink-0">
                        {[
                          { label: 'Đúng', value: true },
                          { label: 'Sai', value: false },
                        ].map((opt) => {
                          const active = chosen === opt.value;
                          let btnClass =
                            'bg-white text-ink border-[#b9c9d9] hover:bg-[#e8f2fb]';
                          if (active && !isGraded) {
                            btnClass =
                              'bg-blue-brand text-white border-blue-brand font-semibold';
                          } else if (isGraded && opt.value === st.isTrue) {
                            btnClass =
                              'bg-[#13734f] text-white border-[#13734f] font-semibold';
                          } else if (isGraded && active && opt.value !== st.isTrue) {
                            btnClass =
                              'bg-bad-ink text-white border-bad-ink font-semibold';
                          }
                          return (
                            <button
                              key={opt.label}
                              type="button"
                              disabled={isGraded}
                              aria-pressed={active}
                              onClick={() => pick(qIdx, sIdx, opt.value)}
                              className={`px-3 py-1 rounded-md border text-[15px] transition-colors ${
                                isGraded ? 'cursor-default' : 'cursor-pointer'
                              } ${btnClass}`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </fieldset>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={submitted !== null}
          onClick={handleGrade}
          className="inline-flex items-center justify-center bg-gold hover:bg-gold-hover text-ink font-semibold rounded-lg px-5 py-2.5 text-[17px] cursor-pointer transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Nộp bài và xem kết quả
        </button>

        {submitted && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 bg-[#e8f2fb] hover:bg-[#d8e9f8] text-navy2 border border-[#c9dced] rounded-lg px-4 py-2.5 text-[16px] cursor-pointer transition-colors duration-150"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Làm đề mới</span>
          </button>
        )}
      </div>

      {submitted && (
        <div
          aria-live="polite"
          className="bg-white border-2 border-blue-brand/30 rounded-[14px] p-5 mt-5 shadow-[0_3px_12px_rgba(11,42,80,0.06)]"
        >
          <h3 className="text-navy2 text-[24px] font-bold mb-1.5 tabular-nums">
            Kết quả: {submitted.correct}/{submitted.total} ý đúng ·{' '}
            {submitted.score}/10 điểm
          </h3>
          <p className="text-[16px] text-ink tabular-nums">
            Điểm thô theo thang GDPT 2018: {submitted.rawPoints}/{questions.length}{' '}
            điểm (quy đổi thang 10).
          </p>
          <p className="text-[14px] text-muted mt-1">
            Kết quả đã được lưu vào hồ sơ học sinh trên trình duyệt hiện tại.
          </p>
        </div>
      )}
    </div>
  );
}
