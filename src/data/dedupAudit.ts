import { DedupAuditItem, Question } from '../types';

export interface DuplicatePair {
  a: Question;
  b: Question;
  similarity: number;
  sameLesson: boolean;
  aIsCustom: boolean;
  bIsCustom: boolean;
}

export const DEDUP_SUMMARY = {
  removedOriginalMcqs: 8,
  removedCrossLessonMcqs: 1,
  mergedCd5Essays: 27,
  skippedVerbatimKnowledgeCopies: 34,
  skippedVerbatimKnowledgeMcqStems: 34,
  fixedPdfIssues: 5,
  crossFormatNotes: 6,
};

export const DEDUP_AUDIT_LOG: DedupAuditItem[] = [
  // 1. Hiệu đính lỗi đánh máy & đáp án trong tệp PDF gốc
  {
    id: 'FIX-1',
    lessonId: 17,
    category: 'Hiệu đính lỗi PDF',
    kept: "RS-B17-Q6: A. 'Python Python Python 10' (đáp án đúng), B. 'PythonPythonPython10', C. 'Python Python Python10', D. Báo lỗi TypeError",
    removedOrFixed: "PDF gốc trùng phương án A & B ('Python Python Python 10') và gạch chân đáp án C ('Python Python Python10')",
    reason: "Trong Python, xâu 'Python ' có dấu cách ở cuối nên 'Python ' * 3 + '10' tạo ra khoảng trắng trước '10'.",
  },
  {
    id: 'FIX-2',
    lessonId: 9,
    category: 'Hiệu đính lỗi PDF',
    kept: 'Tiêu đề "An toàn trên không gian mạng" · RS-B9-Q1: "với ý đồ xấu"',
    removedOrFixed: 'PDF gốc viết "KHÔNG GIANG MẠNG" và "với đồ xấu"',
    reason: 'Chuẩn hóa chính tả tiếng Việt theo SGK Tin học 10 (KNTT).',
  },
  {
    id: 'FIX-3',
    lessonId: 23,
    category: 'Hiệu đính lỗi PDF',
    kept: 'ES-RS-B23-Q1: "Thêm phần tử x vào CUỐI danh sách A."',
    removedOrFixed: 'PDF gốc viết "CỦI danh sách A" (xuất hiện ở cả 2 tệp PDF)',
    reason: 'Sửa lỗi gõ dấu tiếng Việt trong hướng dẫn giải tự luận.',
  },
  {
    id: 'FIX-4',
    lessonId: 24,
    category: 'Hiệu đính lỗi PDF',
    kept: 'CP-B24-Q3: "Nhân xâu \'Abc\' với 3 lặp lại 3 lần thành \'AbcAbcAbc\'."',
    removedOrFixed: 'PDF gốc viết hoa sai giữa câu: "Lặp lại 3 lần"',
    reason: 'Chuẩn hóa chữ hoa/thường trong giải thích chi tiết.',
  },
  {
    id: 'FIX-5',
    lessonId: 29,
    category: 'Hiệu đính lỗi PDF',
    kept: 'CP-B28-Q4, CP-B29-Q1..Q4: Bỏ dấu chú thích # ở dòng lệnh minh họa lỗi ngoại lệ',
    removedOrFixed: 'PDF gốc chú thích hóa (# print(10 / 0)) khiến người học dễ nhầm không sinh lỗi',
    reason: 'Giúp học sinh nhìn trực tiếp lệnh gây lỗi NameError, ZeroDivisionError, IndexError, ValueError, TypeError.',
  },

  // 2. Loại bỏ câu trắc nghiệm trùng lặp (9 câu: 1 trùng chéo giữa 2 bài PDF + 8 trùng giữa ngân hàng HTML gốc và PDF)
  {
    id: 'MCQ-DUP-1',
    lessonId: 31,
    category: 'Trắc nghiệm',
    kept: 'RS-B19-Q9 (Bài 19 · Vận dụng): Biểu thức lôgic kiểm tra năm nhuận trong Python',
    removedOrFixed: 'PDF Bài 31 Câu 8 (Vận dụng): Hàm is_leap(y) kiểm tra năm nhuận trả về True khi nào?',
    reason: 'Trùng hoàn toàn kiến thức và biểu thức đáp án (y % 400 == 0) or (y % 4 == 0 and y % 100 != 0).',
  },
  {
    id: 'MCQ-DUP-2',
    lessonId: 16,
    category: 'Trắc nghiệm',
    kept: 'RS-B16-Q1: Ngôn ngữ lập trình nào sau đây là ngôn ngữ lập trình bậc cao?',
    removedOrFixed: 'SYS-9 (gốc): Python thuộc loại ngôn ngữ lập trình nào?',
    reason: 'Trùng nội dung nhận biết Python là ngôn ngữ lập trình bậc cao.',
  },
  {
    id: 'MCQ-DUP-3',
    lessonId: 17,
    category: 'Trắc nghiệm',
    kept: 'RS-B17-Q2: Cú pháp của lệnh gán đơn trong Python là gì?',
    removedOrFixed: 'SYS-10 (gốc): Trong Python, phép gán giá trị cho biến thường dùng kí hiệu nào?',
    reason: 'Trùng nội dung nhận biết toán tử gán (=) trong Python.',
  },
  {
    id: 'MCQ-DUP-4',
    lessonId: 18,
    category: 'Trắc nghiệm',
    kept: 'RS-B18-Q1: Câu lệnh nào trong Python dùng để nhận dữ liệu nhập vào từ bàn phím?',
    removedOrFixed: 'SYS-11 (gốc): Lệnh input() trong Python có chức năng chính nào?',
    reason: 'Trùng nội dung câu lệnh input() nhận dữ liệu từ bàn phím.',
  },
  {
    id: 'MCQ-DUP-5',
    lessonId: 20,
    category: 'Trắc nghiệm',
    kept: 'RS-B20-Q1: Câu lệnh lặp for trong Python được dùng cho cấu trúc lặp nào?',
    removedOrFixed: 'SYS-13 (gốc): Vòng lặp for thường phù hợp khi nào?',
    reason: 'Trùng nội dung vòng lặp for với số lần lặp xác định trước.',
  },
  {
    id: 'MCQ-DUP-6',
    lessonId: 21,
    category: 'Trắc nghiệm',
    kept: 'RS-B21-Q5: Nguyên nhân và cách tránh lặp vô tận trong câu lệnh while',
    removedOrFixed: 'SYS-14 (gốc): Điểm cần chú ý khi dùng while là gì?',
    reason: 'Trùng nội dung cập nhật điều kiện dừng của vòng lặp while.',
  },
  {
    id: 'MCQ-DUP-7',
    lessonId: 22,
    category: 'Trắc nghiệm',
    kept: 'RS-B22-Q1: Kiểu dữ liệu danh sách (list) được khởi tạo bằng cặp dấu ngoặc nào?',
    removedOrFixed: 'SYS-15 (gốc): Kiểu dữ liệu danh sách trong Python thường được viết bằng cặp dấu nào?',
    reason: 'Trùng hoàn toàn câu hỏi nhận biết cặp ngoặc vuông [ ].',
  },
  {
    id: 'MCQ-DUP-8',
    lessonId: 24,
    category: 'Trắc nghiệm',
    kept: 'RS-B24-Q1: Xâu ký tự (string) trong Python là dãy các ký tự thuộc chuẩn mã hóa nào?',
    removedOrFixed: 'SYS-16 (gốc): Xâu kí tự dùng để biểu diễn loại dữ liệu nào?',
    reason: 'Câu hỏi trong bộ rà soát chặt chẽ và đầy đủ hơn (chuẩn Unicode).',
  },
  {
    id: 'MCQ-DUP-9',
    lessonId: 26,
    category: 'Trắc nghiệm',
    kept: 'RS-B26-Q1: Chương trình con là hàm (function) được định nghĩa bằng từ khóa nào?',
    removedOrFixed: 'SYS-17 (gốc): Trong Python, hàm được tạo bằng từ khóa nào?',
    reason: 'Trùng hoàn toàn câu hỏi nhận biết từ khóa def.',
  },

  // 3. Gộp & loại bỏ câu Tự luận trùng giữa 3 tệp PDF (27 câu ở tệp Chủ đề 5 + 34 bản sao nguyên văn ở tệp Kiến thức cần nắm)
  {
    id: 'ES-DUP-0',
    lessonId: 16,
    category: 'Tự luận',
    kept: 'Bộ câu hỏi rà soát (Bài 16–32): giữ bản gốc 34 câu tự luận và 34 đề mục trắc nghiệm NB',
    removedOrFixed: 'Tệp "Kiến thức cần nắm (Bài 1–34)" trang 3–13 (34 câu tự luận + 34 câu hỏi TN chép nguyên văn)',
    reason: 'Các trang Bài 16–32 của tệp Kiến thức cần nắm sao chép nguyên văn từ tệp Rà soát; chỉ trích xuất lý thuyết trọng tâm Bài 1–15, 33 và 34.',
  },
  {
    id: 'ES-DUP-16',
    lessonId: 16,
    category: 'Tự luận',
    kept: 'ES-RS-B16-Q1 (IDLE trực tiếp vs soạn thảo) · ES-RS-B16-Q2 (In 3 dòng thông tin cá nhân kèm #)',
    removedOrFixed: 'Chủ đề 5: Câu 2 & Câu 5',
    reason: 'Bản rà soát chi tiết hơn (có ví dụ trường THPT Nguyễn Bỉnh Khiêm và chú thích #).',
  },
  {
    id: 'ES-DUP-17',
    lessonId: 17,
    category: 'Tự luận',
    kept: 'ES-RS-B17-Q1 (3 quy tắc đặt tên biến + 2 ví dụ hợp lệ/không hợp lệ)',
    removedOrFixed: 'Chủ đề 5: Câu 2',
    reason: 'Trùng hoàn toàn yêu cầu và ví dụ minh họa.',
  },
  {
    id: 'ES-DUP-18',
    lessonId: 18,
    category: 'Tự luận',
    kept: 'ES-RS-B18-Q1 (Sửa lỗi ép kiểu input) · ES-RS-B18-Q2 (Nhập họ tên, năm sinh tính tuổi 2026)',
    removedOrFixed: 'Chủ đề 5: Câu 2 & Câu 5',
    reason: 'Cùng kiến thức ép kiểu input() và bài toán tính tuổi đến năm 2026; giữ bản đầy đủ hơn.',
  },
  {
    id: 'ES-DUP-19',
    lessonId: 19,
    category: 'Tự luận',
    kept: 'ES-RS-B19-Q1 (Cú pháp & cơ chế if-else)',
    removedOrFixed: 'Chủ đề 5: Câu 2',
    reason: 'Trùng nội dung trình bày cú pháp và cơ chế rẽ nhánh.',
  },
  {
    id: 'ES-DUP-21',
    lessonId: 21,
    category: 'Tự luận',
    kept: 'ES-RS-B21-Q1 (So sánh for & while) · ES-RS-B21-Q2 (Tổng chữ số bằng while)',
    removedOrFixed: 'Chủ đề 5: Câu 2 & Câu 5',
    reason: 'Trùng yêu cầu so sánh for/while và bài tập tổng các chữ số của n.',
  },
  {
    id: 'ES-DUP-22',
    lessonId: 22,
    category: 'Tự luận',
    kept: 'ES-RS-B22-Q1 (Khởi tạo list rỗng, append, len) · ES-RS-B22-Q2 (Nhập n số, tính TBC)',
    removedOrFixed: 'Chủ đề 5: Câu 1 & Câu 5',
    reason: 'Trùng nội dung khởi tạo list và bài toán tính trung bình cộng danh sách.',
  },
  {
    id: 'ES-DUP-23',
    lessonId: 23,
    category: 'Tự luận',
    kept: 'ES-RS-B23-Q1 (Phân biệt append và insert, kèm ví dụ)',
    removedOrFixed: 'Chủ đề 5: Câu 1',
    reason: 'Trùng câu hỏi phân biệt A.append(x) và A.insert(k, x); giữ cả Câu 5 (xóa số 0) và RS Q2 (xóa x bất kì).',
  },
  {
    id: 'ES-DUP-24',
    lessonId: 24,
    category: 'Tự luận',
    kept: 'ES-RS-B24-Q1 (Tính bất biến & sửa lỗi s[0]="A") · ES-RS-B24-Q2 (Đếm chữ số 0..9)',
    removedOrFixed: 'Chủ đề 5: Câu 1 & Câu 5',
    reason: 'Trùng nội dung tính bất biến của xâu và bài toán đếm chữ số trong S.',
  },
  {
    id: 'ES-DUP-25',
    lessonId: 25,
    category: 'Tự luận',
    kept: 'ES-RS-B25-Q1 (split/join & chuẩn hóa khoảng trắng) · ES-RS-B25-Q2 (Tách tên và họ đệm)',
    removedOrFixed: 'Chủ đề 5: Câu 2, Câu 3 & Câu 5',
    reason: 'ES-RS-B25-Q1 đã gộp trọn vẹn cả tác dụng split/join lẫn chuẩn hóa khoảng trắng thừa.',
  },
  {
    id: 'ES-DUP-26',
    lessonId: 26,
    category: 'Tự luận',
    kept: 'ES-RS-B26-Q1 (Hàm có/không return) · ES-RS-B26-Q2 (Hàm prime(n) & in SNT 1..20)',
    removedOrFixed: 'Chủ đề 5: Câu 3 & Câu 5',
    reason: 'Bản rà soát bao quát đầy đủ hơn kèm chương trình chính.',
  },
  {
    id: 'ES-DUP-27',
    lessonId: 27,
    category: 'Tự luận',
    kept: 'ES-RS-B27-Q1 (Tham số vs Đối số) · ES-RS-B27-Q2 (Hàm tim_max 3 số)',
    removedOrFixed: 'Chủ đề 5: Câu 1 & Câu 5',
    reason: 'Trùng nội dung phân biệt parameter/argument và viết hàm tìm giá trị lớn nhất 3 số.',
  },
  {
    id: 'ES-DUP-28',
    lessonId: 28,
    category: 'Tự luận',
    kept: 'ES-RS-B28-Q1 (Phân biệt biến cục bộ & toàn cục về nơi khai báo, phạm vi, thời gian tồn tại)',
    removedOrFixed: 'Chủ đề 5: Câu 1 & Câu 2',
    reason: 'Một câu so sánh đầy đủ thay thế cho hai câu hỏi tách lẻ.',
  },
  {
    id: 'ES-DUP-29',
    lessonId: 29,
    category: 'Tự luận',
    kept: 'ES-RS-B29-Q1 (Phân biệt 3 loại lỗi chương trình kèm ví dụ lỗi lôgic)',
    removedOrFixed: 'Chủ đề 5: Câu 1',
    reason: 'Trùng hoàn toàn yêu cầu phân biệt SyntaxError, RuntimeError và LogicError.',
  },
  {
    id: 'ES-DUP-30',
    lessonId: 30,
    category: 'Tự luận',
    kept: 'ES-RS-B30-Q1 (So sánh gỡ lỗi bằng print() và Debugger + ưu điểm)',
    removedOrFixed: 'Chủ đề 5: Câu 3 & Câu 4',
    reason: 'Gộp hai câu riêng lẻ thành một câu so sánh hoàn chỉnh.',
  },
  {
    id: 'ES-DUP-31',
    lessonId: 31,
    category: 'Tự luận',
    kept: 'ES-RS-B31-Q2 (Hàm is_leap, đếm và in năm nhuận từ Y1 đến Y2)',
    removedOrFixed: 'Chủ đề 5: Câu 5',
    reason: 'Trùng bài toán đếm năm nhuận trong đoạn [Y1, Y2].',
  },
  {
    id: 'ES-DUP-32',
    lessonId: 32,
    category: 'Tự luận',
    kept: 'ES-RS-B32-Q1 (Ý tưởng sắp xếp học sinh bằng cặp tuple (tên, họ_tên_đầy_đủ))',
    removedOrFixed: 'Chủ đề 5: Câu 3',
    reason: 'Trùng hoàn toàn nội dung thuật toán sắp xếp tên tiếng Việt.',
  },

  // 4. Ghi chú liên định dạng (Đoán kết quả Code giữ lại đầy đủ 85 câu để rèn kỹ năng tự nhập đáp án)
  {
    id: 'CF-1',
    lessonId: 19,
    category: 'Đoán kết quả Code',
    kept: 'Giữ nguyên CP-B19-Q1 (x=7 chẵn/lẻ) song song RS-B19-Q7',
    removedOrFixed: 'Không xóa — khác hình thức đánh giá',
    reason: 'Trắc nghiệm chọn A/B/C/D khác với bài tập tự gõ chính xác kết quả màn hình Python.',
  },
  {
    id: 'CF-2',
    lessonId: 20,
    category: 'Đoán kết quả Code',
    kept: 'Giữ nguyên CP-B20-Q3 (giai thừa 1..4 = 24) song song RS-B20-Q8',
    removedOrFixed: 'Không xóa — khác hình thức đánh giá',
    reason: 'Giúp học sinh tự nhẩm chạy tay vòng lặp for mà không dựa vào đáp án gợi ý.',
  },
  {
    id: 'CF-3',
    lessonId: 26,
    category: 'Đoán kết quả Code',
    kept: 'Giữ nguyên CP-B26-Q1 (add(3, 5) = 8) song song RS-B26-Q6',
    removedOrFixed: 'Không xóa — khác hình thức đánh giá',
    reason: 'Giữ đủ 5 câu/bài cho chế độ ôn luyện Đoán kết quả Code Python.',
  },
  {
    id: 'CF-4',
    lessonId: 28,
    category: 'Đoán kết quả Code',
    kept: 'Giữ nguyên CP-B28-Q1, Q2 (phạm vi biến cục bộ / global) song song RS-B28-Q7, Q8',
    removedOrFixed: 'Không xóa — khác hình thức đánh giá',
    reason: 'Củng cố phân biệt biến cục bộ và từ khóa global qua tự nhập kết quả.',
  },
  {
    id: 'CF-5',
    lessonId: 29,
    category: 'Đoán kết quả Code',
    kept: 'Giữ nguyên CP-B29-Q2 (IndexError trên A=[1,2,3], A[3]) song song RS-B29-Q7',
    removedOrFixed: 'Không xóa — khác hình thức đánh giá',
    reason: 'Luyện ghi nhớ đúng tên mã lỗi ngoại lệ Python khi không có 4 phương án chọn.',
  },
  {
    id: 'CF-6',
    lessonId: 8,
    category: 'Hiệu đính lỗi PDF',
    kept: 'RS-B8-Q5: Giữ đáp án A (IaaS) theo bản rà soát PDF của giáo viên',
    removedOrFixed: 'Bổ sung giải thích phân biệt hạ tầng lưu trữ (IaaS) với ứng dụng trực tuyến (SaaS)',
    reason: 'Đảm bảo thống nhất với đáp án gốc của bộ đề đã rà soát trong trường.',
  },
];

const STOPWORDS = new Set([
  'la', 'gi', 'cua', 'trong', 'sau', 'day', 'nao', 'duoc', 'dung', 'de',
  'cho', 'mot', 'cac', 'voi', 'khi', 'thi', 'co', 'khong', 'hay', 'va',
  'hoac', 'theo', 'tu', 'den', 'ra', 'man', 'hinh', 'python', 'cau', 'lenh',
  'bao', 'nhieu', 'gia', 'tri', 'ket', 'qua', 'doan', 'ma', 'sau', 'day',
]);

export function normalizeViText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(input: string): Set<string> {
  const norm = normalizeViText(input);
  const words = norm.split(' ').filter((w) => w.length > 1 && !STOPWORDS.has(w));
  if (words.length >= 2) return new Set(words);
  return new Set(norm.split(' ').filter((w) => w.length > 0));
}

function buildBigrams(input: string): Set<string> {
  const norm = normalizeViText(input).replace(/\s+/g, ' ');
  const grams = new Set<string>();
  for (let i = 0; i < norm.length - 1; i += 1) {
    grams.add(norm.slice(i, i + 2));
  }
  return grams;
}

export function textSimilarity(textA: string, textB: string): number {
  const normA = normalizeViText(textA);
  const normB = normalizeViText(textB);
  if (!normA || !normB) return 0;
  if (normA === normB) return 1;

  const setA = tokenize(textA);
  const setB = tokenize(textB);
  let inter = 0;
  setA.forEach((w) => {
    if (setB.has(w)) inter += 1;
  });
  const union = setA.size + setB.size - inter;
  const wordJaccard = union > 0 ? inter / union : 0;

  const bgA = buildBigrams(textA);
  const bgB = buildBigrams(textB);
  let bgInter = 0;
  bgA.forEach((g) => {
    if (bgB.has(g)) bgInter += 1;
  });
  const bgDice = bgA.size + bgB.size > 0 ? (2 * bgInter) / (bgA.size + bgB.size) : 0;

  return Math.round((wordJaccard * 0.65 + bgDice * 0.35) * 100) / 100;
}

export function findDuplicateMcqs(
  allQuestions: Question[],
  customIds: Set<string>,
  threshold = 0.65,
  onlySameLesson = false
): DuplicatePair[] {
  const pairs: DuplicatePair[] = [];
  const fullTexts = allQuestions.map((q) => (q.code ? `${q.q} ${q.code}` : q.q));

  for (let i = 0; i < allQuestions.length; i += 1) {
    for (let j = i + 1; j < allQuestions.length; j += 1) {
      const a = allQuestions[i];
      const b = allQuestions[j];
      const sameLesson = Number(a.l) === Number(b.l);
      if (onlySameLesson && !sameLesson) continue;

      const sim = textSimilarity(fullTexts[i], fullTexts[j]);
      if (sim >= threshold) {
        pairs.push({
          a,
          b,
          similarity: sim,
          sameLesson,
          aIsCustom: Boolean(a.id && customIds.has(a.id)),
          bIsCustom: Boolean(b.id && customIds.has(b.id)),
        });
      }
    }
  }

  return pairs.sort((x, y) => y.similarity - x.similarity);
}

export function findMatchesForDraft(
  draftText: string,
  allQuestions: Question[],
  threshold = 0.45
): Array<{ question: Question; similarity: number }> {
  const cleaned = draftText.trim();
  if (cleaned.length < 10) return [];
  const matches: Array<{ question: Question; similarity: number }> = [];
  for (const q of allQuestions) {
    const target = q.code ? `${q.q} ${q.code}` : q.q;
    const sim = textSimilarity(cleaned, target);
    if (sim >= threshold) {
      matches.push({ question: q, similarity: sim });
    }
  }
  return matches.sort((a, b) => b.similarity - a.similarity).slice(0, 5);
}
