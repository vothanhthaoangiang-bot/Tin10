import { Undo2 } from 'lucide-react';
import { ActiveUser, AuthMode, PageId } from '../types';

const SCHOOL_LOGO_SRC = '/assets/aistudio/logo_8700ea0a.png';

interface HeaderNavProps {
  activePage: PageId;
  authMode: AuthMode;
  currentUser: ActiveUser | null;
  onNavigate: (page: PageId) => void;
  onOpenAuth: (mode: AuthMode) => void;
  onLogout: () => void;
}

const PRIMARY_LINKS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'lessons', label: 'Nội dung học tập' },
  { id: 'practice', label: 'Ôn luyện' },
  { id: 'exam', label: 'Phòng kiểm tra' },
];

const ADMIN_LINKS: Array<{ id: PageId; label: string }> = [
  { id: 'stats', label: 'Dashboard học tập' },
  { id: 'questionAdmin', label: 'Quản lý câu hỏi' },
];

export function HeaderNav({
  activePage,
  authMode,
  currentUser,
  onNavigate,
  onOpenAuth,
  onLogout,
}: HeaderNavProps) {
  const isAdmin = currentUser?.role === 'admin';

  const baseBtn =
    'border rounded-lg px-3.5 py-2 text-[16px] leading-snug cursor-pointer transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold';

  const getNavBtnClass = (isActive: boolean) =>
    isActive
      ? `${baseBtn} bg-gold text-[#14243a] border-gold font-semibold`
      : `${baseBtn} border-[#426080] bg-transparent text-white hover:bg-gold hover:text-[#14243a] hover:border-gold`;

  return (
    <>
      <header className="relative overflow-hidden bg-gradient-to-br from-[#071b36] via-[#0d2e63] to-[#0b2a50] text-white py-5 sm:py-7 px-[max(4vw,18px)] border-b-4 border-gold">
        {/* Subtle navy radial lighting & watermarked official school logo */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(85,214,232,0.12)_0%,rgba(13,46,99,0)_68%)] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[370px] sm:h-[370px] rounded-full overflow-hidden opacity-[0.08] pointer-events-none select-none"
        >
          <img
            src={SCHOOL_LOGO_SRC}
            alt=""
            className="w-full h-full object-cover scale-[1.03]"
          />
        </div>

        <div className="relative z-10 max-w-[1120px] mx-auto flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-6">
          <div className="w-[76px] h-[76px] sm:w-[96px] sm:h-[96px] shrink-0 rounded-full overflow-hidden bg-white ring-[2.5px] ring-gold shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
            <img
              src={SCHOOL_LOGO_SRC}
              alt="Logo Trường THPT Nguyễn Bỉnh Khiêm - Sở Giáo dục và Đào tạo An Giang"
              className="w-full h-full object-cover object-center scale-[1.03]"
            />
          </div>

          <div className="text-center">
            <div className="tracking-[0.45px] font-bold text-[#d9efff] text-[14.5px] sm:text-[18px] leading-snug">
              <div className="my-0.5">SỞ GIÁO DỤC VÀ ĐÀO TẠO AN GIANG</div>
              <div className="my-0.5 text-gold">
                TRƯỜNG THPT NGUYỄN BỈNH KHIÊM
              </div>
            </div>
            <h1 className="text-[22px] sm:text-[33px] font-bold mt-2 mb-0.5 text-white uppercase tracking-[0.5px] text-balance leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]">
              Không gian học tập Tin học 10
            </h1>
          </div>

          <div className="hidden sm:block w-[96px] shrink-0" aria-hidden="true" />
        </div>
      </header>

      <nav
        aria-label="Điều hướng chính"
        className="bg-navbg sticky top-0 z-20 px-[max(4vw,18px)] py-2.5 flex flex-wrap items-center gap-2 shadow-sm border-b border-white/10"
      >
        {PRIMARY_LINKS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-current={activePage === item.id ? 'page' : undefined}
            className={getNavBtnClass(activePage === item.id)}
          >
            {item.label}
          </button>
        ))}

        {isAdmin &&
          ADMIN_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={activePage === item.id ? 'page' : undefined}
              className={getNavBtnClass(activePage === item.id)}
            >
              {item.label}
            </button>
          ))}

        <span className="hidden lg:block flex-1" aria-hidden="true" />

        {currentUser ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[#d9efff] text-[15px] px-1.5 whitespace-nowrap">
              {currentUser.role === 'admin'
                ? 'Quản trị viên'
                : `${currentUser.student?.name} · Lớp ${currentUser.student?.cl}`}
            </span>
            <button
              type="button"
              onClick={onLogout}
              className={getNavBtnClass(false)}
            >
              Đăng xuất
            </button>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className={getNavBtnClass(activePage === 'auth' && authMode === 'login')}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className={getNavBtnClass(activePage === 'auth' && authMode === 'register')}
            >
              Đăng ký học sinh
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`${baseBtn} inline-flex items-center gap-1.5 border-cyan-brand text-cyan-brand bg-transparent hover:bg-cyan-brand hover:text-navy`}
        >
          <Undo2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Về trang chủ</span>
        </button>
      </nav>
    </>
  );
}
