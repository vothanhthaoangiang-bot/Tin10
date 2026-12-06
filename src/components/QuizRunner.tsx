import { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { OPTION_LETTERS } from '../data/curriculum';
import { LessonPerf, Question, QuizMode } from '../types';

interface QuizResult {
  correct: number;
  total: number;
  score: number;
  topics: number[];
  lessonPerformance: Record<number, LessonPerf>;
}

interface QuizRunnerProps {
  questions: Question[];
  quizKey: number;
  mode: QuizMode;
  fellBackToAllLevels?: boolean;
  onComplete: (result: QuizResult) => void;
  onRetry: () => void;
}

export function QuizRunner({
  questions,
  quizKey,
  mode,
  fellBackToAllLevels = false,
  onComplete,
  onRetry,
}: QuizRunnerProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submittedResult, setSubmittedResult] = useState<QuizResult | null>(null);

  useEffect(() => {
    setAnswers({});
    setSubmittedResult(null);
  }, [quizKey]);

  if (questions.length === 0) {
    return (
      <div className="bg-notice-bg border border-[#edd084] rounded-lg px-4 py-3 mt-5 text-[16px]">
        Chưa có câu hỏi trong ngân hàng cho phạm vi đã chọn. Giáo viên có thể bổ
        sung câu hỏi theo bài.
      </div>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round((answeredCount / questions.length) * 100);

  const handleSelect = (qIndex: number, optIndex: number) => {
    if (submittedResult) return;
    setAnswers((prev) => ({ ...prev, [qIndex]: optIndex }));
  };

  const handleGrade = () => {
    if (submittedResult) return;
    let correct = 0;
    const lessonPerformance: Record<number, LessonPerf> = {};

    questions.forEach((q, idx) => {
      const selected = answers[idx] ?? -1;
      const isCorrect = selected === q.c;
      if (isCorrect) correct += 1;

      if (!lessonPerformance[q.l]) {
        lessonPerformance[q.l] = { correct: 0, total: 0 };
      }
      lessonPerformance[q.l].total += 1;
      if (isCorrect) {
        lessonPerformance[q.l].correct += 1;
      }
    });

    const score = Math.round((correct / questions.length) * 10 * 100) / 100;
    const topics = [...new Set(questions.map((q) => q.l))].sort((a, b) => a - b);
    const result: QuizResult = {
      correct,
      total: questions.length,
      score,
      topics,
      lessonPerformance,
    };

    setSubmittedResult(result);
    onComplete(result);
  };

  const getRemark = (score: number) => {
    if (score >= 8) return 'Kết quả tốt.';
    if (score >= 5) return 'Em cần tiếp tục củng cố kiến thức.';
    return 'Hãy xem lại bài học và luyện tập thêm.';
  };

  return (
    <div className="mt-5">
      {fellBackToAllLevels && (
        <div className="bg-notice-bg border border-[#edd084] rounded-lg px-4 py-2.5 mb-4 text-[15px]">
          Chưa có câu hỏi đúng mức độ đã chọn cho bài này; hệ thống đang hiển thị
          tất cả câu hỏi hiện có của bài.
        </div>
      )}

      <div className="mb-4">
        <div className="flex items-center justify-between text-[14px] text-muted mb-1.5 tabular-nums">
          <span>
            Tiến độ làm bài: {answeredCount}/{questions.length} câu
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
          aria-label="Tiến độ trả lời câu hỏi"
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

      <div className="space-y-3.5">
        {questions.map((q, qIdx) => {
          const chosen = answers[qIdx];
          const isGraded = submittedResult !== null;
          const isCorrect = isGraded && chosen === q.c;
          const isUnanswered = isGraded && chosen === undefined;

          return (
            <fieldset
              key={`${quizKey}-${q.id || qIdx}`}
              className="border border-line rounded-xl p-4 sm:p-5 bg-white"
            >
              <legend className="sr-only">
                Câu {qIdx + 1} ({q.level})
              </legend>
              <div className="flex flex-wrap items-center gap-2 text-[15px] text-navy2 font-bold mb-1.5">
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

              <p className="text-ink text-[18px] mb-3 leading-relaxed">{q.q}</p>

              {q.code && (
                <pre className="font-mono text-[14px] leading-[1.6] bg-[#0b203a] text-[#eef6ff] px-4 py-3 rounded-[10px] border border-[#1d3b60] overflow-x-auto whitespace-pre mb-3">
                  {q.code}
                </pre>
              )}

              <div className="space-y-2">
                {q.a.map((optText, optIdx) => {
                  const isPicked = chosen === optIdx;
                  const showRight = isGraded && optIdx === q.c;
                  const showWrong = isGraded && isPicked && optIdx !== q.c;

                  let optionStyle =
                    'bg-paper border-transparent hover:bg-[#e8f2fb]';
                  if (isPicked && !isGraded) {
                    optionStyle = 'bg-[#e3f1fc] border-blue-brand/50';
                  } else if (showRight) {
                    optionStyle = 'bg-good-bg border-[#7cc9a7] text-good-ink';
                  } else if (showWrong) {
                    optionStyle = 'bg-bad-bg border-[#e3a0a0] text-bad-ink';
                  }

                  return (
                    <label
                      key={optIdx}
                      className={`flex items-start gap-2.5 p-2.5 sm:px-3.5 rounded-lg border text-[17px] leading-snug transition-colors duration-150 ${
                        isGraded ? 'cursor-default' : 'cursor-pointer'
                      } ${optionStyle}`}
                    >
                      <input
                        type="radio"
                        name={`quiz_${quizKey}_${qIdx}`}
                        value={optIdx}
                        checked={isPicked}
                        disabled={isGraded}
                        onChange={() => handleSelect(qIdx, optIdx)}
                        className="mt-1.5 w-4 h-4 accent-blue-brand shrink-0"
                      />
                      <span>
                        <strong className="font-semibold">
                          {OPTION_LETTERS[optIdx]}.
                        </strong>{' '}
                        {optText}
                      </span>
                    </label>
                  );
                })}
              </div>

              {isGraded && (
                <div
                  className={`mt-3 p-3 rounded-lg flex items-start gap-2.5 text-[16px] ${
                    isCorrect
                      ? 'bg-good-bg text-good-ink'
                      : 'bg-bad-bg text-bad-ink'
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2
                      className="w-5 h-5 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="w-5 h-5 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <strong>
                      {isCorrect
                        ? 'Chính xác. '
                        : isUnanswered
                        ? `Chưa chọn đáp án (đáp án đúng: ${OPTION_LETTERS[q.c]}). `
                        : `Chưa chính xác (đáp án đúng: ${OPTION_LETTERS[q.c]}). `}
                    </strong>
                    {q.e}
                  </div>
                </div>
              )}
            </fieldset>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={submittedResult !== null}
          onClick={handleGrade}
          className="inline-flex items-center justify-center bg-gold hover:bg-gold-hover text-ink font-semibold rounded-lg px-5 py-2.5 text-[17px] cursor-pointer transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Nộp bài và xem kết quả
        </button>

        {submittedResult && (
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

      {submittedResult && (
        <div
          aria-live="polite"
          className="bg-white border-2 border-blue-brand/30 rounded-[14px] p-5 mt-5 shadow-[0_3px_12px_rgba(11,42,80,0.06)]"
        >
          <h3 className="text-navy2 text-[24px] font-bold mb-1.5 tabular-nums">
            Kết quả: {submittedResult.correct}/{submittedResult.total} câu ·{' '}
            {submittedResult.score}/10 điểm
          </h3>
          <p className="text-[17px] text-ink">
            {getRemark(submittedResult.score)}
          </p>
          <p className="text-[14px] text-muted mt-1">
            Kết quả đã được lưu vào hồ sơ học sinh trên trình duyệt hiện tại.
          </p>
        </div>
      )}
    </div>
  );
}
