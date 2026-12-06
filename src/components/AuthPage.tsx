import { FormEvent, useEffect, useState } from 'react';
import { AuthMode } from '../types';

interface AuthPageProps {
  mode: AuthMode;
  initialMessage: { text: string; isError: boolean } | null;
  onSwitchMode: (mode: AuthMode) => void;
  onLogin: (username: string, password: string) => { ok: boolean; message?: string };
  onRegister: (payload: {
    name: string;
    cl: string;
    username: string;
    password: string;
  }) => { ok: boolean; message: string };
}

export function AuthPage({
  mode,
  initialMessage,
  onSwitchMode,
  onLogin,
  onRegister,
}: AuthPageProps) {
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');

  const [regName, setRegName] = useState('');
  const [regClass, setRegClass] = useState('');
  const [regUser, setRegUser] = useState('');
  const [regPass, setRegPass] = useState('');

  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(
    initialMessage
  );

  useEffect(() => {
    setMessage(initialMessage);
  }, [initialMessage]);

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = onLogin(loginUser, loginPass);
    if (!res.ok && res.message) {
      setMessage({ text: res.message, isError: true });
    }
  };

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = onRegister({
      name: regName,
      cl: regClass,
      username: regUser,
      password: regPass,
    });
    if (res.ok) {
      setLoginUser(regUser.trim());
      setLoginPass(regPass);
      setRegName('');
      setRegClass('');
      setRegUser('');
      setRegPass('');
      onSwitchMode('login');
      setMessage({ text: res.message, isError: false });
    } else {
      setMessage({ text: res.message, isError: true });
    }
  };

  const isRegister = mode === 'register';

  return (
    <section aria-label={isRegister ? 'Đăng ký học sinh' : 'Đăng nhập hệ thống'}>
      <div className="bg-white border border-line rounded-[14px] p-6 sm:p-7 max-w-[650px] mx-auto my-6">
        <h2 className="text-navy2 text-[26px] font-bold mb-2">
          {isRegister ? 'Đăng ký tài khoản học sinh' : 'Đăng nhập hệ thống'}
        </h2>

        <p className="text-muted text-[16px] mb-3 leading-relaxed">
          Quản trị viên: tên đăng nhập <strong className="text-ink">admin</strong>,
          mật khẩu <strong className="text-ink">123</strong>. Học sinh đăng ký tài
          khoản riêng để lưu kết quả học tập.
        </p>

        <div className="bg-notice-bg border border-[#edd084] rounded-lg px-4 py-3 text-[15px] mb-5">
          Lưu ý: đây là bản chạy độc lập trên trình duyệt; tài khoản học sinh chỉ
          lưu trên thiết bị hiện tại, chưa có máy chủ xác thực tập trung.
        </div>

        {!isRegister ? (
          <form onSubmit={handleLoginSubmit} className="space-y-3.5">
            <div>
              <label
                htmlFor="loginUser"
                className="block font-bold text-[16px] mb-1 text-ink"
              >
                Tên đăng nhập
              </label>
              <input
                id="loginUser"
                type="text"
                autoComplete="username"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                placeholder="Nhập tên đăng nhập"
                className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
              />
            </div>

            <div>
              <label
                htmlFor="loginPass"
                className="block font-bold text-[16px] mb-1 text-ink"
              >
                Mật khẩu
              </label>
              <input
                id="loginPass"
                type="password"
                autoComplete="current-password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="Nhập mật khẩu"
                className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
              />
            </div>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <button
                type="submit"
                className="bg-blue-brand hover:bg-blue-hover text-white rounded-lg px-5 py-2.5 text-[16px] cursor-pointer transition-colors duration-150"
              >
                Đăng nhập
              </button>
              <button
                type="button"
                onClick={() => {
                  setMessage(null);
                  onSwitchMode('register');
                }}
                className="bg-[#e8f2fb] hover:bg-[#d8e9f8] text-navy2 border border-[#c9dced] rounded-lg px-4 py-2.5 text-[16px] cursor-pointer transition-colors duration-150"
              >
                Đăng ký học sinh
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
            <div>
              <label
                htmlFor="regName"
                className="block font-bold text-[16px] mb-1 text-ink"
              >
                Họ và tên
              </label>
              <input
                id="regName"
                type="text"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="Ví dụ: Nguyễn Văn A"
                className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
              />
            </div>

            <div>
              <label
                htmlFor="regClass"
                className="block font-bold text-[16px] mb-1 text-ink"
              >
                Lớp
              </label>
              <input
                id="regClass"
                type="text"
                value={regClass}
                onChange={(e) => setRegClass(e.target.value)}
                placeholder="Ví dụ: 10A1"
                className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
              />
            </div>

            <div>
              <label
                htmlFor="regUser"
                className="block font-bold text-[16px] mb-1 text-ink"
              >
                Tên đăng nhập
              </label>
              <input
                id="regUser"
                type="text"
                autoComplete="username"
                value={regUser}
                onChange={(e) => setRegUser(e.target.value)}
                placeholder="Tạo tên đăng nhập"
                className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
              />
            </div>

            <div>
              <label
                htmlFor="regPass"
                className="block font-bold text-[16px] mb-1 text-ink"
              >
                Mật khẩu
              </label>
              <input
                id="regPass"
                type="password"
                autoComplete="new-password"
                value={regPass}
                onChange={(e) => setRegPass(e.target.value)}
                placeholder="Tạo mật khẩu (ít nhất 4 ký tự)"
                className="w-full p-2.5 border border-[#b9c9d9] rounded-lg bg-white text-ink text-[16px] focus:outline-none focus:border-blue-brand"
              />
            </div>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <button
                type="submit"
                className="bg-gold hover:bg-gold-hover text-ink font-semibold rounded-lg px-5 py-2.5 text-[16px] cursor-pointer transition-colors duration-150"
              >
                Tạo tài khoản
              </button>
              <button
                type="button"
                onClick={() => {
                  setMessage(null);
                  onSwitchMode('login');
                }}
                className="bg-[#e8f2fb] hover:bg-[#d8e9f8] text-navy2 border border-[#c9dced] rounded-lg px-4 py-2.5 text-[16px] cursor-pointer transition-colors duration-150"
              >
                Quay lại đăng nhập
              </button>
            </div>
          </form>
        )}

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
      </div>
    </section>
  );
}
