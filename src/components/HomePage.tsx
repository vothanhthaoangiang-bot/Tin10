import { BookOpen, FilePenLine, Puzzle } from 'lucide-react';
import { PageId } from '../types';

interface HomePageProps {
  guestVisits: number;
  studentCount: number;
  onNavigate: (page: PageId) => void;
}

const BRANCH_CARDS: Array<{
  id: PageId;
  icon: typeof BookOpen;
  title: string;
  description: string;
  cta: string;
}> = [
  {
    id: 'lessons',
    icon: BookOpen,
    title: 'Nhánh 1. Nội dung học tập',
    description:
      'Tra cứu danh mục bài học, mục tiêu, kiến thức trọng tâm và phần tự học theo từng bài.',
    cta: 'Vào học tập',
  },
  {
    id: 'practice',
    icon: Puzzle,
    title: 'Nhánh 2. Ôn luyện',
    description:
      'Luyện tập theo bài với câu hỏi mức cơ bản, thông hiểu và vận dụng; nhận phản hồi sau mỗi câu.',
    cta: 'Vào ôn luyện',
  },
  {
    id: 'exam',
    icon: FilePenLine,
    title: 'Nhánh 3. Phòng kiểm tra',
    description: 'Chọn ôn một bài, nhiều bài hoặc đề theo giai đoạn học kì.',
    cta: 'Vào phòng kiểm tra',
  },
];

export function HomePage({
  guestVisits,
  studentCount,
  onNavigate,
}: HomePageProps) {
  return (
    <section aria-label="Trang chủ">
      <div className="bg-gradient-to-br from-navy2 to-blue-brand text-white rounded-2xl p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6 items-center shadow-[0_8px_24px_rgba(11,42,80,0.14)]">
        <div>
          <h2 className="text-[26px] sm:text-[31px] font-bold leading-tight mb-2.5 text-balance">
            Chào mừng đến với lớp học Tin học 10!
          </h2>
          <p className="text-[#e3f3ff] my-1.5 text-[18px]">
            Học theo bài · Luyện tập theo mức độ · Tự đánh giá tiến bộ
          </p>
          <p className="text-[#e3f3ff] my-2 text-[17px] leading-relaxed">
            Hệ thống hỗ trợ khách tham quan xem nội dung bài học và học sinh lưu
            kết quả ôn luyện trên thiết bị đang sử dụng.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('lessons')}
            className="mt-4 inline-flex items-center justify-center bg-gold hover:bg-gold-hover text-ink font-semibold rounded-lg px-5 py-2.5 text-[17px] cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Khám phá bài học
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/10 border border-white/25 rounded-xl p-3.5">
            <b className="block text-[30px] leading-tight text-gold tabular-nums">
              {guestVisits}
            </b>
            <span className="text-[15px] text-[#e8f4ff] leading-snug block mt-0.5">
              Lượt khách trên thiết bị
            </span>
          </div>
          <div className="bg-white/10 border border-white/25 rounded-xl p-3.5">
            <b className="block text-[30px] leading-tight text-gold tabular-nums">
              {studentCount}
            </b>
            <span className="text-[15px] text-[#e8f4ff] leading-snug block mt-0.5">
              Hồ sơ học sinh trên thiết bị
            </span>
          </div>
          <div className="bg-white/10 border border-white/25 rounded-xl p-3.5">
            <b className="block text-[30px] leading-tight text-gold tabular-nums">
              34
            </b>
            <span className="text-[15px] text-[#e8f4ff] leading-snug block mt-0.5">
              Bài học trong SGK
            </span>
          </div>
          <div className="bg-white/10 border border-white/25 rounded-xl p-3.5">
            <b className="block text-[30px] leading-tight text-gold tabular-nums">
              3
            </b>
            <span className="text-[15px] text-[#e8f4ff] leading-snug block mt-0.5">
              Phân hệ học tập
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-5">
        {BRANCH_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <article
              key={card.id}
              className="bg-white border border-line rounded-[14px] p-5 shadow-[0_3px_12px_rgba(11,42,80,0.04)] flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div>
                <div className="text-blue-brand mb-2.5">
                  <Icon className="w-9 h-9 stroke-[1.75]" aria-hidden="true" />
                </div>
                <h3 className="text-navy2 text-[22px] font-bold leading-snug mb-2">
                  {card.title}
                </h3>
                <p className="text-muted text-[17px] leading-relaxed mb-4">
                  {card.description}
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate(card.id)}
                  className="inline-flex items-center justify-center bg-blue-brand hover:bg-blue-hover text-white rounded-lg px-4 py-2 text-[16px] cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-brand"
                >
                  {card.cta}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
