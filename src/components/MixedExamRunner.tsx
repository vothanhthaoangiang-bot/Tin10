import { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import {
  OPTION_LETTERS,
  STATEMENT_LETTERS,
  scoreTrueFalseQuestion,
} from '../data/curriculum';
import { LessonPerf, Question, TrueFalseQuestion } from '../types';
import { RichText } from './RichText';

export interface MixedExamResult {
  correct: number;
  total: number;
  score: number;
  mcqCorrect: number;
  mcqTotal: number;
  mcqScore: number;
  tfCorrectStatements: number;
  tfTotalStatements: number;
  tfScore: number;
  topics: number[];
  lessonPerformance: Record<number, LessonPerf>;
}

interface MixedExamRunnerProps {
  mcqQuestions: Question[];
  tfQuestions: TrueFalseQuestion[];
  quizKey: number;
  onComplete: (result: MixedExamResult) => void;
  onRetry: () => void;
}

export function MixedExamRunner({
  mcqQuestions,
  tfQuestions,
  quizKey,
  onComplete,
  onRetry,
}: MixedExamRunnerProps) {
  const [mcqAnswers, setMcqAnswers] = useState<Record<number, number>>({});
  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState<MixedExamResult | null>(null);

  useEffect(() => {
    setMcqAnswers({});
    setTfAnswers({});
    setSubmitted(null);
  }, [quizKey]);

  if (mcqQuestions.length === 0 && tfQuestions.length === 0) {
    return (
      <div className="bg-notice-bg border border-[#edd084] rounded-lg px-4 py-3 mt-5 text-[16px]">
        Chưa có câu hỏi trong ngân hàng cho phạm vi bài học đã chọn.
      </div>
    );
  }

  const totalUnits = mcqQuestions.length + tfQuestions.length * 4;
  const answeredUnits =
    Object.keys(mcqAnswers).length + Object.keys(tfAnswers).length;
  const progressPct = totalUnits
    ? Math.round((answeredUnits / totalUnits) * 100)
    : 0;

  // Weighting: if both parts exist, 60% MCQ (6.0đ) + 40% TF (4.0đ) following GDPT 2018 structure
  const hasBoth = mcqQuestions.length > 0 && tfQuestions.length > 0;
  const mcqMaxPoints = hasBoth ? 6 : mcqQuestions.length > 0 ? 10 : 0;
  const tfMaxPoints = hasBoth ? 4 : tfQuestions.length > 0 ? 10 : 0;

  const handleGrade = () => {
    if (submitted) return;
    let mcqCorrect = 0;
    const lessonPerformance: Record<number, LessonPerf> = {};

    mcqQuestions.forEach((q, idx) => {
      const ok = mcqAnswers[idx] === q.c;
      if (ok) mcqCorrect += 1;
      if (!lessonPerformance[q.l]) {
        lessonPerformance[q.l] = { correct: 0, total: 0 };
      }
      lessonPerformance[q.l].total += 1;
      if (ok) lessonPerformance[q.l].correct += 1;
    });

    let tfCorrectStatements = 0;
    let tfRawSum = 0;
    tfQuestions.forEach((q, qIdx) => {
      let qOk = 0;
      q.statements.forEach((st, sIdx) => {
        if (tfAnswers[`${qIdx}-${sIdx}`] === st.isTrue) {
          qOk += 1;
          tfCorrectStatements += 1;
        }
      });
      tfRawSum += scoreTrueFalseQuestion(qOk);
      if (!lessonPerformance[q.l]) {
        lessonPerformance[q.l] = { correct: 0, total: 0 };
      }
      lessonPerformance[q.l].total += 4;
      lessonPerformance[q.l].correct += qOk;
    });

    const mcqScore = mcqQuestions.length
      ? (mcqCorrect / mcqQuestions.length) * mcqMaxPoints
      : 0;
    const tfScore = tfQuestions.length
      ? (tfRawSum / tfQuestions.length) * tfMaxPoints
      : 0;
    const totalScore = Math.round((mcqScore + tfScore) * 100) / 100;

    const topics = [
      ...new Set([
        ...mcqQuestions.map((q) => q.l),
        ...tfQuestions.map((q) => q.l),
      ]),
    ].sort((a, b) => a - b);

    const res: MixedExamResult = {
      correct: mcqCorrect + tfCorrectStatements,
      total: totalUnits,
      score: totalScore,
      mcqCorrect,
      mcqTotal: mcqQuestions.length,
      mcqScore: Math.round(mcqScore * 100) / 100,
      tfCorrectStatements,
      tfTotalStatements: tfQuestions.length * 4,
      tfScore: Math.round(tfScore * 100) / 100,
      topics,
      lessonPerformance,
    };

    setSubmitted(res);
    onComplete(res);
  };

  return (
    <div className="mt-5">
      <div className="bg-[#f1f6fb] border border-line rounded-lg px-4 py-2.5 mb-4 text-[14.5px] text-navy2 tabular-nums">
        <strong>Cấu trúc đề GDPT 2018:</strong>{' '}
        {mcqQuestions.length > 0 && (
          <span>
            Phần I: {mcqQuestions.length} câu Trắc nghiệm ({mcqMaxPoints} điểm)
          </span>
        )}
        {hasBoth && <span aria-hidden="true"> · </span>}
        {tfQuestions.length > 0 && (
          <span>
            Phần II: {tfQuestions.length} câu Đúng/Sai –{' '}
            {tfQuestions.length * 4} ý ({tfMaxPoints} điểm; mỗi câu đúng 1/2/3/4
            ý đạt 0,1/0,25/0,5/1,0 tỉ lệ)
          </span>
        )}
      </div>

      <div className="mb-5">
        <div className="flex items-center justify-between text-[14px] text-muted mb-1.5 tabular-nums">
          <span>
            Tiến độ hoàn thành: {answeredUnits}/{totalUnits} mục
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
          aria-label="Tiến độ bài kiểm tra tổng hợp"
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

      {mcqQuestions.length > 0 && (
        <div className="mb-6">
          <h3 className="text-navy2 text-[19px] font-bold pb-2 mb-3 border-b-2 border-blue-brand/25">
            Phần I. Trắc nghiệm nhiều lựa chọn ({mcqQuestions.length} câu ·{' '}
            {mcqMaxPoints} điểm)
          </h3>
          <div className="space-y-3.5">
            {mcqQuestions.map((q, qIdx) => {
              const chosen = mcqAnswers[qIdx];
              const isGraded = submitted !== null;
              const isCorrect = isGraded && chosen === q.c;

              return (
                <fieldset
                  key={`${quizKey}-m-${q.id || qIdx}`}
                  className="border border-line rounded-xl p-4 sm:p-5 bg-white"
                >
                  <legend className="sr-only">
                    Phần I - Câu {qIdx + 1}
                  </legend>
                  <div className="flex flex-wrap items-center gap-2 text-[14.5px] text-navy2 font-bold mb-1.5">
                    <span>
                      Câu {qIdx + 1} ({q.level})
                    </span>
                    <span className="text-muted font-normal" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-muted font-normal">Bài {q.l}</span>
                  </div>
                  <p className="text-ink text-[17.5px] mb-3 leading-relaxed">
                    {q.q}
                  </p>
                  {q.code && (
                    <pre className="font-mono text-[13.5px] leading-[1.6] bg-[#0b203a] text-[#eef6ff] px-4 py-3 rounded-[10px] border border-[#1d3b60] overflow-x-auto whitespace-pre mb-3">
                      {q.code}
                    </pre>
                  )}
                  <div className="space-y-2">
                    {q.a.map((optText, optIdx) => {
                      const isPicked = chosen === optIdx;
                      const showRight = isGraded && optIdx === q.c;
                      const showWrong = isGraded && isPicked && optIdx !== q.c;
                      let style = 'bg-paper border-transparent hover:bg-[#e8f2fb]';
                      if (isPicked && !isGraded) {
                        style = 'bg-[#e3f1fc] border-blue-brand/50';
                      } else if (showRight) {
                        style = 'bg-good-bg border-[#7cc9a7] text-good-ink';
                      } else if (showWrong) {
                        style = 'bg-bad-bg border-[#e3a0a0] text-bad-ink';
                      }
                      return (
                        <label
                          key={optIdx}
                          className={`flex items-start gap-2.5 p-2.5 sm:px-3.5 rounded-lg border text-[16.5px] leading-snug transition-colors ${
                            isGraded ? 'cursor-default' : 'cursor-pointer'
                          } ${style}`}
                        >
                          <input
                            type="radio"
                            name={`mix_${quizKey}_${qIdx}`}
                            checked={isPicked}
                            disabled={isGraded}
                            onChange={() =>
                              setMcqAnswers((prev) => ({
                                ...prev,
                                [qIdx]: optIdx,
                              }))
                            }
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
                      className={`mt-3 p-3 rounded-lg flex items-start gap-2 text-[15px] ${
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
                            : `Đáp án đúng: ${OPTION_LETTERS[q.c]}. `}
                        </strong>
                        {q.e}
                      </div>
                    </div>
                  )}
                </fieldset>
              );
            })}
          </div>
        </div>
      )}

      {tfQuestions.length > 0 && (
        <div className="mb-5">
          <h3 className="text-navy2 text-[19px] font-bold pb-2 mb-3 border-b-2 border-blue-brand/25">
            Phần II. Trắc nghiệm Đúng / Sai ({tfQuestions.length} câu ·{' '}
            {tfMaxPoints} điểm)
          </h3>
          <div className="space-y-4">
            {tfQuestions.map((q, qIdx) => {
              const isGraded = submitted !== null;
              let qCorrect = 0;
              if (isGraded) {
                q.statements.forEach((st, sIdx) => {
                  if (tfAnswers[`${qIdx}-${sIdx}`] === st.isTrue) qCorrect += 1;
                });
              }

              return (
                <fieldset
                  key={`${quizKey}-tf-${q.id}`}
                  className="border border-line rounded-xl p-4 sm:p-5 bg-white"
                >
                  <legend className="sr-only">
                    Phần II - Câu {qIdx + 1}
                  </legend>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[14.5px] text-navy2 font-bold mb-1.5">
                    <div className="flex items-center gap-2">
                      <span>
                        Câu {qIdx + 1} ({q.level})
                      </span>
                      <span className="text-muted font-normal" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-muted font-normal">Bài {q.l}</span>
                    </div>
                    {isGraded && (
                      <span className="text-[14px] text-blue-brand font-semibold tabular-nums">
                        Đúng {qCorrect}/4 ý (hệ số{' '}
                        {scoreTrueFalseQuestion(qCorrect)})
                      </span>
                    )}
                  </div>
                  <p className="text-ink text-[17.5px] mb-3 leading-relaxed">
                    <RichText text={q.stem} />
                  </p>
                  <div className="space-y-2">
                    {q.statements.map((st, sIdx) => {
                      const chosen = tfAnswers[`${qIdx}-${sIdx}`];
                      const ok = isGraded && chosen === st.isTrue;
                      const bad = isGraded && chosen !== st.isTrue;
                      return (
                        <div
                          key={sIdx}
                          className={`border rounded-lg px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                            ok
                              ? 'bg-good-bg border-[#7cc9a7]'
                              : bad
                              ? 'bg-bad-bg border-[#e3a0a0]'
                              : 'bg-paper border-line/70'
                          }`}
                        >
                          <div className="text-[16px] leading-snug text-ink flex-1">
                            <strong className="text-navy2">
                              {STATEMENT_LETTERS[sIdx]})
                            </strong>{' '}
                            <RichText text={st.text} />
                            {isGraded && (
                              <span
                                className={`block text-[13.5px] font-semibold mt-0.5 ${
                                  ok ? 'text-good-ink' : 'text-bad-ink'
                                }`}
                              >
                                {ok
                                  ? `Chính xác (${st.isTrue ? 'Đúng' : 'Sai'})`
                                  : `Đáp án đúng: ${st.isTrue ? 'Đúng' : 'Sai'}`}
                              </span>
                            )}
                          </div>
                          <div className="inline-flex items-center gap-1.5 shrink-0">
                            {[
                              { label: 'Đúng', value: true },
                              { label: 'Sai', value: false },
                            ].map((opt) => {
                              const active = chosen === opt.value;
                              let btn =
                                'bg-white text-ink border-[#b9c9d9] hover:bg-[#e8f2fb]';
                              if (active && !isGraded) {
                                btn =
                                  'bg-blue-brand text-white border-blue-brand font-semibold';
                              } else if (isGraded && opt.value === st.isTrue) {
                                btn =
                                  'bg-[#13734f] text-white border-[#13734f] font-semibold';
                              } else if (
                                isGraded &&
                                active &&
                                opt.value !== st.isTrue
                              ) {
                                btn =
                                  'bg-bad-ink text-white border-bad-ink font-semibold';
                              }
                              return (
                                <button
                                  key={opt.label}
                                  type="button"
                                  disabled={isGraded}
                                  aria-pressed={active}
                                  onClick={() =>
                                    setTfAnswers((prev) => ({
                                      ...prev,
                                      [`${qIdx}-${sIdx}`]: opt.value,
                                    }))
                                  }
                                  className={`px-3 py-1 rounded-md border text-[14.5px] transition-colors ${
                                    isGraded ? 'cursor-default' : 'cursor-pointer'
                                  } ${btn}`}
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
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={submitted !== null}
          onClick={handleGrade}
          className="inline-flex items-center justify-center bg-gold hover:bg-gold-hover text-ink font-semibold rounded-lg px-5 py-2.5 text-[17px] cursor-pointer transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Nộp bài kiểm tra
        </button>

        {submitted && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 bg-[#e8f2fb] hover:bg-[#d8e9f8] text-navy2 border border-[#c9dced] rounded-lg px-4 py-2.5 text-[16px] cursor-pointer transition-colors duration-150"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Tạo đề mới</span>
          </button>
        )}
      </div>

      {submitted && (
        <div
          aria-live="polite"
          className="bg-white border-2 border-blue-brand/30 rounded-[14px] p-5 mt-5 shadow-[0_3px_12px_rgba(11,42,80,0.06)]"
        >
          <h3 className="text-navy2 text-[24px] font-bold mb-2 tabular-nums">
            Tổng điểm: {submitted.score}/10 điểm
          </h3>
          <div className="text-[16px] text-ink space-y-1 tabular-nums">
            {submitted.mcqTotal > 0 && (
              <p>
                Phần I (Trắc nghiệm): đúng{' '}
                <strong>
                  {submitted.mcqCorrect}/{submitted.mcqTotal}
                </strong>{' '}
                câu · <strong>{submitted.mcqScore}</strong>/{mcqMaxPoints} điểm
              </p>
            )}
            {submitted.tfTotalStatements > 0 && (
              <p>
                Phần II (Đúng / Sai): đúng{' '}
                <strong>
                  {submitted.tfCorrectStatements}/{submitted.tfTotalStatements}
                </strong>{' '}
                ý · <strong>{submitted.tfScore}</strong>/{tfMaxPoints} điểm
              </p>
            )}
          </div>
          <p className="text-[14px] text-muted mt-2">
            Kết quả đã được lưu vào hồ sơ học sinh trên trình duyệt hiện tại.
          </p>
        </div>
      )}
    </div>
  );
}
