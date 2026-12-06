import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Search,
  X,
} from 'lucide-react';
import {
  CODE_PREDICT_BANK,
  ESSAY_BANK,
  LESSONS_FLAT,
  TOPIC_GROUPS,
  TOTAL_LESSONS,
  TRUE_FALSE_BANK,
  getLessonResourceCounts,
} from '../data/curriculum';
import { LESSON_KNOWLEDGE } from '../data/lessonKnowledge';
import { PracticeFormat, Question } from '../types';
import { EssayList } from './EssayList';
import { RichText } from './RichText';

interface LessonsPageProps {
  allQuestions: Question[];
  selectedLessonId: number | null;
  onSelectLesson: (id: number) => void;
  onGoPractice: (lessonId: number, format?: PracticeFormat) => void;
}

type LessonTab = 'theory' | 'essay' | 'code';

export function LessonsPage({
  allQuestions,
  selectedLessonId,
  onSelectLesson,
  onGoPractice,
}: LessonsPageProps) {
  const [query, setQuery] = useState('');
  const [expandedTopic, setExpandedTopic] = useState<string | null>(() => {
    if (!selectedLessonId) return null;
    return (
      TOPIC_GROUPS.find((g) =>
        g.lessons.some((l) => l.id === selectedLessonId)
      )?.title ?? null
    );
  });
  const [activeTab, setActiveTab] = useState<LessonTab>('theory');
  const [openCodeIds, setOpenCodeIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveTab('theory');
    setOpenCodeIds({});
    if (selectedLessonId) {
      const owner = TOPIC_GROUPS.find((g) =>
        g.lessons.some((l) => l.id === selectedLessonId)
      );
      if (owner) {
        setExpandedTopic(owner.title);
      }
    }
  }, [selectedLessonId]);

  const countsMap = useMemo(() => {
    const map = new Map<
      number,
      { mcq: number; tf: number; essay: number; code: number }
    >();
    LESSONS_FLAT.forEach((l) => {
      map.set(l.id, getLessonResourceCounts(l.id, allQuestions));
    });
    return map;
  }, [allQuestions]);

  const filteredGroups = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return TOPIC_GROUPS;
    return TOPIC_GROUPS.map((group) => ({
      ...group,
      lessons: group.lessons.filter(
        (item) =>
          `bài ${item.id}`.includes(term) ||
          String(item.id) === term ||
          item.title.toLowerCase().includes(term) ||
          group.title.toLowerCase().includes(term)
      ),
    })).filter((group) => group.lessons.length > 0);
  }, [query]);

  const selectedLesson = useMemo(
    () => LESSONS_FLAT.find((l) => l.id === selectedLessonId) || null,
    [selectedLessonId]
  );

  const knowledge = selectedLesson
    ? LESSON_KNOWLEDGE[selectedLesson.id]
    : undefined;

  const lessonCounts = selectedLesson
    ? countsMap.get(selectedLesson.id) || { mcq: 0, tf: 0, essay: 0, code: 0 }
    : { mcq: 0, tf: 0, essay: 0, code: 0 };

  const lessonEssays = useMemo(
    () =>
      selectedLesson
        ? ESSAY_BANK.filter((e) => e.l === selectedLesson.id)
        : [],
    [selectedLesson]
  );

  const lessonCodes = useMemo(
    () =>
      selectedLesson
        ? CODE_PREDICT_BANK.filter((c) => c.l === selectedLesson.id)
        : [],
    [selectedLesson]
  );

  const lessonTfCount = selectedLesson
    ? TRUE_FALSE_BANK.filter((t) => t.l === selectedLesson.id).length
    : 0;

  return (
    <section aria-label="Nội dung học tập">
      <div className="bg-white border border-line rounded-[14px] p-5 sm:p-6 my-4">
        <h2 className="text-navy2 text-[25px] font-bold mb-2">
          Nhánh 1 · Nội dung học tập
        </h2>
        <p className="text-muted text-[17px] leading-relaxed mb-5">
          Hệ thống kiến thức trọng tâm đầy đủ {TOTAL_LESSONS} bài học SGK Tin
          học 10 – Kết nối tri thức với cuộc sống, kèm câu hỏi tự luận có hướng
          dẫn giải và bài tập đoán kết quả mã Python (Chủ đề 5).
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-5 items-start">
          <aside
            aria-label={`Danh mục ${TOTAL_LESSONS} bài học`}
            className="border border-line rounded-[12px] bg-white overflow-hidden"
          >
            <div className="p-3 border-b border-line bg-[#f8fbfe]">
              <label htmlFor="lessonSearch" className="sr-only">
                Tìm kiếm bài học
              </label>
              <div className="relative flex items-center">
                <Search
                  className="w-4 h-4 text-muted absolute left-3 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="lessonSearch"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm bài học (VD: Python, Bài 34)..."
                  className="w-full pl-9 pr-8 py-1.5 text-[15px] border border-[#b9c9d9] rounded-lg bg-white text-ink focus:outline-none focus:border-blue-brand"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Xóa từ khóa tìm kiếm"
                    className="absolute right-2.5 text-muted hover:text-ink cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="max-h-[360px] lg:max-h-[70vh] overflow-y-auto lesson-scroll divide-y divide-line">
              {filteredGroups.length === 0 ? (
                <p className="text-muted text-[15px] py-4 px-4">
                  Không tìm thấy bài học phù hợp với &ldquo;{query}&rdquo;.
                </p>
              ) : (
                filteredGroups.map((group) => {
                  const isSearching = query.trim().length > 0;
                  const isExpanded = isSearching || expandedTopic === group.title;
                  const hasSelectedLesson = group.lessons.some(
                    (l) => l.id === selectedLessonId
                  );
                  return (
                    <div key={group.title}>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedTopic((prev) =>
                            prev === group.title ? null : group.title
                          )
                        }
                        className={`w-full text-left px-3.5 py-3 flex items-start justify-between gap-2 cursor-pointer transition-colors duration-150 ${
                          isExpanded || hasSelectedLesson
                            ? 'bg-[#edf5fc] text-navy2'
                            : 'bg-white text-navy2 hover:bg-[#f4f8fc]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-[15px] leading-snug">
                            {group.title}
                          </div>
                          <small className="block text-[12.5px] font-normal text-muted mt-0.5 tabular-nums">
                            {group.lessons.length} bài học
                            {group.lessons.length === 1
                              ? ` · Bài ${group.lessons[0].id}`
                              : ` · Bài ${group.lessons[0].id}–${
                                  group.lessons[group.lessons.length - 1].id
                                }`}
                          </small>
                        </div>
                        {isExpanded ? (
                          <ChevronDown
                            className="w-4 h-4 text-blue-brand shrink-0 mt-1"
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronRight
                            className="w-4 h-4 text-muted shrink-0 mt-1"
                            aria-hidden="true"
                          />
                        )}
                      </button>

                      {isExpanded && (
                        <div className="bg-[#fbfdff] border-t border-line divide-y divide-line/70">
                          {group.lessons.map((lesson) => {
                            const isSelected = selectedLessonId === lesson.id;
                            const cnt = countsMap.get(lesson.id);
                            const metaParts: string[] = [];
                            if (cnt) {
                              if (cnt.mcq > 0) metaParts.push(`${cnt.mcq} TN`);
                              if (cnt.tf > 0) metaParts.push(`${cnt.tf} Đ/S`);
                              if (cnt.essay > 0) metaParts.push(`${cnt.essay} TL`);
                              if (cnt.code > 0) metaParts.push(`${cnt.code} Code`);
                            }
                            return (
                              <button
                                key={lesson.id}
                                type="button"
                                onClick={() => onSelectLesson(lesson.id)}
                                aria-current={isSelected ? 'true' : undefined}
                                className={`w-full text-left pl-5 pr-3 py-2.5 text-[15px] leading-snug cursor-pointer transition-colors duration-150 ${
                                  isSelected
                                    ? 'bg-[#dfeefb] text-[#064a7b] font-semibold border-l-[3px] border-l-blue-brand'
                                    : 'text-ink hover:bg-[#edf5fc] hover:text-[#064a7b]'
                                }`}
                              >
                                <div>
                                  Bài {lesson.id}. {lesson.title}
                                </div>
                                <small className="block text-[12px] font-normal text-muted mt-0.5 tabular-nums">
                                  {metaParts.length > 0
                                    ? metaParts.join(' · ')
                                    : 'Lý thuyết trọng tâm'}
                                </small>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </aside>

          <article className="border border-line rounded-[12px] bg-white p-5 sm:p-6">
            {!selectedLesson ? (
              <div>
                <h2 className="text-navy2 text-[24px] font-bold mb-2">
                  Chọn một chủ đề và bài học
                </h2>
                <p className="text-muted text-[17px] leading-relaxed mb-4">
                  Nhấn vào tên chủ đề bên trái để mở danh sách bài học tương
                  ứng, sau đó chọn bài để xem kiến thức trọng tâm, tự luận và mã
                  Python.
                </p>
                <div className="bg-paper border border-line rounded-lg p-4 text-[15.5px] text-ink space-y-1.5">
                  <p>
                    <strong>Tài liệu đã tích hợp (đã rà soát trùng lặp):</strong>
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-muted">
                    <li>
                      Kiến thức cần nắm đầy đủ 34 bài (Chủ đề 1 đến Chủ đề 6, đã
                      bổ sung Bài 34).
                    </li>
                    <li>
                      Ngân hàng trắc nghiệm 4 lựa chọn ({allQuestions.length}{' '}
                      câu) và Đúng / Sai ({TRUE_FALSE_BANK.length} câu –{' '}
                      {TRUE_FALSE_BANK.length * 4} ý).
                    </li>
                    <li>
                      {ESSAY_BANK.length} câu tự luận có hướng dẫn giải và{' '}
                      {CODE_PREDICT_BANK.length} bài tập đoán kết quả Code
                      Python (Bài 16–32).
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <div>
                <div className="text-[14px] text-[#14517e] font-semibold mb-1.5 flex flex-wrap items-center gap-2">
                  <span>{selectedLesson.topic}</span>
                  {(lessonCounts.mcq > 0 ||
                    lessonTfCount > 0 ||
                    lessonEssays.length > 0 ||
                    lessonCodes.length > 0) && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-muted font-normal tabular-nums">
                        {[
                          lessonCounts.mcq > 0
                            ? `${lessonCounts.mcq} TN`
                            : null,
                          lessonTfCount > 0 ? `${lessonTfCount} Đ/S` : null,
                          lessonEssays.length > 0
                            ? `${lessonEssays.length} Tự luận`
                            : null,
                          lessonCodes.length > 0
                            ? `${lessonCodes.length} Code`
                            : null,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </span>
                    </>
                  )}
                </div>

                <h2 className="text-navy2 text-[25px] sm:text-[27px] font-bold leading-snug mb-4">
                  Bài {selectedLesson.id}. {selectedLesson.title}
                </h2>

                <div
                  role="tablist"
                  aria-label="Mục nội dung bài học"
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-paper border border-line rounded-lg mb-5"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'theory'}
                    onClick={() => setActiveTab('theory')}
                    className={`px-3.5 py-1.5 text-[15px] rounded-md cursor-pointer transition-colors whitespace-nowrap ${
                      activeTab === 'theory'
                        ? 'bg-white text-navy2 font-semibold border border-line shadow-xs'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    Kiến thức trọng tâm
                  </button>
                  {lessonEssays.length > 0 && (
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'essay'}
                      onClick={() => setActiveTab('essay')}
                      className={`px-3.5 py-1.5 text-[15px] rounded-md cursor-pointer transition-colors whitespace-nowrap tabular-nums ${
                        activeTab === 'essay'
                          ? 'bg-white text-navy2 font-semibold border border-line shadow-xs'
                          : 'text-muted hover:text-ink'
                      }`}
                    >
                      Tự luận có đáp án ({lessonEssays.length})
                    </button>
                  )}
                  {lessonCodes.length > 0 && (
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'code'}
                      onClick={() => setActiveTab('code')}
                      className={`px-3.5 py-1.5 text-[15px] rounded-md cursor-pointer transition-colors whitespace-nowrap tabular-nums ${
                        activeTab === 'code'
                          ? 'bg-white text-navy2 font-semibold border border-line shadow-xs'
                          : 'text-muted hover:text-ink'
                      }`}
                    >
                      Đoán kết quả Code ({lessonCodes.length})
                    </button>
                  )}
                </div>

                {activeTab === 'theory' && (
                  <div className="space-y-4 text-[17px] leading-relaxed">
                    {knowledge && knowledge.summary.length > 0 ? (
                      <div className="space-y-3">
                        <h3 className="text-navy2 text-[19px] font-bold">
                          Tóm tắt kiến thức cốt lõi cần nắm
                        </h3>
                        <div className="space-y-2.5">
                          {knowledge.summary.map((pt, idx) => (
                            <div
                              key={idx}
                              className="bg-paper border border-line rounded-lg px-4 py-3"
                            >
                              <strong className="text-navy2 block mb-0.5 text-[16.5px]">
                                {pt.heading}
                              </strong>
                              <p className="text-ink text-[16px] leading-[1.65]">
                                <RichText text={pt.content} />
                              </p>
                            </div>
                          ))}
                        </div>
                        <p className="text-[13.5px] text-muted">
                          Nguồn học liệu: {knowledge.sourceLabel}
                        </p>
                      </div>
                    ) : (
                      <p className="text-muted">
                        Đọc nội dung tương ứng trong SGK Tin học 10 – Kết nối
                        tri thức với cuộc sống.
                      </p>
                    )}

                    <div className="pt-2">
                      <h3 className="text-navy2 text-[19px] font-bold mb-1.5">
                        Nhiệm vụ tự học gợi ý
                      </h3>
                      <ol className="list-decimal pl-6 space-y-1 text-[16px]">
                        <li>
                          Đọc lại định nghĩa, quy tắc và ví dụ trong phần tóm
                          tắt kết hợp SGK Tin học 10.
                        </li>
                        <li>
                          Ghi chú các cú pháp, công thức hoặc lỗi thường gặp vào
                          vở ôn tập.
                        </li>
                        {lessonEssays.length > 0 && (
                          <li>
                            Tự giải {lessonEssays.length} câu hỏi tự luận rồi
                            mở hướng dẫn để đối chiếu.
                          </li>
                        )}
                        {lessonCounts.mcq > 0 && (
                          <li>
                            Chuyển sang Nhánh 2 để làm {lessonCounts.mcq} câu
                            trắc nghiệm
                            {lessonTfCount > 0
                              ? ` và ${lessonTfCount} câu Đúng/Sai`
                              : ''}
                            {lessonCodes.length > 0
                              ? ` cùng ${lessonCodes.length} bài tập đoán kết quả Code`
                              : ''}
                            .
                          </li>
                        )}
                      </ol>
                    </div>
                  </div>
                )}

                {activeTab === 'essay' && (
                  <EssayList essays={lessonEssays} />
                )}

                {activeTab === 'code' && (
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[15px] text-muted">
                      <span>
                        Nhẩm kết quả trước khi mở đáp án, hoặc nhấn nút bên dưới
                        để luyện chấm điểm tự động.
                      </span>
                      <button
                        type="button"
                        onClick={() => onGoPractice(selectedLesson.id, 'code')}
                        className="text-blue-brand font-semibold hover:underline cursor-pointer"
                      >
                        Luyện nhập đáp án có chấm điểm →
                      </button>
                    </div>
                    {lessonCodes.map((cp, idx) => {
                      const isOpen = Boolean(openCodeIds[cp.id]);
                      return (
                        <div
                          key={cp.id}
                          className="border border-line rounded-xl p-4 bg-white"
                        >
                          <div className="text-[15px] font-bold text-navy2 mb-2">
                            Câu {idx + 1}. Xác định kết quả in ra màn hình:
                          </div>
                          <pre className="font-mono text-[13.5px] leading-[1.6] bg-[#0b203a] text-[#eef6ff] px-4 py-3 rounded-[10px] border border-[#1d3b60] overflow-x-auto whitespace-pre mb-3">
                            {cp.code}
                          </pre>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() =>
                              setOpenCodeIds((prev) => ({
                                ...prev,
                                [cp.id]: !prev[cp.id],
                              }))
                            }
                            className="inline-flex items-center gap-1.5 bg-[#e8f2fb] hover:bg-[#d8e9f8] text-navy2 border border-[#c9dced] rounded-lg px-3.5 py-1.5 text-[14.5px] font-semibold cursor-pointer transition-colors"
                          >
                            {isOpen ? (
                              <>
                                <ChevronUp
                                  className="w-4 h-4"
                                  aria-hidden="true"
                                />
                                <span>Ẩn đáp án</span>
                              </>
                            ) : (
                              <>
                                <ChevronDown
                                  className="w-4 h-4"
                                  aria-hidden="true"
                                />
                                <span>Xem đáp án & giải thích</span>
                              </>
                            )}
                          </button>
                          {isOpen && (
                            <div className="mt-3 p-3 rounded-lg bg-good-bg text-good-ink border border-[#7cc9a7] space-y-1.5 text-[15px]">
                              <div>
                                <strong>Đáp án xuất màn hình:</strong>
                              </div>
                              <pre className="font-mono text-[13.5px] bg-white/85 text-ink px-3 py-1.5 rounded border border-black/10 overflow-x-auto whitespace-pre-wrap">
                                {cp.output}
                              </pre>
                              <p>
                                <strong>Giải thích:</strong> {cp.explain}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="mt-6 pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onGoPractice(selectedLesson.id, 'mcq')}
                      className="inline-flex items-center justify-center bg-blue-brand hover:bg-blue-hover text-white rounded-lg px-4 py-2 text-[15.5px] cursor-pointer transition-colors duration-150"
                    >
                      Ôn luyện bài này
                    </button>
                    {lessonTfCount > 0 && (
                      <button
                        type="button"
                        onClick={() => onGoPractice(selectedLesson.id, 'tf')}
                        className="inline-flex items-center justify-center bg-[#e8f2fb] hover:bg-[#d8e9f8] text-navy2 border border-[#c9dced] rounded-lg px-3.5 py-2 text-[15px] cursor-pointer transition-colors duration-150"
                      >
                        Luyện Đúng/Sai
                      </button>
                    )}
                    {lessonCodes.length > 0 && (
                      <button
                        type="button"
                        onClick={() => onGoPractice(selectedLesson.id, 'code')}
                        className="inline-flex items-center justify-center bg-[#e8f2fb] hover:bg-[#d8e9f8] text-navy2 border border-[#c9dced] rounded-lg px-3.5 py-2 text-[15px] cursor-pointer transition-colors duration-150"
                      >
                        Đoán Code
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={selectedLesson.id <= 1}
                      onClick={() => onSelectLesson(selectedLesson.id - 1)}
                      className="inline-flex items-center gap-1 bg-[#e8f2fb] hover:bg-[#d8e9f8] text-navy2 border border-[#c9dced] rounded-lg px-3 py-1.5 text-[15px] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-colors duration-150"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      <span>Bài trước</span>
                    </button>
                    <button
                      type="button"
                      disabled={selectedLesson.id >= TOTAL_LESSONS}
                      onClick={() => onSelectLesson(selectedLesson.id + 1)}
                      className="inline-flex items-center gap-1 bg-[#e8f2fb] hover:bg-[#d8e9f8] text-navy2 border border-[#c9dced] rounded-lg px-3 py-1.5 text-[15px] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-colors duration-150"
                    >
                      <span>Bài sau</span>
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
