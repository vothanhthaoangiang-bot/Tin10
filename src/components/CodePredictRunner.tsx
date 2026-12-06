import { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { isCodeAnswerCorrect } from '../data/curriculum';
import { CodePredictQuestion, LessonPerf, QuizMode } from '../types';

export interface CodePredictResult {
  correct: number;
  total: number;
  score: number;
  topics: number[];
  lessonPerformance: Record<number, LessonPerf>;
}

interface CodePredictRunnerProps {
  questions: CodePredictQuestion[];
  quizKey: number;
  mode: QuizMode;
  onComplete: (result: CodePredictResult) => void;
  onRetry: () => void;
}

export function CodePredictRunner({
  questions,
  quizKey,
  mode,
  onComplete,
  onRetry,
}: CodePredictRunnerProps) {
  const [inputs, setInputs] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState<CodePredictResult | null>(null);

  useEffect(() => {
    setInputs({});
    setSubmitted(null);
  }, [quizKey]);

  if (questions.length === 0) {
    return (
      <div className="bg-notice-bg border border-[#edd084] rounded-lg px-4 py-3 mt-5 text-[16px]">
        Dạng bài Đoán kết quả Code Python hiện có cho toàn bộ Chủ đề 5 (từ Bài
        16 đến Bài 32, 5 câu/bài).
      </div>
    );
  }

  const answeredCount = questions.filter(
    (_, idx) => (inputs[idx] || '').trim().length > 0
  ).length;
  const progressPct = Math.round((answeredCount / questions.length) * 100);

  const handleGrade = () => {
    if (submitted) return;
    let correct = 0;
    const lessonPerformance: Record<number, LessonPerf> = {};

    questions.forEach((q, idx) => {
      const ok = isCodeAnswerCorrect(inputs[idx] || '', q);
      if (ok) correct += 1;
      if (!lessonPerformance[q.l]) {
        lessonPerformance[q.l] = { correct: 0, total: 0 };
      }
      lessonPerformance[q.l].total += 1;
      if (ok) lessonPerformance[q.l].correct += 1;
    });

    const score = Math.round((correct / questions.length) * 10 * 100) / 100;
    const topics = [...new Set(questions.map((q) => q.l))].sort((a, b) => a - b);
    const res: CodePredictResult = {
      correct,
      total: questions.length,
      score,
      topics,
      lessonPerformance,
    };
    setSubmitted(res);
    onComplete(res);
  };

  return (
    <div className="mt-5">
      <div className="bg-[#f1f6fb] border border-line rounded-lg px-4 py-2.5 mb-4 text-[14.5px] text-navy2">
        <strong>Hướng dẫn nhập kết quả:</strong> Nhập chính xác nội dung Python
        in ra màn hình (không cần dấu ngoặc kép bao ngoài). Với đoạn mã phát
        sinh lỗi, chỉ cần nhập tên mã lỗi (ví dụ:{' '}
        <code className="font-mono text-[0.9em] bg-white px-1.5 py-0.5 rounded border border-line">
          ZeroDivisionError
        </code>
        ,{' '}
        <code className="font-mono text-[0.9em] bg-white px-1.5 py-0.5 rounded border border-line">
          IndexError
        </code>
        ).
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between text-[14px] text-muted mb-1.5 tabular-nums">
          <span>
            Tiến độ trả lời: {answeredCount}/{questions.length} câu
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
          aria-label="Tiến độ trả lời bài tập đoán kết quả code"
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
        {questions.map((q, idx) => {
          const isGraded = submitted !== null;
          const userVal = inputs[idx] || '';
          const ok = isGraded && isCodeAnswerCorrect(userVal, q);
          const isMultiline = q.output.includes('\n');

          return (
            <div
              key={`${quizKey}-${q.id}`}
              className="border border-line rounded-xl p-4 sm:p-5 bg-white"
            >
              <div className="flex flex-wrap items-center gap-2 text-[15px] text-navy2 font-bold mb-2">
                <span>Câu {idx + 1} · Đoán kết quả Code Python</span>
                {mode === 'exam' && (
                  <>
                    <span className="text-muted font-normal" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-muted font-normal">Bài {q.l}</span>
                  </>
                )}
              </div>

              <pre className="font-mono text-[14px] leading-[1.6] bg-[#0b203a] text-[#eef6ff] px-4 py-3 rounded-[10px] border border-[#1d3b60] overflow-x-auto whitespace-pre mb-3">
                {q.code}
              </pre>

              <label
                htmlFor={`cp_${quizKey}_${idx}`}
                className="block text-[15px] font-semibold text-ink mb-1"
              >
                {q.isError
                  ? 'Dự đoán kết quả hoặc tên lỗi phát sinh:'
                  : isMultiline
                  ? 'Dự đoán kết quả in ra (có thể xuống dòng):'
                  : 'Dự đoán kết quả in ra màn hình:'}
              </label>

              {isMultiline ? (
                <textarea
                  id={`cp_${quizKey}_${idx}`}
                  rows={3}
                  disabled={isGraded}
                  value={userVal}
                  onChange={(e) =>
                    setInputs((prev) => ({ ...prev, [idx]: e.target.value }))
                  }
                  placeholder="Nhập từng dòng kết quả..."
                  className="w-full font-mono text-[15px] p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink focus:outline-none focus:border-blue-brand disabled:bg-paper"
                />
              ) : (
                <input
                  id={`cp_${quizKey}_${idx}`}
                  type="text"
                  disabled={isGraded}
                  value={userVal}
                  onChange={(e) =>
                    setInputs((prev) => ({ ...prev, [idx]: e.target.value }))
                  }
                  placeholder={
                    q.isError
                      ? 'VD: ZeroDivisionError'
                      : 'Nhập kết quả xuất màn hình...'
                  }
                  className="w-full font-mono text-[15px] p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink focus:outline-none focus:border-blue-brand disabled:bg-paper"
                />
              )}

              {isGraded && (
                <div
                  className={`mt-3 p-3 rounded-lg flex items-start gap-2.5 text-[15.5px] ${
                    ok ? 'bg-good-bg text-good-ink' : 'bg-bad-bg text-bad-ink'
                  }`}
                >
                  {ok ? (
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
                  <div className="space-y-1 flex-1 min-w-0">
                    <div>
                      <strong>
                        {ok
                          ? 'Chính xác. '
                          : userVal.trim() === ''
                          ? 'Chưa nhập đáp án. '
                          : 'Chưa chính xác. '}
                      </strong>
                      Đáp án chuẩn:
                    </div>
                    <pre className="font-mono text-[13.5px] bg-white/80 text-ink px-2.5 py-1.5 rounded border border-black/10 overflow-x-auto whitespace-pre-wrap">
                      {q.output}
                    </pre>
                    <p className="text-[15px] leading-relaxed">
                      <strong>Giải thích:</strong> {q.explain}
                    </p>
                  </div>
                </div>
              )}
            </div>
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
          Kiểm tra và chấm điểm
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
            Kết quả: {submitted.correct}/{submitted.total} câu ·{' '}
            {submitted.score}/10 điểm
          </h3>
          <p className="text-[14px] text-muted mt-1">
            Kết quả đã được lưu vào hồ sơ học sinh trên trình duyệt hiện tại.
          </p>
        </div>
      )}
    </div>
  );
}
