import { FormEvent, useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Search, X } from 'lucide-react';
import {
  CODE_PREDICT_BANK,
  DEFAULT_QUESTION_BANK,
  DIFFICULTY_LEVELS,
  ESSAY_BANK,
  LESSONS_FLAT,
  OPTION_LETTERS,
  STATEMENT_LETTERS,
  TRUE_FALSE_BANK,
} from '../data/curriculum';
import {
  DEDUP_AUDIT_LOG,
  DEDUP_SUMMARY,
  findDuplicateMcqs,
  findMatchesForDraft,
} from '../data/dedupAudit';
import { DedupAuditItem, DifficultyLevel, Question } from '../types';

interface QuestionAdminPageProps {
  customQuestions: Question[];
  onAddQuestion: (
    question: Omit<Question, 'id' | 'created' | 'createdBy'>
  ) => void;
  onDeleteQuestion: (id: string) => void;
}

type AdminTab = 'custom' | 'mcq' | 'tf' | 'essayCode' | 'dedup';

export function QuestionAdminPage({
  customQuestions,
  onAddQuestion,
  onDeleteQuestion,
}: QuestionAdminPageProps) {
  const [lessonId, setLessonId] = useState<number>(1);
  const [level, setLevel] = useState<DifficultyLevel>('Nhận biết');
  const [qText, setQText] = useState('');
  const [qCode, setQCode] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctIdx, setCorrectIdx] = useState<number>(0);
  const [explain, setExplain] = useState('');
  const [message, setMessage] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [listTab, setListTab] = useState<AdminTab>('dedup');
  const [filterLesson, setFilterLesson] = useState<number | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [ecSubTab, setEcSubTab] = useState<'essay' | 'code'>('essay');

  // Duplicate scanner controls
  const [thresholdPct, setThresholdPct] = useState<number>(70);
  const [sameLessonOnly, setSameLessonOnly] = useState<boolean>(false);
  const [auditFilter, setAuditFilter] = useState<
    'all' | DedupAuditItem['category']
  >('all');

  const allMcqs = useMemo(
    () => [...DEFAULT_QUESTION_BANK, ...customQuestions],
    [customQuestions]
  );

  const customIdSet = useMemo(
    () =>
      new Set(customQuestions.map((q) => q.id).filter(Boolean) as string[]),
    [customQuestions]
  );

  // Live duplicate matches as admin types a new MCQ
  const draftMatches = useMemo(
    () =>
      findMatchesForDraft(
        qCode.trim() ? `${qText} ${qCode}` : qText,
        allMcqs,
        0.5
      ),
    [qText, qCode, allMcqs]
  );

  const liveDuplicates = useMemo(() => {
    if (listTab !== 'dedup') return [];
    return findDuplicateMcqs(
      allMcqs,
      customIdSet,
      thresholdPct / 100,
      sameLessonOnly
    );
  }, [listTab, allMcqs, customIdSet, thresholdPct, sameLessonOnly]);

  const filteredAudit = useMemo(() => {
    if (auditFilter === 'all') return DEDUP_AUDIT_LOG;
    return DEDUP_AUDIT_LOG.filter((it) => it.category === auditFilter);
  }, [auditFilter]);

  const filteredMcqs = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return DEFAULT_QUESTION_BANK.filter((q) => {
      if (filterLesson !== 'all' && q.l !== filterLesson) return false;
      if (!term) return true;
      return (
        q.q.toLowerCase().includes(term) ||
        (q.code || '').toLowerCase().includes(term) ||
        (q.id || '').toLowerCase().includes(term)
      );
    });
  }, [filterLesson, searchTerm]);

  const filteredTfs = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return TRUE_FALSE_BANK.filter((q) => {
      if (filterLesson !== 'all' && q.l !== filterLesson) return false;
      if (!term) return true;
      return (
        q.stem.toLowerCase().includes(term) ||
        q.statements.some((s) => s.text.toLowerCase().includes(term))
      );
    });
  }, [filterLesson, searchTerm]);

  const filteredEssays = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return ESSAY_BANK.filter((e) => {
      if (filterLesson !== 'all' && e.l !== filterLesson) return false;
      if (!term) return true;
      return (
        e.q.toLowerCase().includes(term) ||
        e.answer.toLowerCase().includes(term)
      );
    });
  }, [filterLesson, searchTerm]);

  const filteredCodes = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return CODE_PREDICT_BANK.filter((c) => {
      if (filterLesson !== 'all' && c.l !== filterLesson) return false;
      if (!term) return true;
      return (
        c.code.toLowerCase().includes(term) ||
        c.output.toLowerCase().includes(term) ||
        c.explain.toLowerCase().includes(term)
      );
    });
  }, [filterLesson, searchTerm]);

  const clearForm = () => {
    setQText('');
    setQCode('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    setCorrectIdx(0);
    setExplain('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedQ = qText.trim();
    const trimmedCode = qCode.trim();
    const opts: [string, string, string, string] = [
      optA.trim(),
      optB.trim(),
      optC.trim(),
      optD.trim(),
    ];
    const trimmedExplain = explain.trim();

    if (!lessonId || !trimmedQ || opts.some((x) => !x) || !trimmedExplain) {
      setMessage({
        text: 'Vui lòng nhập bài học, câu hỏi, đủ 4 phương án và phần giải thích.',
        isError: true,
      });
      return;
    }

    const optSet = new Set(opts.map((o) => o.toLowerCase()));
    if (optSet.size < 4) {
      setMessage({
        text: 'Phát hiện phương án trả lời bị trùng nhau. Hãy kiểm tra lại 4 lựa chọn A, B, C, D.',
        isError: true,
      });
      return;
    }

    onAddQuestion({
      l: lessonId,
      level,
      q: trimmedQ,
      code: trimmedCode || undefined,
      a: opts,
      c: correctIdx,
      e: trimmedExplain,
      source: 'Giáo viên bổ sung',
    });
    clearForm();
    setListTab('custom');
    setMessage({
      text: 'Đã lưu câu hỏi. Câu hỏi đã được thêm vào ngân hàng ôn luyện và kiểm tra.',
      isError: false,
    });
  };

  const totalBankCount =
    allMcqs.length +
    TRUE_FALSE_BANK.length +
    ESSAY_BANK.length +
    CODE_PREDICT_BANK.length;

  return (
    <section aria-label="Quản lý ngân hàng câu hỏi">
      <div className="bg-white border border-line rounded-[14px] p-5 sm:p-6 my-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h2 className="text-navy2 text-[25px] font-bold">
            Quản lý ngân hàng câu hỏi
          </h2>
          <span className="text-[14.5px] text-muted tabular-nums">
            Tổng {totalBankCount} câu · {allMcqs.length} TN ·{' '}
            {TRUE_FALSE_BANK.length} Đ/S ({TRUE_FALSE_BANK.length * 4} ý) ·{' '}
            {ESSAY_BANK.length} Tự luận · {CODE_PREDICT_BANK.length} Code
          </span>
        </div>

        <div className="bg-notice-bg border border-[#edd084] rounded-lg px-4 py-3 text-[15.5px] mb-5">
          Chỉ tài khoản quản trị viên mới truy cập được. Khi thêm câu hỏi mới,
          hệ thống tự động cảnh báo nếu nội dung gần trùng với câu đã có trong
          ngân hàng.
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="newQLesson"
                className="block font-bold text-[16px] mb-1 text-ink"
              >
                Bài học
              </label>
              <select
                id="newQLesson"
                value={lessonId}
                onChange={(e) => setLessonId(Number(e.target.value))}
                className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
              >
                {LESSONS_FLAT.map((lesson) => (
                  <option key={lesson.id} value={lesson.id}>
                    Bài {lesson.id}. {lesson.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="newQLevel"
                className="block font-bold text-[16px] mb-1 text-ink"
              >
                Mức độ
              </label>
              <select
                id="newQLevel"
                value={level}
                onChange={(e) => setLevel(e.target.value as DifficultyLevel)}
                className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
              >
                {DIFFICULTY_LEVELS.map((lv) => (
                  <option key={lv} value={lv}>
                    {lv}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="newQText"
              className="block font-bold text-[16px] mb-1 text-ink"
            >
              Nội dung câu hỏi
            </label>
            <textarea
              id="newQText"
              rows={2}
              value={qText}
              onChange={(e) => setQText(e.target.value)}
              placeholder="Nhập nội dung câu hỏi trắc nghiệm..."
              className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
            />
          </div>

          {draftMatches.length > 0 && (
            <div
              role="status"
              className="bg-[#fff8e6] border border-[#e6be5a] rounded-lg p-3.5 text-[14.5px]"
            >
              <div className="flex items-center gap-2 font-bold text-[#7c4d00] mb-1.5">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Phát hiện {draftMatches.length} câu hỏi có nội dung tương tự
                  trong ngân hàng:
                </span>
              </div>
              <ul className="space-y-1 text-ink">
                {draftMatches.map(({ question, similarity }) => (
                  <li
                    key={question.id}
                    className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[#eedaa1]/60 pt-1 first:border-t-0 first:pt-0"
                  >
                    <span className="flex-1">
                      <strong>Bài {question.l}</strong> ({question.id}):{' '}
                      {question.q}
                    </span>
                    <span className="font-semibold text-[#9a5b00] tabular-nums shrink-0">
                      Giống {Math.round(similarity * 100)}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <label
              htmlFor="newQCode"
              className="block font-bold text-[15px] mb-1 text-ink"
            >
              Đoạn mã Python đính kèm{' '}
              <span className="font-normal text-muted">(không bắt buộc)</span>
            </label>
            <textarea
              id="newQCode"
              rows={2}
              value={qCode}
              onChange={(e) => setQCode(e.target.value)}
              placeholder="Nếu câu hỏi có mã Python nhiều dòng, dán vào đây..."
              className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink font-mono text-[14px] focus:outline-none focus:border-blue-brand"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="newQA"
                className="block font-bold text-[16px] mb-1 text-ink"
              >
                Phương án A
              </label>
              <input
                id="newQA"
                type="text"
                value={optA}
                onChange={(e) => setOptA(e.target.value)}
                className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
              />
            </div>
            <div>
              <label
                htmlFor="newQB"
                className="block font-bold text-[16px] mb-1 text-ink"
              >
                Phương án B
              </label>
              <input
                id="newQB"
                type="text"
                value={optB}
                onChange={(e) => setOptB(e.target.value)}
                className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
              />
            </div>
            <div>
              <label
                htmlFor="newQC"
                className="block font-bold text-[16px] mb-1 text-ink"
              >
                Phương án C
              </label>
              <input
                id="newQC"
                type="text"
                value={optC}
                onChange={(e) => setOptC(e.target.value)}
                className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
              />
            </div>
            <div>
              <label
                htmlFor="newQD"
                className="block font-bold text-[16px] mb-1 text-ink"
              >
                Phương án D
              </label>
              <input
                id="newQD"
                type="text"
                value={optD}
                onChange={(e) => setOptD(e.target.value)}
                className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="newQCorrect"
                className="block font-bold text-[16px] mb-1 text-ink"
              >
                Đáp án đúng
              </label>
              <select
                id="newQCorrect"
                value={correctIdx}
                onChange={(e) => setCorrectIdx(Number(e.target.value))}
                className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
              >
                {OPTION_LETTERS.map((letter, idx) => (
                  <option key={letter} value={idx}>
                    {letter}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="newQExplain"
                className="block font-bold text-[16px] mb-1 text-ink"
              >
                Giải thích đáp án
              </label>
              <input
                id="newQExplain"
                type="text"
                value={explain}
                onChange={(e) => setExplain(e.target.value)}
                placeholder="Giải thích ngắn gọn vì sao đáp án đúng..."
                className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
              />
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-2.5">
            <button
              type="submit"
              className="bg-gold hover:bg-gold-hover text-ink font-semibold rounded-lg px-5 py-2.5 text-[16px] cursor-pointer transition-colors duration-150"
            >
              Lưu câu hỏi
            </button>
            <button
              type="button"
              onClick={() => {
                clearForm();
                setMessage(null);
              }}
              className="bg-[#e8f2fb] hover:bg-[#d8e9f8] text-navy2 border border-[#c9dced] rounded-lg px-4 py-2.5 text-[16px] cursor-pointer transition-colors duration-150"
            >
              Nhập lại
            </button>
          </div>
        </form>

        {message && (
          <p
            aria-live="polite"
            className={`mt-4 text-[16px] font-semibold ${
              message.isError ? 'text-[#b42318]' : 'text-[#13734f]'
            }`}
          >
            {message.text}
          </p>
        )}

        <div className="mt-7 pt-5 border-t border-line">
          <div
            role="tablist"
            aria-label="Danh mục ngân hàng câu hỏi"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-paper border border-line rounded-lg mb-4"
          >
            {(
              [
                {
                  id: 'dedup',
                  label: `Rà soát trùng (${DEDUP_AUDIT_LOG.length})`,
                },
                {
                  id: 'custom',
                  label: `Bổ sung (${customQuestions.length})`,
                },
                {
                  id: 'mcq',
                  label: `Trắc nghiệm (${DEFAULT_QUESTION_BANK.length})`,
                },
                {
                  id: 'tf',
                  label: `Đúng / Sai (${TRUE_FALSE_BANK.length})`,
                },
                {
                  id: 'essayCode',
                  label: `Tự luận & Code (${
                    ESSAY_BANK.length + CODE_PREDICT_BANK.length
                  })`,
                },
              ] as Array<{ id: AdminTab; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={listTab === tab.id}
                onClick={() => setListTab(tab.id)}
                className={`px-3 py-1.5 text-[14.5px] rounded-md cursor-pointer transition-colors whitespace-nowrap tabular-nums ${
                  listTab === tab.id
                    ? 'bg-white text-navy2 font-semibold shadow-xs border border-line'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {(listTab === 'mcq' ||
            listTab === 'tf' ||
            listTab === 'essayCode') && (
            <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-3 mb-4">
              <select
                aria-label="Lọc theo bài học"
                value={filterLesson}
                onChange={(e) =>
                  setFilterLesson(
                    e.target.value === 'all' ? 'all' : Number(e.target.value)
                  )
                }
                className="p-2 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[15px] focus:outline-none focus:border-blue-brand"
              >
                <option value="all">Tất cả 34 bài học</option>
                {LESSONS_FLAT.map((l) => (
                  <option key={l.id} value={l.id}>
                    Bài {l.id}. {l.title}
                  </option>
                ))}
              </select>

              <div className="relative flex items-center">
                <Search
                  className="w-4 h-4 text-muted absolute left-3 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Tìm kiếm theo nội dung câu hỏi, mã câu hoặc từ khóa..."
                  className="w-full pl-9 pr-8 py-2 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[15px] focus:outline-none focus:border-blue-brand"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    aria-label="Xóa từ khóa"
                    className="absolute right-2.5 text-muted hover:text-ink cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}

          {listTab === 'dedup' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="bg-paper border border-line rounded-xl p-3.5">
                  <div className="text-[26px] font-bold text-blue-brand tabular-nums leading-tight">
                    {DEDUP_SUMMARY.removedOriginalMcqs +
                      DEDUP_SUMMARY.removedCrossLessonMcqs}
                  </div>
                  <div className="text-[14px] text-ink mt-0.5">
                    Câu trắc nghiệm trùng đã loại (8 gốc + 1 chéo bài)
                  </div>
                </div>
                <div className="bg-paper border border-line rounded-xl p-3.5">
                  <div className="text-[26px] font-bold text-blue-brand tabular-nums leading-tight">
                    {DEDUP_SUMMARY.mergedCd5Essays}
                  </div>
                  <div className="text-[14px] text-ink mt-0.5">
                    Câu tự luận Chủ đề 5 trùng đã gộp bản đầy đủ hơn
                  </div>
                </div>
                <div className="bg-paper border border-line rounded-xl p-3.5">
                  <div className="text-[26px] font-bold text-blue-brand tabular-nums leading-tight">
                    {DEDUP_SUMMARY.skippedVerbatimKnowledgeCopies}
                  </div>
                  <div className="text-[14px] text-ink mt-0.5">
                    Bản sao tự luận nguyên văn trong tệp Kiến thức đã bỏ qua
                  </div>
                </div>
                <div className="bg-paper border border-line rounded-xl p-3.5">
                  <div className="text-[26px] font-bold text-[#13734f] tabular-nums leading-tight">
                    {DEDUP_SUMMARY.fixedPdfIssues}
                  </div>
                  <div className="text-[14px] text-ink mt-0.5">
                    Lỗi chính tả / đáp án PDF đã hiệu đính
                  </div>
                </div>
              </div>

              <div className="border border-line rounded-xl p-4 bg-[#fbfdff]">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-navy2 text-[19px] font-bold">
                      Bộ quét câu hỏi trắc nghiệm gần trùng (trực tiếp)
                    </h3>
                    <p className="text-[14.5px] text-muted">
                      So sánh độ tương đồng từ khóa tiếng Việt + n-gram trên
                      toàn bộ {allMcqs.length} câu trắc nghiệm hiện có.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-[14.5px]">
                    <label className="inline-flex items-center gap-2 text-ink">
                      <span>Ngưỡng giống:</span>
                      <input
                        type="range"
                        min={50}
                        max={95}
                        step={5}
                        value={thresholdPct}
                        onChange={(e) =>
                          setThresholdPct(Number(e.target.value))
                        }
                        className="w-24 accent-blue-brand cursor-pointer"
                      />
                      <strong className="tabular-nums w-9">
                        {thresholdPct}%
                      </strong>
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-ink cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sameLessonOnly}
                        onChange={(e) => setSameLessonOnly(e.target.checked)}
                        className="w-4 h-4 accent-blue-brand"
                      />
                      <span>Chỉ cùng bài</span>
                    </label>
                  </div>
                </div>

                {liveDuplicates.length === 0 ? (
                  <div className="flex items-center gap-2 bg-good-bg text-good-ink border border-[#7cc9a7] rounded-lg px-3.5 py-2.5 text-[15px]">
                    <CheckCircle2
                      className="w-5 h-5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Không phát hiện cặp câu hỏi trắc nghiệm nào trùng lặp ở
                      ngưỡng ≥ {thresholdPct}%.
                    </span>
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-80 overflow-y-auto lesson-scroll pr-1">
                    {liveDuplicates.map((pair, idx) => (
                      <div
                        key={`${pair.a.id}-${pair.b.id}-${idx}`}
                        className="bg-white border border-line rounded-lg p-3 text-[14.5px]"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <span className="font-bold text-navy2 tabular-nums">
                            Độ giống: {Math.round(pair.similarity * 100)}% ·{' '}
                            {pair.sameLesson
                              ? `Cùng Bài ${pair.a.l}`
                              : `Bài ${pair.a.l} ↔ Bài ${pair.b.l}`}
                          </span>
                          <span className="text-[13px] text-muted">
                            (Các câu khác tham số/từ khóa vẫn có thể là cặp đối
                            sánh hợp lệ)
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                          <div className="bg-paper rounded-md p-2.5 border border-line/70">
                            <div className="flex items-center justify-between gap-2 text-[13px] text-muted mb-1">
                              <span>
                                <strong>{pair.a.id}</strong> · Bài {pair.a.l} (
                                {pair.a.level})
                              </span>
                              {pair.aIsCustom && pair.a.id && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onDeleteQuestion(pair.a.id || '')
                                  }
                                  className="text-bad-ink font-semibold hover:underline cursor-pointer"
                                >
                                  Xóa câu bổ sung
                                </button>
                              )}
                            </div>
                            <p className="text-ink">{pair.a.q}</p>
                            {pair.a.code && (
                              <pre className="mt-1 font-mono text-[12px] bg-[#0b203a] text-[#eef6ff] p-2 rounded overflow-x-auto">
                                {pair.a.code}
                              </pre>
                            )}
                          </div>
                          <div className="bg-paper rounded-md p-2.5 border border-line/70">
                            <div className="flex items-center justify-between gap-2 text-[13px] text-muted mb-1">
                              <span>
                                <strong>{pair.b.id}</strong> · Bài {pair.b.l} (
                                {pair.b.level})
                              </span>
                              {pair.bIsCustom && pair.b.id && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onDeleteQuestion(pair.b.id || '')
                                  }
                                  className="text-bad-ink font-semibold hover:underline cursor-pointer"
                                >
                                  Xóa câu bổ sung
                                </button>
                              )}
                            </div>
                            <p className="text-ink">{pair.b.q}</p>
                            {pair.b.code && (
                              <pre className="mt-1 font-mono text-[12px] bg-[#0b203a] text-[#eef6ff] p-2 rounded overflow-x-auto">
                                {pair.b.code}
                              </pre>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-navy2 text-[19px] font-bold">
                    Biên bản rà soát & hiệu đính khi nhập 3 tệp PDF
                  </h3>
                  <select
                    aria-label="Lọc biên bản rà soát"
                    value={auditFilter}
                    onChange={(e) =>
                      setAuditFilter(
                        e.target.value as 'all' | DedupAuditItem['category']
                      )
                    }
                    className="px-3 py-1.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[14.5px]"
                  >
                    <option value="all">
                      Tất cả mục ({DEDUP_AUDIT_LOG.length})
                    </option>
                    <option value="Hiệu đính lỗi PDF">
                      Hiệu đính lỗi PDF
                    </option>
                    <option value="Trắc nghiệm">Trắc nghiệm đã loại</option>
                    <option value="Tự luận">Tự luận đã gộp</option>
                    <option value="Đoán kết quả Code">
                      Ghi chú liên định dạng Code
                    </option>
                  </select>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-[14.5px]">
                    <thead>
                      <tr className="bg-[#eaf2fa] text-navy2">
                        <th className="border border-line px-3 py-2 text-left font-bold whitespace-nowrap">
                          Bài
                        </th>
                        <th className="border border-line px-3 py-2 text-left font-bold whitespace-nowrap">
                          Phân loại
                        </th>
                        <th className="border border-line px-3 py-2 text-left font-bold">
                          Nội dung giữ lại / đã sửa
                        </th>
                        <th className="border border-line px-3 py-2 text-left font-bold">
                          Đã loại bỏ / lỗi gốc
                        </th>
                        <th className="border border-line px-3 py-2 text-left font-bold">
                          Lí do xử lí
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredAudit.map((row) => (
                        <tr key={row.id} className="hover:bg-[#f8fbfe]">
                          <td className="border border-line px-3 py-2 tabular-nums whitespace-nowrap">
                            Bài {row.lessonId}
                          </td>
                          <td className="border border-line px-3 py-2 whitespace-nowrap font-semibold text-navy2">
                            {row.category}
                          </td>
                          <td className="border border-line px-3 py-2 text-ink">
                            {row.kept}
                          </td>
                          <td className="border border-line px-3 py-2 text-muted">
                            {row.removedOrFixed}
                          </td>
                          <td className="border border-line px-3 py-2 text-ink">
                            {row.reason}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {listTab === 'custom' &&
            (customQuestions.length === 0 ? (
              <p className="text-muted text-[16px]">
                Chưa có câu hỏi nào do giáo viên bổ sung thêm trên trình duyệt
                này.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-[15.5px]">
                  <thead>
                    <tr className="bg-[#eaf2fa] text-navy2">
                      <th className="border border-line px-3 py-2 text-left font-bold whitespace-nowrap">
                        Bài
                      </th>
                      <th className="border border-line px-3 py-2 text-left font-bold whitespace-nowrap">
                        Mức độ
                      </th>
                      <th className="border border-line px-3 py-2 text-left font-bold">
                        Câu hỏi
                      </th>
                      <th className="border border-line px-3 py-2 text-left font-bold whitespace-nowrap">
                        Đáp án
                      </th>
                      <th className="border border-line px-3 py-2 text-left font-bold whitespace-nowrap">
                        Thao tác
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {customQuestions.map((q) => {
                      const qId = q.id || '';
                      const isConfirming = confirmDeleteId === qId;
                      return (
                        <tr key={qId} className="hover:bg-[#f8fbfe]">
                          <td className="border border-line px-3 py-2 tabular-nums">
                            {q.l}
                          </td>
                          <td className="border border-line px-3 py-2 whitespace-nowrap">
                            {q.level}
                          </td>
                          <td className="border border-line px-3 py-2">
                            <div>{q.q}</div>
                            {q.code && (
                              <pre className="mt-1 font-mono text-[12.5px] bg-paper p-2 rounded border border-line overflow-x-auto">
                                {q.code}
                              </pre>
                            )}
                          </td>
                          <td className="border border-line px-3 py-2 font-semibold">
                            {OPTION_LETTERS[q.c]}
                          </td>
                          <td className="border border-line px-3 py-2 whitespace-nowrap">
                            {isConfirming ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    onDeleteQuestion(qId);
                                    setConfirmDeleteId(null);
                                  }}
                                  className="bg-bad-ink text-white rounded-md px-2.5 py-1 text-[14px] cursor-pointer hover:opacity-90"
                                >
                                  Xác nhận xóa
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="bg-[#e8f2fb] text-navy2 border border-[#c9dced] rounded-md px-2.5 py-1 text-[14px] cursor-pointer"
                                >
                                  Hủy
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(qId)}
                                className="bg-[#e8f2fb] hover:bg-[#d8e9f8] text-navy2 border border-[#c9dced] rounded-lg px-3 py-1 text-[14.5px] cursor-pointer transition-colors"
                              >
                                Xóa
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ))}

          {listTab === 'mcq' && (
            <div>
              <p className="text-[14px] text-muted mb-2 tabular-nums">
                Đang hiển thị {filteredMcqs.length}/
                {DEFAULT_QUESTION_BANK.length} câu trắc nghiệm 4 lựa chọn.
              </p>
              <div className="overflow-x-auto max-h-[540px] overflow-y-auto lesson-scroll border border-line rounded-lg">
                <table className="w-full border-collapse text-[15px]">
                  <thead className="sticky top-0 z-10">
                    <tr className="bg-[#eaf2fa] text-navy2">
                      <th className="border-b border-r border-line px-3 py-2 text-left font-bold whitespace-nowrap">
                        Mã
                      </th>
                      <th className="border-b border-r border-line px-3 py-2 text-left font-bold whitespace-nowrap">
                        Bài
                      </th>
                      <th className="border-b border-r border-line px-3 py-2 text-left font-bold whitespace-nowrap">
                        Mức độ
                      </th>
                      <th className="border-b border-r border-line px-3 py-2 text-left font-bold">
                        Nội dung câu hỏi
                      </th>
                      <th className="border-b border-line px-3 py-2 text-left font-bold whitespace-nowrap">
                        Đáp án
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMcqs.map((q) => (
                      <tr
                        key={q.id}
                        className="hover:bg-[#f8fbfe] border-b border-line last:border-b-0"
                      >
                        <td className="border-r border-line px-2.5 py-2 text-[13px] text-muted whitespace-nowrap font-mono">
                          {q.id}
                        </td>
                        <td className="border-r border-line px-3 py-2 tabular-nums whitespace-nowrap">
                          {q.l}
                        </td>
                        <td className="border-r border-line px-3 py-2 whitespace-nowrap">
                          {q.level}
                        </td>
                        <td className="border-r border-line px-3 py-2">
                          <div>{q.q}</div>
                          {q.code && (
                            <pre className="mt-1 font-mono text-[12px] bg-paper p-2 rounded border border-line overflow-x-auto">
                              {q.code}
                            </pre>
                          )}
                          <div className="text-[13px] text-muted mt-1">
                            Đúng: {OPTION_LETTERS[q.c]}. {q.a[q.c]}
                          </div>
                        </td>
                        <td className="px-3 py-2 font-bold text-[#13734f] text-center">
                          {OPTION_LETTERS[q.c]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {listTab === 'tf' && (
            <div>
              <p className="text-[14px] text-muted mb-2 tabular-nums">
                Đang hiển thị {filteredTfs.length}/{TRUE_FALSE_BANK.length} câu
                Đúng / Sai ({filteredTfs.length * 4} ý nhận định).
              </p>
              <div className="space-y-2.5 max-h-[540px] overflow-y-auto lesson-scroll pr-1">
                {filteredTfs.map((q) => (
                  <div
                    key={q.id}
                    className="border border-line rounded-lg p-3.5 bg-white text-[14.5px]"
                  >
                    <div className="font-bold text-navy2 mb-1">
                      <span className="font-mono text-[12.5px] text-muted mr-2">
                        {q.id}
                      </span>
                      Bài {q.l} · {q.level}
                    </div>
                    <p className="text-ink font-semibold mb-2">{q.stem}</p>
                    <ul className="space-y-1">
                      {q.statements.map((st, idx) => (
                        <li
                          key={idx}
                          className="flex items-start justify-between gap-2 text-[14px] bg-paper px-2.5 py-1.5 rounded"
                        >
                          <span>
                            <strong>{STATEMENT_LETTERS[idx]})</strong> {st.text}
                          </span>
                          <span
                            className={`font-bold shrink-0 ${
                              st.isTrue ? 'text-[#13734f]' : 'text-[#b42318]'
                            }`}
                          >
                            {st.isTrue ? 'Đúng' : 'Sai'}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {listTab === 'essayCode' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="inline-flex items-center gap-1 p-1 bg-paper border border-line rounded-lg">
                  <button
                    type="button"
                    onClick={() => setEcSubTab('essay')}
                    className={`px-3 py-1 text-[14px] rounded cursor-pointer tabular-nums ${
                      ecSubTab === 'essay'
                        ? 'bg-white text-navy2 font-semibold border border-line'
                        : 'text-muted'
                    }`}
                  >
                    Tự luận ({filteredEssays.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setEcSubTab('code')}
                    className={`px-3 py-1 text-[14px] rounded cursor-pointer tabular-nums ${
                      ecSubTab === 'code'
                        ? 'bg-white text-navy2 font-semibold border border-line'
                        : 'text-muted'
                    }`}
                  >
                    Đoán kết quả Code ({filteredCodes.length})
                  </button>
                </div>
              </div>

              {ecSubTab === 'essay' ? (
                <div className="space-y-2.5 max-h-[520px] overflow-y-auto lesson-scroll pr-1">
                  {filteredEssays.map((es) => (
                    <div
                      key={es.id}
                      className="border border-line rounded-lg p-3.5 bg-white text-[14.5px]"
                    >
                      <div className="text-[13px] text-muted mb-1">
                        <span className="font-mono mr-2">{es.id}</span>
                        <strong className="text-navy2">Bài {es.l}</strong> ·{' '}
                        {es.level} · {es.source}
                      </div>
                      <p className="text-ink whitespace-pre-line font-semibold">
                        {es.q}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[520px] overflow-y-auto lesson-scroll pr-1">
                  {filteredCodes.map((cp) => (
                    <div
                      key={cp.id}
                      className="border border-line rounded-lg p-3.5 bg-white text-[14.5px]"
                    >
                      <div className="flex items-center justify-between gap-2 text-[13px] text-muted mb-1.5">
                        <span>
                          <span className="font-mono mr-2">{cp.id}</span>
                          <strong className="text-navy2">Bài {cp.l}</strong>
                          {cp.isError ? ' · Ngoại lệ Python' : ''}
                        </span>
                        <span className="font-mono text-[#13734f] font-semibold">
                          → {cp.output.replace(/\n/g, ' ↵ ')}
                        </span>
                      </div>
                      <pre className="font-mono text-[12.5px] bg-[#0b203a] text-[#eef6ff] p-2.5 rounded overflow-x-auto">
                        {cp.code}
                      </pre>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
