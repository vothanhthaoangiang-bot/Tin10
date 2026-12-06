import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { EssayQuestion } from '../types';
import { FormattedEssayText } from './RichText';

interface EssayListProps {
  essays: EssayQuestion[];
  showScratchpad?: boolean;
  showLessonTag?: boolean;
}

export function EssayList({
  essays,
  showScratchpad = false,
  showLessonTag = false,
}: EssayListProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});

  if (essays.length === 0) {
    return (
      <div className="bg-notice-bg border border-[#edd084] rounded-lg px-4 py-3 text-[16px]">
        Chưa có câu hỏi tự luận cho bài học này. Các bài có ngân hàng tự luận
        gồm: Bài 1–4, 8, 9, 11 và Bài 16–32.
      </div>
    );
  }

  const allOpen = essays.every((e) => openIds[e.id]);

  const toggleAll = () => {
    if (allOpen) {
      setOpenIds({});
    } else {
      const next: Record<string, boolean> = {};
      essays.forEach((e) => {
        next[e.id] = true;
      });
      setOpenIds(next);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="text-[15px] text-muted tabular-nums">
          Tổng cộng {essays.length} câu hỏi tự luận (đã rà soát loại trùng)
        </span>
        <button
          type="button"
          onClick={toggleAll}
          className="text-[14.5px] text-blue-brand hover:underline font-semibold cursor-pointer"
        >
          {allOpen ? 'Thu gọn tất cả đáp án' : 'Mở tất cả hướng dẫn giải'}
        </button>
      </div>

      <div className="space-y-3.5">
        {essays.map((es, idx) => {
          const isOpen = Boolean(openIds[es.id]);
          return (
            <div
              key={es.id}
              className="border border-line rounded-xl p-4 sm:p-5 bg-white"
            >
              <div className="flex flex-wrap items-center gap-2 text-[14.5px] text-navy2 font-bold mb-1.5">
                <span>Câu {idx + 1}</span>
                <span className="text-muted font-normal" aria-hidden="true">
                  ·
                </span>
                <span className="text-muted font-normal">{es.level}</span>
                {showLessonTag && (
                  <>
                    <span className="text-muted font-normal" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-muted font-normal">Bài {es.l}</span>
                  </>
                )}
              </div>

              <div className="mb-3">
                <FormattedEssayText text={es.q} />
              </div>

              {showScratchpad && (
                <div className="mb-3">
                  <label
                    htmlFor={`note_${es.id}`}
                    className="block text-[14px] text-muted mb-1"
                  >
                    Nháp câu trả lời / mã Python của em (tự đối chiếu với hướng
                    dẫn giải):
                  </label>
                  <textarea
                    id={`note_${es.id}`}
                    rows={3}
                    value={notes[es.id] || ''}
                    onChange={(e) =>
                      setNotes((prev) => ({ ...prev, [es.id]: e.target.value }))
                    }
                    placeholder="Viết ý chính hoặc đoạn mã của em tại đây..."
                    className="w-full p-2.5 border border-[#c5d4e2] rounded-lg bg-[#fbfdff] text-[15px] text-ink focus:outline-none focus:border-blue-brand"
                  />
                </div>
              )}

              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() =>
                  setOpenIds((prev) => ({ ...prev, [es.id]: !prev[es.id] }))
                }
                className="inline-flex items-center gap-1.5 bg-[#e8f2fb] hover:bg-[#d8e9f8] text-navy2 border border-[#c9dced] rounded-lg px-3.5 py-1.5 text-[15px] font-semibold cursor-pointer transition-colors"
              >
                {isOpen ? (
                  <>
                    <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    <span>Ẩn hướng dẫn giải</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    <span>Xem hướng dẫn giải</span>
                  </>
                )}
              </button>

              {isOpen && (
                <div className="mt-3 pt-3 border-t border-line bg-[#f6fafe] rounded-lg p-3.5">
                  <div className="text-[14px] font-bold text-[#14517e] mb-2">
                    Hướng dẫn giải / Đáp án tham khảo
                  </div>
                  <FormattedEssayText text={es.answer} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
