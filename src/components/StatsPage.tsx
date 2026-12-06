import { useMemo } from 'react';
import { Download } from 'lucide-react';
import { LESSONS_FLAT } from '../data/curriculum';
import { AttemptRecord, StudentProfile } from '../types';
import { exportStatsCsv } from '../utils/storage';

interface StatsPageProps {
  guestVisits: number;
  students: StudentProfile[];
  attempts: AttemptRecord[];
  totalQuestions: number;
  questionBreakdown?: string;
}

function ScoreBar({ percent, idSuffix }: { percent: number; idSuffix: string }) {
  const clamped = Math.max(0, Math.min(100, percent));
  const gradId = `barGrad-${idSuffix}`;

  return (
    <svg
      className="w-full h-[13px] rounded-full overflow-hidden block"
      viewBox="0 0 100 13"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1685b8" />
          <stop offset="100%" stopColor="#55d6e8" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="100" height="13" rx="6.5" fill="#e5edf5" />
      {clamped > 0 && (
        <rect
          x="0"
          y="0"
          width={clamped}
          height="13"
          rx="6.5"
          fill={`url(#${gradId})`}
        />
      )}
    </svg>
  );
}

export function StatsPage({
  guestVisits,
  students,
  attempts,
  totalQuestions,
  questionBreakdown,
}: StatsPageProps) {
  const overallAvg = useMemo(() => {
    if (attempts.length === 0) return null;
    const sum = attempts.reduce((acc, item) => acc + item.score, 0);
    return sum / attempts.length;
  }, [attempts]);

  const passRate = useMemo(() => {
    if (attempts.length === 0) return null;
    const passed = attempts.filter((item) => item.score >= 5).length;
    return (100 * passed) / attempts.length;
  }, [attempts]);

  const classRows = useMemo(() => {
    const classes = [...new Set(students.map((s) => s.cl))].sort((a, b) =>
      a.localeCompare(b, 'vi')
    );
    return classes.map((cl) => {
      const matched = attempts.filter((a) => a.cl === cl);
      const avg = matched.length
        ? matched.reduce((sum, item) => sum + item.score, 0) / matched.length
        : 0;
      return { cl, count: matched.length, avg };
    });
  }, [students, attempts]);

  const lessonRows = useMemo(() => {
    const byLesson = new Map<number, { correct: number; total: number }>();
    attempts.forEach((attempt) => {
      Object.entries(attempt.lessonPerformance || {}).forEach(([idStr, perf]) => {
        const id = Number(idStr);
        const existing = byLesson.get(id) || { correct: 0, total: 0 };
        existing.correct += perf.correct;
        existing.total += perf.total;
        byLesson.set(id, existing);
      });
    });

    return [...byLesson.entries()]
      .map(([id, perf]) => ({
        id,
        total: perf.total,
        avg: perf.total ? (10 * perf.correct) / perf.total : 0,
        title: LESSONS_FLAT.find((l) => l.id === id)?.title || '',
      }))
      .sort((a, b) => a.avg - b.avg);
  }, [attempts]);

  const studentRows = useMemo(() => {
    return students.map((student) => {
      const matched = attempts.filter(
        (a) => a.name === student.name && a.cl === student.cl
      );
      const avg = matched.length
        ? (
            matched.reduce((sum, item) => sum + item.score, 0) / matched.length
          ).toFixed(2)
        : '—';

      const lessonIds = [
        ...new Set(
          matched.flatMap((item) =>
            Object.keys(item.lessonPerformance || {}).map(Number)
          )
        ),
      ].sort((a, b) => a - b);

      const weakLessons = lessonIds
        .map((id) => {
          const vals = matched
            .map((a) => a.lessonPerformance?.[id])
            .filter(Boolean);
          const total = vals.reduce((sum, v) => sum + (v?.total || 0), 0);
          const correct = vals.reduce((sum, v) => sum + (v?.correct || 0), 0);
          return { id, rate: total ? correct / total : 0 };
        })
        .filter((x) => x.rate < 0.5)
        .map((x) => `Bài ${x.id}`);

      return {
        student,
        attemptCount: matched.length,
        avg,
        weakText: weakLessons.length
          ? weakLessons.join(', ')
          : matched.length
          ? 'Chưa phát hiện'
          : 'Chưa có dữ liệu',
      };
    });
  }, [students, attempts]);

  const statCardClass =
    'bg-white border border-line rounded-[14px] p-4 sm:p-5 shadow-[0_3px_12px_rgba(11,42,80,0.04)]';

  return (
    <section aria-label="Dashboard thống kê học tập">
      <div className="bg-white border border-line rounded-[14px] p-5 sm:p-6 my-4">
        <h2 className="text-navy2 text-[25px] font-bold mb-3">
          Thống kê học tập
        </h2>

        <div className="bg-notice-bg border border-[#edd084] rounded-lg px-4 py-3 text-[16px] mb-5">
          Dữ liệu thống kê ở phiên bản này chỉ phản ánh hoạt động trên trình
          duyệt hiện tại. Chưa phải thống kê tập trung của toàn trường.
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className={statCardClass}>
            <h3 className="text-navy2 text-[18px] font-bold mb-1.5">
              Lượt khách
            </h3>
            <div className="text-[34px] leading-tight text-blue-brand font-bold tabular-nums">
              {guestVisits}
            </div>
          </div>
          <div className={statCardClass}>
            <h3 className="text-navy2 text-[18px] font-bold mb-1.5">
              Hồ sơ học sinh
            </h3>
            <div className="text-[34px] leading-tight text-blue-brand font-bold tabular-nums">
              {students.length}
            </div>
          </div>
          <div className={statCardClass}>
            <h3 className="text-navy2 text-[18px] font-bold mb-1.5">
              Lượt hoàn thành
            </h3>
            <div className="text-[34px] leading-tight text-blue-brand font-bold tabular-nums">
              {attempts.length}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className={statCardClass}>
            <h3 className="text-navy2 text-[18px] font-bold mb-1.5">
              Điểm trung bình toàn hệ thống
            </h3>
            <div className="text-[34px] leading-tight text-blue-brand font-bold tabular-nums">
              {overallAvg === null ? '—' : `${overallAvg.toFixed(2)}/10`}
            </div>
          </div>
          <div className={statCardClass}>
            <h3 className="text-navy2 text-[18px] font-bold mb-1.5">
              Tỉ lệ hoàn thành đạt từ 5 điểm
            </h3>
            <div className="text-[34px] leading-tight text-blue-brand font-bold tabular-nums">
              {passRate === null ? '—' : `${passRate.toFixed(1)}%`}
            </div>
          </div>
          <div className={statCardClass}>
            <h3 className="text-navy2 text-[18px] font-bold mb-1.5">
              Số câu hỏi trong ngân hàng
            </h3>
            <div className="text-[34px] leading-tight text-blue-brand font-bold tabular-nums">
              {totalQuestions}
            </div>
            {questionBreakdown && (
              <p className="text-[13px] text-muted mt-1 tabular-nums">
                {questionBreakdown}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-navy2 text-[20px] font-bold mb-2.5">
              Phân tích theo lớp
            </h3>
            {classRows.length === 0 ? (
              <p className="text-muted text-[16px]">Chưa có dữ liệu lớp học.</p>
            ) : (
              <div className="space-y-2.5">
                {classRows.map((row, idx) => (
                  <div
                    key={row.cl}
                    className="grid grid-cols-[1fr_2fr_75px] sm:grid-cols-[minmax(130px,220px)_1fr_80px] gap-3 items-center text-[16px]"
                  >
                    <strong className="text-ink truncate">{row.cl}</strong>
                    <ScoreBar
                      percent={row.count ? row.avg * 10 : 0}
                      idSuffix={`class-${idx}`}
                    />
                    <span className="text-right tabular-nums text-[15px]">
                      {row.count ? `${row.avg.toFixed(2)}/10` : 'Chưa có'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-navy2 text-[20px] font-bold mb-2.5">
              Phân tích theo bài học / nhóm kiến thức
            </h3>
            {lessonRows.length === 0 ? (
              <p className="text-muted text-[16px]">
                Chưa đủ dữ liệu để phân tích theo bài học.
              </p>
            ) : (
              <div className="space-y-2.5">
                {lessonRows.map((row) => (
                  <div
                    key={row.id}
                    className="grid grid-cols-[1fr_2fr_75px] sm:grid-cols-[minmax(180px,300px)_1fr_80px] gap-3 items-center text-[16px]"
                  >
                    <span className="text-ink truncate" title={`Bài ${row.id}. ${row.title}`}>
                      Bài {row.id}. {row.title}
                    </span>
                    <ScoreBar
                      percent={row.avg * 10}
                      idSuffix={`lesson-${row.id}`}
                    />
                    <span className="text-right tabular-nums text-[15px]">
                      {row.avg.toFixed(2)}/10
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-navy2 text-[20px] font-bold mb-2.5">
              Kết quả theo từng học sinh
            </h3>
            {studentRows.length === 0 ? (
              <p className="text-muted text-[16px]">
                Chưa có hồ sơ học sinh trên trình duyệt này.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-[16px]">
                  <thead>
                    <tr className="bg-[#eaf2fa] text-navy2">
                      <th className="border border-line px-3 py-2 text-left font-bold">
                        Học sinh
                      </th>
                      <th className="border border-line px-3 py-2 text-left font-bold">
                        Lớp
                      </th>
                      <th className="border border-line px-3 py-2 text-left font-bold">
                        Số lượt làm
                      </th>
                      <th className="border border-line px-3 py-2 text-left font-bold">
                        Điểm TB
                      </th>
                      <th className="border border-line px-3 py-2 text-left font-bold">
                        Bài có kết quả thấp
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {studentRows.map((row) => (
                      <tr
                        key={`${row.student.name}-${row.student.cl}`}
                        className="hover:bg-[#f8fbfe]"
                      >
                        <td className="border border-line px-3 py-2">
                          {row.student.name}
                        </td>
                        <td className="border border-line px-3 py-2">
                          {row.student.cl}
                        </td>
                        <td className="border border-line px-3 py-2 tabular-nums">
                          {row.attemptCount}
                        </td>
                        <td className="border border-line px-3 py-2 tabular-nums">
                          {row.avg}
                        </td>
                        <td className="border border-line px-3 py-2">
                          {row.weakText}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => exportStatsCsv(students, attempts)}
            className="inline-flex items-center gap-2 bg-[#e8f2fb] hover:bg-[#d8e9f8] text-navy2 border border-[#c9dced] rounded-lg px-4 py-2 text-[16px] cursor-pointer transition-colors duration-150"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Xuất thống kê CSV</span>
          </button>
        </div>
      </div>
    </section>
  );
}
