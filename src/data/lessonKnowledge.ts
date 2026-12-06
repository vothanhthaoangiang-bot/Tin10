import { LessonKnowledge } from '../types';

export const LESSON_KNOWLEDGE: Record<number, LessonKnowledge> = {
  1: {
    lessonId: 1,
    sourceLabel: 'Hệ thống kiến thức cần nắm Tin học 10 (KNTT)',
    summary: [
      {
        heading: 'Thông tin và Dữ liệu',
        content:
          'Dữ liệu (Data) là các con số, văn bản, hình ảnh, âm thanh thu thập được và ghi trên vật mang tin. Thông tin (Information) là ý nghĩa rút ra từ dữ liệu qua quá trình xử lý.',
      },
      {
        heading: 'Các bước xử lý thông tin',
        content:
          'Bao gồm 4 hoạt động cơ bản: (1) Tiếp nhận dữ liệu đầu vào (Input) → (2) Xử lý dữ liệu (Processing) → (3) Lưu trữ dữ liệu (Storage) → (4) Đưa ra kết quả (Output).',
      },
      {
        heading: 'Đơn vị đo lượng dữ liệu',
        content:
          'Bit là đơn vị nhỏ nhất (0 hoặc 1). 1 Byte = 8 bits. Bội số hơn kém nhau 1024 (2^10) lần: 1 KB = 1024 B, 1 MB = 1024 KB, 1 GB = 1024 MB, 1 TB = 1024 GB, 1 PB = 1024 TB, 1 EB = 1024 PB, 1 ZB = 1024 EB, 1 YB = 1024 ZB.',
      },
      {
        heading: 'Ưu việt của thiết bị số',
        content:
          'Xử lý dữ liệu siêu nhanh, dung lượng lưu trữ cực lớn, truyền tải tức thời qua không gian mạng và khả năng tự động hóa công việc với chi phí thấp.',
      },
    ],
  },
  2: {
    lessonId: 2,
    sourceLabel: 'Hệ thống kiến thức cần nắm Tin học 10 (KNTT)',
    summary: [
      {
        heading: 'Thiết bị thông minh (Smart Device)',
        content:
          'Là thiết bị điện tử có khả năng hoạt động tự chủ ở một mức độ nhất định, có hệ điều hành, tích hợp cảm biến, kết nối mạng không dây và tự động xử lý dữ liệu.',
      },
      {
        heading: 'Internet của vạn vật (IoT)',
        content:
          'Mạng liên kết các thiết bị thông minh tự động thu thập và trao đổi dữ liệu qua Internet mà không cần sự can thiệp trực tiếp của con người.',
      },
      {
        heading: 'Đóng góp của Tin học',
        content:
          'Tự động hóa sản xuất, tối ưu quản lý kinh tế – xã hội, thúc đẩy phát triển kinh tế tri thức và xã hội số.',
      },
    ],
  },
  3: {
    lessonId: 3,
    sourceLabel: 'Hệ thống kiến thức cần nắm Tin học 10 (KNTT)',
    summary: [
      {
        heading: 'Các kiểu dữ liệu trong tin học',
        content:
          'Dữ liệu văn bản, dữ liệu số (số nguyên, số thực), dữ liệu logic, dữ liệu hình ảnh và dữ liệu âm thanh.',
      },
      {
        heading: 'Bảng mã ASCII',
        content:
          'ASCII chuẩn ban đầu dùng 7 bit (128 ký tự); ASCII mở rộng dùng 8 bit (1 byte) để mã hóa 256 ký tự (chữ cái tiếng Anh, chữ số, dấu câu và ký tự điều khiển).',
      },
      {
        heading: 'Bảng mã Unicode',
        content:
          'Chuẩn hợp nhất quốc tế sử dụng từ 1 đến 4 byte (như UTF-8) để mã hóa ký tự của tất cả các ngôn ngữ trên thế giới, bao gồm tiếng Việt có dấu (TCVN 6909:2001).',
      },
    ],
  },
  4: {
    lessonId: 4,
    sourceLabel: 'Hệ thống kiến thức cần nắm Tin học 10 (KNTT)',
    summary: [
      {
        heading: 'Hệ nhị phân (Binary System)',
        content:
          'Hệ đếm cơ số 2 chỉ sử dụng hai chữ số 0 và 1. Giá trị của chữ số ở vị trí k từ phải sang trái (bắt đầu từ 0) có trọng số là 2^k.',
      },
      {
        heading: 'Chuyển đổi cơ số',
        content:
          'Thập phân → Nhị phân: Chia liên tiếp số thập phân cho 2 lấy các số dư và viết theo thứ tự ngược lại từ dưới lên. Nhị phân → Thập phân: Nhân từng bit với 2^k tương ứng rồi cộng các kết quả lại.',
      },
      {
        heading: 'Phép tính số học nhị phân',
        content:
          'Cộng: 0+0=0, 0+1=1, 1+0=1, 1+1=10 (viết 0 nhớ 1). Nhân: 0*0=0, 0*1=0, 1*0=0, 1*1=1. Máy tính biểu diễn số nguyên âm bằng mã bù 2; 1 byte không dấu biểu diễn 0..255, có dấu biểu diễn -128..127.',
      },
    ],
  },
  5: {
    lessonId: 5,
    sourceLabel: 'Hệ thống kiến thức cần nắm Tin học 10 (KNTT)',
    summary: [
      {
        heading: 'Kiểu dữ liệu Logic (Boolean)',
        content:
          'Chỉ nhận một trong hai giá trị Đúng (True / 1) hoặc Sai (False / 0).',
      },
      {
        heading: 'Các phép toán logic',
        content:
          'NOT (Phủ định), AND (VÀ – chỉ True khi tất cả True), OR (HOẶC – True khi có ít nhất một True).',
      },
    ],
  },
  6: {
    lessonId: 6,
    sourceLabel: 'Hệ thống kiến thức cần nắm Tin học 10 (KNTT)',
    summary: [
      {
        heading: 'Số hóa âm thanh',
        content:
          'Chuyển tín hiệu âm thanh liên tục (tương tự) thành dãy số rời rạc qua hai bước: Lấy mẫu theo thời gian (Sampling) và Lượng hóa biên độ (Quantization).',
      },
      {
        heading: 'Đồ họa Bitmap vs Vectơ',
        content:
          'Bitmap (Raster) cấu tạo từ lưới các điểm ảnh Pixel (dễ vỡ ảnh khi phóng to). Vectơ biểu diễn bằng công thức toán học (giữ nguyên độ nét khi co giãn).',
      },
    ],
  },
  7: {
    lessonId: 7,
    sourceLabel: 'Hệ thống kiến thức cần nắm Tin học 10 (KNTT)',
    summary: [
      {
        heading: 'Thiết bị số cá nhân',
        content:
          'Sử dụng smartphone, máy tính bảng; quản lý tệp tin và đồng bộ dữ liệu với bộ nhớ đám mây (Google Drive, iCloud).',
      },
    ],
  },
  8: {
    lessonId: 8,
    sourceLabel: 'Hệ thống kiến thức cần nắm Tin học 10 (KNTT)',
    summary: [
      {
        heading: 'Phân biệt LAN và Internet',
        content:
          'Mạng LAN có quy mô hẹp (gia đình, cơ quan, trường học) thuộc sở hữu tư nhân; Internet là mạng diện rộng toàn cầu không thuộc sở hữu của riêng ai.',
      },
      {
        heading: 'Điện toán đám mây & IoT',
        content:
          'Cloud Computing cung cấp dịch vụ máy tính qua mạng (SaaS, PaaS, IaaS). IoT kết nối các thiết bị thông minh trao đổi dữ liệu tự động.',
      },
    ],
  },
  9: {
    lessonId: 9,
    sourceLabel: 'Hệ thống kiến thức cần nắm Tin học 10 (KNTT)',
    summary: [
      {
        heading: 'Mã độc & Phòng tránh',
        content:
          'Phần mềm độc hại (Malware) gồm Virus (gắn tệp chủ), Worm (sâu tự nhân bản lây qua mạng), Trojan (mã độc giả dạng), Spyware, Ransomware. Cần dùng mật khẩu mạnh, bật xác thực 2 lớp (2FA), cập nhật hệ điều hành và không nhấp liên kết lạ.',
      },
    ],
  },
  10: {
    lessonId: 10,
    sourceLabel: 'Hệ thống kiến thức cần nắm Tin học 10 (KNTT)',
    summary: [
      {
        heading: 'Khai thác tài nguyên trên Internet',
        content:
          'Sử dụng Google Translate dịch thuật đa ngữ và khai thác kho học liệu mở (OER) như igiaoduc.vn chính thống, kiểm chứng nguồn tin trước khi sử dụng.',
      },
    ],
  },
  11: {
    lessonId: 11,
    sourceLabel: 'Hệ thống kiến thức cần nắm Tin học 10 (KNTT)',
    summary: [
      {
        heading: 'Bản quyền phần mềm & Pháp luật số',
        content:
          'Tuân thủ Luật An ninh mạng 2018 và Bộ Quy tắc ứng xử trên mạng xã hội. Quyền tác giả gồm quyền nhân thân và quyền tài sản. Phân biệt phần mềm Thương mại, Miễn phí (Freeware) và Mã nguồn mở (Open Source).',
      },
    ],
  },
  12: {
    lessonId: 12,
    sourceLabel: 'Hệ thống kiến thức cần nắm Tin học 10 (KNTT)',
    summary: [
      {
        heading: 'Làm quen với đồ họa Vectơ (Inkscape)',
        content:
          'Phần mềm thiết kế đồ họa vectơ Inkscape tạo hình bằng công thức toán học (giữ nguyên độ nét khi phóng to/thu nhỏ). Tùy chỉnh màu tô (Fill), màu viền và kiểu nét (Stroke) cho đối tượng hình học cơ bản.',
      },
    ],
  },
  13: {
    lessonId: 13,
    sourceLabel: 'Hệ thống kiến thức cần nắm Tin học 10 (KNTT)',
    summary: [
      {
        heading: 'Bổ sung và ghép đối tượng đồ họa',
        content:
          'Sử dụng 6 phép ghép đối tượng trên menu Path (Union, Difference, Intersection, Exclusion, Division, Cut Path) để tạo hình phức tạp; tùy chỉnh tô màu chuyển sắc (Gradient) cho Fill và Stroke.',
      },
    ],
  },
  14: {
    lessonId: 14,
    sourceLabel: 'Hệ thống kiến thức cần nắm Tin học 10 (KNTT)',
    summary: [
      {
        heading: 'Đối tượng đường (Path) và văn bản',
        content:
          'Sử dụng Pen Tool (Bezier) vẽ đường cong/gấp khúc và Node Tool chỉnh sửa điểm neo, tay điều khiển; đưa chữ chạy theo đường cong bằng lệnh `Text -> Put on Path`.',
      },
    ],
  },
  15: {
    lessonId: 15,
    sourceLabel: 'Hệ thống kiến thức cần nắm Tin học 10 (KNTT)',
    summary: [
      {
        heading: 'Hoàn thiện và xuất hình ảnh đồ họa',
        content:
          'Kết hợp sắp xếp thứ tự lớp, căn gióng, nhóm đối tượng (Group), phối màu Fill/Stroke, Pen Tool, phép toán Path và chữ uốn cong `Text -> Put on Path` để hoàn thiện sản phẩm thiết kế và xuất tệp ảnh (PNG/SVG).',
      },
    ],
  },
  16: {
    lessonId: 16,
    sourceLabel: 'Hệ thống kiến thức cốt lõi Chủ đề 5 (KNTT)',
    summary: [
      {
        heading: 'Ngôn ngữ lập trình bậc cao',
        content:
          'Là ngôn ngữ có câu lệnh gần với ngôn ngữ tự nhiên (tiếng Anh), không phụ thuộc vào loại phần cứng cụ thể. Python là ngôn ngữ bậc cao phổ biến (do Guido van Rossum phát triển), mã nguồn mở, cú pháp đơn giản, ứng dụng rộng rãi trong AI và Khoa học dữ liệu.',
      },
      {
        heading: 'Hai chế độ làm việc trong IDLE',
        content:
          '1. Chế độ gõ lệnh trực tiếp (Interactive Shell `>>>`): Thực thi ngay từng dòng lệnh. 2. Chế độ soạn thảo (Script Mode `.py`): Soạn thảo chương trình nhiều dòng, lưu thành tệp và nhấn F5 để thực thi.',
      },
      {
        heading: 'Hàm xuất dữ liệu print() & chú thích',
        content:
          "Cú pháp `print(v1, v2, ..., sep=' ', end='\\n')`. Dùng để in thông báo và giá trị biểu thức ra màn hình. Dòng chú thích (comment) bắt đầu bằng dấu `#`.",
      },
    ],
  },
  17: {
    lessonId: 17,
    sourceLabel: 'Hệ thống kiến thức cốt lõi Chủ đề 5 (KNTT)',
    summary: [
      {
        heading: 'Biến (Variable) & Lệnh gán',
        content:
          'Biến là tên đại diện cho một vùng nhớ lưu trữ dữ liệu. Cú pháp gán đơn: `<biến> = <giá_trị>`. Cú pháp gán đồng thời: `x, y = 5, 10` (hoán đổi: `x, y = y, x`).',
      },
      {
        heading: 'Quy tắc đặt tên biến',
        content:
          'Chỉ gồm chữ cái, chữ số và dấu gạch dưới `_`; không bắt đầu bằng chữ số; phân biệt chữ hoa/thường; không trùng với các Từ khóa (Keywords như `if`, `else`, `for`, `while`, `def`, `return`...).',
      },
      {
        heading: 'Phép toán số học',
        content:
          '`+` (cộng), `-` (trừ), `*` (nhân), `/` (chia thực), `//` (chia lấy nguyên), `%` (chia lấy dư), `**` (lũy thừa).',
      },
    ],
  },
  18: {
    lessonId: 18,
    sourceLabel: 'Hệ thống kiến thức cốt lõi Chủ đề 5 (KNTT)',
    summary: [
      {
        heading: 'Lệnh nhập dữ liệu input()',
        content:
          'Tạm dừng chương trình nhận dữ liệu gõ từ bàn phím. Dữ liệu trả về LUÔN LÀ kiểu xâu ký tự (`str`).',
      },
      {
        heading: 'Các hàm ép kiểu',
        content:
          '`int(x)` (đổi sang số nguyên), `float(x)` (đổi sang số thực), `str(x)` (đổi sang xâu), `type(x)` (kiểm tra kiểu dữ liệu).',
      },
      {
        heading: 'Cú pháp nhập số',
        content:
          "Nhập số nguyên: `n = int(input('Nhập n: '))`. Nhập số thực: `a = float(input('Nhập a: '))`.",
      },
    ],
  },
  19: {
    lessonId: 19,
    sourceLabel: 'Hệ thống kiến thức cốt lõi Chủ đề 5 (KNTT)',
    summary: [
      {
        heading: 'Biểu thức logic & Phép so sánh',
        content:
          'Trả về `True` hoặc `False`. Phép so sánh: `<`, `>`, `==`, `!=`, `<=`, `>=`. Phép logic: `and`, `or`, `not`.',
      },
      {
        heading: 'Cú pháp lệnh if',
        content:
          'Dạng thiếu: `if <điều_kiện>:` | Dạng đủ: `if <điều_kiện>: ... else:` | Dạng nhiều nhánh: `if ... elif ... else:`.',
      },
      {
        heading: 'Thụt lề (Indentation)',
        content:
          'Khối lệnh thuộc `if`, `else`, `elif` bắt buộc phải thụt lề lùi vào thẳng hàng (thường là 4 khoảng trắng hoặc Tab đồng nhất).',
      },
    ],
  },
  20: {
    lessonId: 20,
    sourceLabel: 'Hệ thống kiến thức cốt lõi Chủ đề 5 (KNTT)',
    summary: [
      {
        heading: 'Cú pháp lặp for',
        content:
          '`for <biến_lặp> in range(n):` thực hiện lặp với số lần biết trước.',
      },
      {
        heading: 'Hàm range()',
        content:
          '`range(n)` (từ 0 đến n-1); `range(a, b)` (từ a đến b-1); `range(a, b, k)` (từ a đến b-1 với bước nhảy k).',
      },
      {
        heading: 'Thuật toán tích lũy',
        content:
          'Khởi tạo biến tích lũy `S = 0` (hoặc `P = 1`). Cộng/nhân dồn trong vòng lặp `S = S + i` (hoặc `P = P * i`).',
      },
    ],
  },
  21: {
    lessonId: 21,
    sourceLabel: 'Hệ thống kiến thức cốt lõi Chủ đề 5 (KNTT)',
    summary: [
      {
        heading: 'Cú pháp lặp while',
        content:
          '`while <điều_kiện>:` thực hiện khối lệnh lặp chừng nào điều kiện còn `True` (lặp với số lần chưa biết trước).',
      },
      {
        heading: 'Cơ chế hoạt động',
        content:
          'Kiểm tra điều kiện trước. Nếu `True` thì lặp, nếu `False` thì kết thúc.',
      },
      {
        heading: 'Lỗi lặp vô hạn & break',
        content:
          'Lặp vô hạn xảy ra khi điều kiện luôn `True` (quên cập nhật biến điều kiện). Lệnh `break` thoát khỏi vòng lặp ngay lập tức.',
      },
    ],
  },
  22: {
    lessonId: 22,
    sourceLabel: 'Hệ thống kiến thức cốt lõi Chủ đề 5 (KNTT)',
    summary: [
      {
        heading: 'Khai báo & Chỉ số List',
        content:
          'Khai báo `A = [v1, v2, ...]`, danh sách rỗng `A = []`. Chỉ số dương từ `0` đến `len(A)-1`. Chỉ số âm `-1` tham chiếu phần tử cuối cùng.',
      },
      {
        heading: 'Thao tác phần tử',
        content:
          'Gán `A[i] = giá_trị`; xóa phần tử `del A[i]`; ghép danh sách `A + B`; nhân bản `[0] * n`.',
      },
      {
        heading: 'Duyệt List',
        content:
          'Duyệt giá trị `for x in A:` hoặc duyệt chỉ số `for i in range(len(A)):`.',
      },
    ],
  },
  23: {
    lessonId: 23,
    sourceLabel: 'Hệ thống kiến thức cốt lõi Chủ đề 5 (KNTT)',
    summary: [
      {
        heading: 'Phương thức thêm/xóa',
        content:
          '`A.append(x)` (thêm vào cuối); `A.insert(k, x)` (chèn vào chỉ số k); `A.remove(x)` (xóa phần tử đầu tiên bằng x); `A.clear()` (xóa về `[]`).',
      },
      {
        heading: 'Toán tử in & Hàm tích hợp',
        content:
          '`x in A` (kiểm tra tồn tại, trả về `bool`); `len(A)`, `max(A)`, `min(A)`, `sum(A)` (độ dài, max, min, tổng).',
      },
    ],
  },
  24: {
    lessonId: 24,
    sourceLabel: 'Hệ thống kiến thức cốt lõi Chủ đề 5 (KNTT)',
    summary: [
      {
        heading: 'Đặc điểm & Tính bất biến (Immutable)',
        content:
          "Khai báo `s = '...'`. Xâu là dãy ký tự Unicode có tính bất biến — không thể gán thay đổi trực tiếp `s[0] = 'A'` (gây lỗi `TypeError`).",
      },
      {
        heading: 'Phép toán & Slicing',
        content:
          'Nối xâu `+`, nhân xâu `*`, kiểm tra xâu con `s1 in s2`. Trích xâu con `s[a:b]` (từ a đến b-1). `s[::-1]` đảo ngược xâu.',
      },
    ],
  },
  25: {
    lessonId: 25,
    sourceLabel: 'Hệ thống kiến thức cốt lõi Chủ đề 5 (KNTT)',
    summary: [
      {
        heading: 'Phương thức xử lý xâu',
        content:
          '`s.find(sub)` (tìm chỉ số đầu tiên của `sub`, trả về `-1` nếu không có); `s.split()` (tách xâu thành list từ); `sep.join(list_str)` (nối list xâu thành một xâu); `s.replace(old, new)` (thay thế); `s.lower()` / `s.upper()` (chuyển chữ thường/hoa, trả về xâu mới).',
      },
    ],
  },
  26: {
    lessonId: 26,
    sourceLabel: 'Hệ thống kiến thức cốt lõi Chủ đề 5 (KNTT)',
    summary: [
      {
        heading: 'Cú pháp định nghĩa hàm',
        content:
          '`def <tên_hàm>(<tham_số>):` khối lệnh; `return <giá_trị>` trả kết quả về vị trí gọi. Hàm không có `return` trả về `None`.',
      },
      {
        heading: 'Lợi ích của hàm',
        content:
          'Tránh lặp lại mã nguồn (tái sử dụng), giúp chương trình rõ ràng, dễ bảo trì, phân rã bài toán lớn thành bài toán nhỏ và hỗ trợ làm việc nhóm.',
      },
    ],
  },
  27: {
    lessonId: 27,
    sourceLabel: 'Hệ thống kiến thức cốt lõi Chủ đề 5 (KNTT)',
    summary: [
      {
        heading: 'Tham số & Đối số',
        content:
          'Tham số (Parameter) khai báo ở định nghĩa `def`. Đối số (Argument) là giá trị thực tế truyền vào khi gọi hàm (khớp theo thứ tự trái → phải hoặc theo tên).',
      },
      {
        heading: 'Tham số mặc định & List làm đối số',
        content:
          'Khai báo giá trị mặc định: `def func(a, b=2): return a ** b`. Khi truyền List (mutable) vào hàm và sửa phần tử bên trong, List gốc ngoài hàm cũng thay đổi.',
      },
    ],
  },
  28: {
    lessonId: 28,
    sourceLabel: 'Hệ thống kiến thức cốt lõi Chủ đề 5 (KNTT)',
    summary: [
      {
        heading: 'Biến cục bộ & Biến toàn cục',
        content:
          'Biến khai báo trong hàm là biến cục bộ (Local) — chỉ có hiệu lực trong hàm và bị hủy khi hàm kết thúc. Biến khai báo ngoài hàm là biến toàn cục (Global) — có hiệu lực toàn chương trình.',
      },
      {
        heading: 'Từ khóa global',
        content:
          'Trong hàm có thể đọc trực tiếp biến toàn cục, nhưng muốn gán thay đổi giá trị biến toàn cục phải khai báo `global <tên_biến>` ở đầu hàm.',
      },
    ],
  },
  29: {
    lessonId: 29,
    sourceLabel: 'Hệ thống kiến thức cốt lõi Chủ đề 5 (KNTT)',
    summary: [
      {
        heading: '3 loại lỗi chính trong chương trình',
        content:
          '1. `SyntaxError` (Lỗi cú pháp, gồm cả `IndentationError`). 2. `RuntimeError` / `Exception` (Lỗi ngoại lệ lúc chạy: `ZeroDivisionError`, `IndexError`, `ValueError`, `NameError`, `TypeError`). 3. `LogicError` (Lỗi logic — chạy không sập nhưng kết quả sai).',
      },
    ],
  },
  30: {
    lessonId: 30,
    sourceLabel: 'Hệ thống kiến thức cốt lõi Chủ đề 5 (KNTT)',
    summary: [
      {
        heading: 'Kiểm thử (Testing) & Gỡ lỗi (Debugging)',
        content:
          'Kiểm thử nhằm phát hiện lỗi qua bộ test cases (dữ liệu tiêu biểu, dữ liệu biên, dữ liệu bất thường). Gỡ lỗi nhằm tìm vị trí nguyên nhân và sửa lỗi bằng cách chèn lệnh `print()` hoặc dùng công cụ Debugger (Breakpoint, Step Into/Over, bảng Variables).',
      },
    ],
  },
  31: {
    lessonId: 31,
    sourceLabel: 'Hệ thống kiến thức cốt lõi Chủ đề 5 (KNTT)',
    summary: [
      {
        heading: 'Quy trình 4 bước viết chương trình',
        content:
          '1. Khảo sát / Xác định Input–Output → 2. Thiết kế thuật toán → 3. Viết mã Python (phân rã bài toán lớn thành các hàm nhỏ) → 4. Kiểm thử & Gỡ lỗi.',
      },
      {
        heading: 'Bài toán thực hành tiêu biểu',
        content:
          'Phân tích thừa số nguyên tố, giải phương trình bậc hai (phân rã `NhapDL`, `GiaiPT1`, `GiaiPT2`), thuật toán Euclid tìm ƯCLN (`a, b = b, a % b`), đếm năm nhuận.',
      },
    ],
  },
  32: {
    lessonId: 32,
    sourceLabel: 'Hệ thống kiến thức cốt lõi Chủ đề 5 (KNTT)',
    summary: [
      {
        heading: 'Tổng hợp Chủ đề 5',
        content:
          'Hệ thống hóa kiểu dữ liệu (`int`, `float`, `str`, `bool`, `list`, `tuple`), cấu trúc điều khiển (`if-elif-else`, `for`, `while`), chương trình con (`def`, `return`), xử lý xâu họ tên, kiểm tra ngày tháng hợp lệ, Debugging và tối ưu hóa thuật toán (duyệt ước số nguyên tố đến `int(math.isqrt(n))`).',
      },
    ],
  },
  33: {
    lessonId: 33,
    sourceLabel: 'Hệ thống kiến thức cần nắm Tin học 10 (KNTT)',
    summary: [
      {
        heading: 'Nghề thiết kế đồ họa máy tính',
        content:
          'Thiết kế đồ họa biến các thông điệp truyền thông thành hình ảnh trực quan, sinh động, dễ tiếp thu và giàu cảm xúc; giúp doanh nghiệp xây dựng nhận diện thương hiệu độc đáo, thu hút khách hàng và nâng cao hiệu quả quảng cáo sản phẩm trên các nền tảng số.',
      },
    ],
  },
  34: {
    lessonId: 34,
    sourceLabel: 'Hệ thống kiến thức cần nắm Tin học 10 (KNTT)',
    summary: [
      {
        heading: 'Các vị trí trong nghề phát triển phần mềm',
        content:
          '1. Lập trình viên (Developer): Viết mã lệnh tạo nên các chức năng của phần mềm. 2. Kiểm thử viên (Tester/QA): Kiểm tra, chạy thử phần mềm để phát hiện lỗi (bug) và đảm bảo chất lượng. 3. Quản trị dự án (Project Manager): Lập kế hoạch, quản lý ngân sách, điều phối nhân sự và tiến độ dự án.',
      },
    ],
  },
};
