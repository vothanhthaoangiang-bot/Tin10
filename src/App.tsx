import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import { AuthPage } from './components/AuthPage';
import { ExamPage } from './components/ExamPage';
import { HeaderNav } from './components/HeaderNav';
import { HomePage } from './components/HomePage';
import { LessonsPage } from './components/LessonsPage';
import { PracticePage } from './components/PracticePage';
import { QuestionAdminPage } from './components/QuestionAdminPage';
import { StatsPage } from './components/StatsPage';
import {
  CODE_PREDICT_BANK,
  DEFAULT_QUESTION_BANK,
  ESSAY_BANK,
  TRUE_FALSE_BANK,
} from './data/curriculum';
import {
  ActiveUser,
  AttemptRecord,
  AuthMode,
  ExamFormat,
  LessonPerf,
  PageId,
  PracticeFormat,
  Question,
  QuizMode,
  StudentProfile,
  ToastNotice,
} from './types';
import {
  STORAGE_KEYS,
  incrementGuestVisits,
  readAttempts,
  readCustomQuestions,
  readStudentUsers,
  readStudents,
  setStore,
} from './utils/storage';

const ADMIN_USERNAME = 'admin';
const ADMIN_PASSCODE = '123';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [authMessage, setAuthMessage] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);

  const [currentUser, setCurrentUser] = useState<ActiveUser | null>(null);
  const [guestVisits, setGuestVisits] = useState<number>(0);
  const [students, setStudents] = useState<StudentProfile[]>(() => readStudents());
  const [attempts, setAttempts] = useState<AttemptRecord[]>(() => readAttempts());
  const [customQuestions, setCustomQuestions] = useState<Question[]>(() =>
    readCustomQuestions()
  );

  const [selectedLessonId, setSelectedLessonId] = useState<number | null>(null);
  const [practiceLessonId, setPracticeLessonId] = useState<number | null>(null);
  const [practiceFormat, setPracticeFormat] = useState<PracticeFormat>('mcq');
  const [practiceAutoStart, setPracticeAutoStart] = useState<number>(0);
  const [pendingPageAfterLogin, setPendingPageAfterLogin] = useState<PageId | null>(
    null
  );

  const [toast, setToast] = useState<ToastNotice | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const visitCountedRef = useRef(false);

  useEffect(() => {
    if (!visitCountedRef.current) {
      visitCountedRef.current = true;
      setGuestVisits(incrementGuestVisits());
    }
  }, []);

  const showToast = useCallback(
    (message: string, type: 'info' | 'success' | 'error' = 'info') => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), message, type });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 4200);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const allQuestions = useMemo(
    () => [...DEFAULT_QUESTION_BANK, ...customQuestions],
    [customQuestions]
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAuth = useCallback(
    (mode: AuthMode, msg: { text: string; isError: boolean } | null = null) => {
      setAuthMode(mode);
      setAuthMessage(msg);
      setActivePage('auth');
      scrollToTop();
    },
    []
  );

  const navigate = useCallback(
    (page: PageId) => {
      if (
        (page === 'stats' || page === 'questionAdmin') &&
        currentUser?.role !== 'admin'
      ) {
        showToast('Chỉ quản trị viên mới được truy cập chức năng này.', 'error');
        return;
      }

      if (
        (page === 'practice' || page === 'exam') &&
        currentUser?.role !== 'student'
      ) {
        if (currentUser?.role === 'admin') {
          showToast(
            'Tài khoản quản trị dùng để xem thống kê và quản lý câu hỏi. Hãy đăng nhập tài khoản học sinh để làm bài.',
            'info'
          );
          return;
        }
        setPendingPageAfterLogin(page);
        openAuth('login', {
          text: 'Học sinh cần đăng nhập hoặc đăng ký trước khi ôn luyện.',
          isError: false,
        });
        return;
      }

      setActivePage(page);
      scrollToTop();
    },
    [currentUser, openAuth, showToast]
  );

  const handleGoPractice = useCallback(
    (lessonId: number, format: PracticeFormat = 'mcq') => {
      setPracticeLessonId(lessonId);
      setPracticeFormat(format);
      if (currentUser?.role !== 'student') {
        if (currentUser?.role === 'admin') {
          showToast(
            'Hãy đăng xuất và đăng nhập tài khoản học sinh để luyện tập bài học này.',
            'info'
          );
          return;
        }
        setPendingPageAfterLogin('practice');
        openAuth('login', {
          text: `Học sinh cần đăng nhập hoặc đăng ký để ôn luyện Bài ${lessonId}.`,
          isError: false,
        });
        return;
      }
      setPracticeAutoStart((n) => n + 1);
      setActivePage('practice');
      scrollToTop();
    },
    [currentUser, openAuth, showToast]
  );

  const handleRegister = useCallback(
    ({
      name,
      cl,
      username,
      password,
    }: {
      name: string;
      cl: string;
      username: string;
      password: string;
    }) => {
      const cleanName = name.trim();
      const cleanClass = cl.trim();
      const cleanUser = username.trim();

      if (!cleanName || !cleanClass || !cleanUser || !password) {
        return {
          ok: false,
          message:
            'Vui lòng nhập đầy đủ họ tên, lớp, tên đăng nhập và mật khẩu.',
        };
      }
      if (password.length < 4) {
        return {
          ok: false,
          message: 'Mật khẩu cần có ít nhất 4 ký tự.',
        };
      }
      if (cleanUser.toLowerCase() === ADMIN_USERNAME) {
        return {
          ok: false,
          message: 'Tên đăng nhập này không được phép sử dụng.',
        };
      }

      const existingUsers = readStudentUsers();
      if (
        existingUsers.some(
          (u) => u.username.toLowerCase() === cleanUser.toLowerCase()
        )
      ) {
        return {
          ok: false,
          message: 'Tên đăng nhập đã tồn tại. Hãy chọn tên khác.',
        };
      }

      const nextUsers = [
        ...existingUsers,
        { name: cleanName, cl: cleanClass, username: cleanUser, password },
      ];
      setStore(STORAGE_KEYS.studentUsers, nextUsers);

      const existingProfiles = readStudents();
      const hasProfile = existingProfiles.some(
        (p) =>
          p.name.toLowerCase() === cleanName.toLowerCase() &&
          p.cl.toLowerCase() === cleanClass.toLowerCase()
      );
      if (!hasProfile) {
        const nextProfiles = [
          ...existingProfiles,
          { name: cleanName, cl: cleanClass, created: new Date().toISOString() },
        ];
        setStore(STORAGE_KEYS.students, nextProfiles);
        setStudents(nextProfiles);
      }

      return {
        ok: true,
        message: 'Đăng ký thành công. Em có thể đăng nhập ngay.',
      };
    },
    []
  );

  const handleLogin = useCallback(
    (username: string, password: string) => {
      const cleanUser = username.trim();
      if (
        cleanUser.toLowerCase() === ADMIN_USERNAME &&
        password === ADMIN_PASSCODE
      ) {
        setCurrentUser({ role: 'admin', username: ADMIN_USERNAME });
        setPendingPageAfterLogin(null);
        setAuthMessage(null);
        setActivePage('stats');
        scrollToTop();
        showToast('Đăng nhập thành công: Quản trị viên', 'success');
        return { ok: true };
      }

      const matched = readStudentUsers().find(
        (u) =>
          u.username.toLowerCase() === cleanUser.toLowerCase() &&
          u.password === password
      );

      if (!matched) {
        return {
          ok: false,
          message: 'Tên đăng nhập hoặc mật khẩu không đúng.',
        };
      }

      const studentInfo = { name: matched.name, cl: matched.cl };
      setStore(STORAGE_KEYS.activeStudent, studentInfo);
      setCurrentUser({
        role: 'student',
        username: matched.username,
        student: studentInfo,
      });
      setAuthMessage(null);

      const targetPage = pendingPageAfterLogin || 'home';
      setPendingPageAfterLogin(null);
      if (targetPage === 'practice' && practiceLessonId) {
        setPracticeAutoStart((n) => n + 1);
      }
      setActivePage(targetPage);
      scrollToTop();
      showToast(
        `Đăng nhập thành công: ${matched.name} · Lớp ${matched.cl}`,
        'success'
      );
      return { ok: true };
    },
    [pendingPageAfterLogin, practiceLessonId, showToast]
  );

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
    setPendingPageAfterLogin(null);
    setActivePage('home');
    scrollToTop();
    showToast('Đã đăng xuất khỏi hệ thống.', 'info');
  }, [showToast]);

  const handleSaveAttempt = useCallback(
    (payload: {
      mode: QuizMode;
      format?: PracticeFormat | ExamFormat;
      correct: number;
      total: number;
      score: number;
      topics: number[];
      lessonPerformance: Record<number, LessonPerf>;
    }) => {
      if (!currentUser?.student) return;
      const record: AttemptRecord = {
        name: currentUser.student.name,
        cl: currentUser.student.cl,
        mode: payload.mode,
        format: payload.format,
        correct: payload.correct,
        total: payload.total,
        score: payload.score,
        date: new Date().toISOString(),
        topics: payload.topics,
        lessonPerformance: payload.lessonPerformance,
      };
      setAttempts((prev) => {
        const next = [...prev, record];
        setStore(STORAGE_KEYS.attempts, next);
        return next;
      });
    },
    [currentUser]
  );

  const handleAddQuestion = useCallback(
    (question: Omit<Question, 'id' | 'created' | 'createdBy'>) => {
      if (currentUser?.role !== 'admin') {
        showToast('Bạn không có quyền thực hiện thao tác này.', 'error');
        return;
      }
      const created: Question = {
        ...question,
        id: `Q${Date.now()}`,
        created: new Date().toISOString(),
        createdBy: 'admin',
      };
      setCustomQuestions((prev) => {
        const next = [...prev, created];
        setStore(STORAGE_KEYS.customQuestions, next);
        return next;
      });
    },
    [currentUser, showToast]
  );

  const handleDeleteQuestion = useCallback(
    (id: string) => {
      if (currentUser?.role !== 'admin') return;
      setCustomQuestions((prev) => {
        const next = prev.filter((q) => q.id !== id);
        setStore(STORAGE_KEYS.customQuestions, next);
        return next;
      });
      showToast('Đã xóa câu hỏi khỏi ngân hàng.', 'info');
    },
    [currentUser, showToast]
  );

  const currentStudent =
    currentUser?.role === 'student' ? currentUser.student ?? null : null;

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <HeaderNav
        activePage={activePage}
        authMode={authMode}
        currentUser={currentUser}
        onNavigate={navigate}
        onOpenAuth={(mode) => {
          setPendingPageAfterLogin(null);
          openAuth(mode, null);
        }}
        onLogout={handleLogout}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 max-w-md w-[calc(100vw-2.5rem)]"
        >
          <div
            className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 shadow-lg text-[15px] leading-snug ${
              toast.type === 'success'
                ? 'bg-good-bg border-[#7cc9a7] text-good-ink'
                : toast.type === 'error'
                ? 'bg-bad-bg border-[#e3a0a0] text-bad-ink'
                : 'bg-white border-line text-navy2'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            ) : toast.type === 'error' ? (
              <XCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <Info className="w-5 h-5 shrink-0 mt-0.5 text-blue-brand" aria-hidden="true" />
            )}
            <span className="flex-1">{toast.message}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Đóng thông báo"
              className="opacity-70 hover:opacity-100 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-[18px] pt-[22px] pb-10">
        {activePage === 'home' && (
          <HomePage
            guestVisits={guestVisits}
            studentCount={students.length}
            onNavigate={navigate}
          />
        )}

        {activePage === 'lessons' && (
          <LessonsPage
            allQuestions={allQuestions}
            selectedLessonId={selectedLessonId}
            onSelectLesson={setSelectedLessonId}
            onGoPractice={handleGoPractice}
          />
        )}

        {activePage === 'practice' && (
          <PracticePage
            currentStudent={currentStudent}
            allQuestions={allQuestions}
            initialLessonId={practiceLessonId}
            initialFormat={practiceFormat}
            autoStartTrigger={practiceAutoStart}
            onOpenAuth={(mode) => openAuth(mode)}
            onSaveAttempt={handleSaveAttempt}
          />
        )}

        {activePage === 'exam' && (
          <ExamPage
            currentStudent={currentStudent}
            allQuestions={allQuestions}
            onOpenAuth={(mode) => openAuth(mode)}
            onNotify={showToast}
            onSaveAttempt={handleSaveAttempt}
          />
        )}

        {activePage === 'auth' && (
          <AuthPage
            mode={authMode}
            initialMessage={authMessage}
            onSwitchMode={(mode) => {
              setAuthMode(mode);
              setAuthMessage(null);
            }}
            onLogin={handleLogin}
            onRegister={handleRegister}
          />
        )}

        {activePage === 'stats' && currentUser?.role === 'admin' && (
          <StatsPage
            guestVisits={guestVisits}
            students={students}
            attempts={attempts}
            totalQuestions={
              allQuestions.length +
              TRUE_FALSE_BANK.length +
              ESSAY_BANK.length +
              CODE_PREDICT_BANK.length
            }
            questionBreakdown={`${allQuestions.length} TN · ${TRUE_FALSE_BANK.length} Đ/S · ${ESSAY_BANK.length} Tự luận · ${CODE_PREDICT_BANK.length} Code`}
          />
        )}

        {activePage === 'questionAdmin' && currentUser?.role === 'admin' && (
          <QuestionAdminPage
            customQuestions={customQuestions}
            onAddQuestion={handleAddQuestion}
            onDeleteQuestion={handleDeleteQuestion}
          />
        )}
      </main>

      <footer className="bg-navy text-[#d9e8f6] text-center py-5 px-4 text-[16px] leading-relaxed border-t border-white/10">
        <div>
          SỞ GIÁO DỤC VÀ ĐÀO TẠO AN GIANG · TRƯỜNG THPT NGUYỄN BỈNH KHIÊM
        </div>
        <div>
          GVTH: Võ Thị Thanh Thảo ·{' '}
          <a
            href="mailto:vothanhthaoangiang@gmail.com"
            className="text-[#8feaff] hover:underline"
          >
            vothanhthaoangiang@gmail.com
          </a>
        </div>
      </footer>
      <Analytics />
    </div>
  );
}
