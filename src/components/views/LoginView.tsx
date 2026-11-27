import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, Mail, Sparkles, User } from 'lucide-react';
import { AuroraBackground } from '../layout/AuroraBackground';

interface LoginViewProps {
  onLoginSuccess: () => void;
  showToast?: (msg: string) => void;
}

const inputClass = 'w-full rounded-xl border border-transparent bg-[#F1F5F9]/80 py-2.5 pl-10 text-xs font-medium text-[#0F172A] outline-none transition-all placeholder:text-slate-400 hover:bg-[#F1F5F9] focus:border-[#2563EB]/40 focus:bg-white focus:ring-2 focus:ring-[#2563EB]/30';
const inputIconClass = 'pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400';
const linkClass = 'font-medium text-[#2563EB] hover:underline focus-visible:underline focus-visible:outline-none';
const labelClass = 'text-xs font-semibold text-[#0F172A]';

interface PasswordFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  visible: boolean;
  onToggle: () => void;
  placeholder: string;
  autoComplete: 'current-password' | 'new-password';
  onForgotPassword?: () => void;
}

function PasswordField({ id, label, value, onChange, visible, onToggle, placeholder, autoComplete, onForgotPassword }: PasswordFieldProps) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label htmlFor={id} className={labelClass}>{label}</label>
        {onForgotPassword && (
          <button type="button" onClick={onForgotPassword} className={`${linkClass} text-[11px]`}>
            Quên mật khẩu?
          </button>
        )}
      </div>
      <div className="relative">
        <Lock className={inputIconClass} aria-hidden="true" />
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          required
          autoComplete={autoComplete}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={`${inputClass} pr-10 tabular-nums`}
        />
        <button
          type="button"
          onClick={onToggle}
          aria-label={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
          aria-controls={id}
          className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-xl text-slate-400 hover:text-slate-600 focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess, showToast }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('huyen.tran@dexai.vn');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [fullName, setFullName] = useState('Trần Thị Khánh Huyền');
  const [registerEmail, setRegisterEmail] = useState('huyen.tran@dexai.vn');
  const [registerPassword, setRegisterPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [registerAgreed, setRegisterAgreed] = useState(true);

  const isLogin = mode === 'login';
  const termsLabel = isLogin ? 'Điều khoản sử dụng' : 'Điều khoản dịch vụ';

  const checkConsent = () => {
    if (isLogin ? agreed : registerAgreed) return true;
    const suffix = isLogin ? '' : ' của DEXAI';
    showToast?.(`Vui lòng đồng ý với ${termsLabel} & Chính sách bảo mật${suffix}.`);
    return false;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!checkConsent()) return;

    if (isLogin) {
      if (!email.trim() || !password.trim()) {
        showToast?.('Vui lòng nhập đầy đủ Email và Mật khẩu.');
        return;
      }
      showToast?.('Đăng nhập thành công! Chào mừng trở lại, Huyền Trần.');
    } else {
      if (!fullName.trim() || !registerEmail.trim() || !registerPassword.trim()) {
        showToast?.('Vui lòng nhập đầy đủ Họ tên, Email và Mật khẩu.');
        return;
      }
      if (registerPassword !== confirmPassword) {
        showToast?.('Mật khẩu xác nhận không khớp! Vui lòng kiểm tra lại.');
        return;
      }
      showToast?.(`Khởi tạo tài khoản thành công! Chào mừng ${fullName} đến với DEXAI.`);
    }
    onLoginSuccess();
  };

  const handleGoogleAuth = () => {
    if (!checkConsent()) return;
    showToast?.(isLogin
      ? 'Đăng nhập qua Google Workspace thành công! Chào mừng trở lại.'
      : 'Đăng ký qua tài khoản Google thành công! Chào mừng bạn đến với DEXAI.');
    onLoginSuccess();
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#F3F7FF] font-sans">
      <AuroraBackground />

      <main className="relative z-10 mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-5 px-4 py-6 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:py-0">
        <section className="relative flex flex-col items-center justify-center lg:col-span-7 lg:items-start">
          <div className="relative mb-8 hidden max-w-lg space-y-3 lg:block">
            <div className="inline-flex -translate-x-1 items-center gap-2.5 rounded-2xl border border-white/90 bg-white/70 px-4 py-2 text-xs font-medium text-slate-700 opacity-75 shadow-[0_4px_16px_rgba(37,99,235,0.06)] backdrop-blur-md transition-transform hover:translate-x-0">
              <span className="text-sm">✨</span> Tạo chiến dịch đa kênh trong 30 giây...
            </div>
            <div className="flex pl-6 sm:pl-10">
              <div className="inline-flex items-center gap-2.5 rounded-2xl border border-white/90 bg-white/80 px-4 py-2 text-xs font-medium text-slate-700 opacity-85 shadow-[0_4px_16px_rgba(37,99,235,0.08)] backdrop-blur-md transition-transform hover:translate-x-1">
                <span className="text-sm">🚀</span> Tự động lên lịch đăng bài giờ vàng
              </div>
            </div>
            <div className="flex pl-3 sm:pl-4">
              <div className="inline-flex -translate-x-0.5 items-center gap-2.5 rounded-2xl border border-white/90 bg-white/85 px-4 py-2 text-xs font-medium text-slate-700 opacity-95 shadow-[0_4px_20px_rgba(37,99,235,0.09)] backdrop-blur-md transition-transform hover:translate-x-0.5">
                <span className="text-sm">🤖</span> Trợ lý AI tư vấn khách hàng 24/7
              </div>
            </div>
            <div className="flex pl-8 sm:pl-14">
              <div className="inline-flex translate-x-1 items-center gap-2.5 rounded-2xl border border-blue-200/80 bg-white/95 px-4 py-2.5 text-xs font-semibold text-blue-900 shadow-[0_6px_24px_rgba(37,99,235,0.12)] ring-1 ring-blue-500/10 backdrop-blur-md transition-transform hover:translate-x-2">
                <Sparkles className="h-3.5 w-3.5 shrink-0 fill-blue-500/20 text-blue-600" aria-hidden="true" /> Sẵn sàng bứt phá doanh thu cùng DEXAI!
              </div>
            </div>
          </div>
          <div className="mb-2 hidden items-center gap-2 lg:flex">
            <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-blue-600" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-950">THE NEXT-GEN AI MARKETING</span>
          </div>
          <div className="relative my-1 inline-block">
            <div className="pointer-events-none absolute -left-6 -top-10 h-32 w-32 rounded-full bg-blue-500/20 blur-2xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-6 left-48 h-28 w-40 rounded-full bg-sky-400/25 blur-2xl" aria-hidden="true" />
            <div className="pointer-events-none absolute right-12 top-2 h-28 w-28 rounded-full bg-indigo-500/20 blur-2xl" aria-hidden="true" />
            <h1 className="relative">
              <img src="/dexai-logo.webp" alt="DEXAI" width={452} height={134} className="h-auto w-44 max-w-full object-contain drop-shadow-sm sm:w-56 lg:w-[340px]" />
            </h1>
          </div>
          <p className="mt-3 hidden text-sm font-medium uppercase tracking-[0.3em] text-slate-800 lg:block">AUTOMATION • CONTENT • CHATBOT</p>
          <p className="mt-4 hidden max-w-lg text-sm leading-relaxed text-slate-800 lg:block">
            Hệ điều hành Marketing AI toàn diện dành cho doanh nghiệp hiện đại. Tự động hóa sản xuất nội dung, nuôi dưỡng khách hàng và gia tăng tỷ lệ chuyển đổi.
          </p>
        </section>

        <section className="flex w-full justify-center lg:col-span-5" aria-labelledby="auth-title">
          <div key={mode} className="relative w-full max-w-[430px] rounded-[24px] dex-glass-card p-5 shadow-[0_20px_50px_rgba(37,99,235,0.14),0_8px_32px_rgba(37,99,235,0.08)] ring-1 ring-white/60 sm:p-8">
            <div className="pointer-events-none absolute -top-px left-10 right-10 h-0.5 bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent opacity-60" aria-hidden="true" />
            <div className={isLogin ? 'mb-5' : 'mb-4'}>
              <h2 id="auth-title" className="text-xl font-bold tracking-tight text-[#0F172A]">
                {isLogin ? 'Đăng nhập tài khoản DEXAI' : 'Tạo tài khoản DEXAI mới'}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {isLogin ? 'Chào mừng bạn trở lại! Vui lòng nhập thông tin để truy cập.' : 'Khởi tạo không gian làm việc AI Marketing chỉ trong 30 giây.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className={isLogin ? 'space-y-3.5' : 'space-y-3'}>
              {!isLogin && (
                <div>
                  <label htmlFor="register-name" className={`mb-1.5 block ${labelClass}`}>Họ và tên <span className="text-rose-500">*</span></label>
                  <div className="relative">
                    <User className={inputIconClass} aria-hidden="true" />
                    <input id="register-name" type="text" required autoComplete="name" value={fullName} onChange={(event) => setFullName(event.target.value)} placeholder="Trần Thị Khánh Huyền" className={`${inputClass} pr-4`} />
                  </div>
                </div>
              )}
              <div>
                <label htmlFor="auth-email" className={`mb-1.5 block ${labelClass}`}>
                  {isLogin ? 'Email tài khoản' : 'Email công việc'} {!isLogin && <span className="text-rose-500">*</span>}
                </label>
                <div className="relative">
                  <Mail className={inputIconClass} aria-hidden="true" />
                  <input id="auth-email" type="email" required autoComplete="email" value={isLogin ? email : registerEmail} onChange={(event) => (isLogin ? setEmail : setRegisterEmail)(event.target.value)} placeholder="huyen.tran@dexai.vn" className={`${inputClass} pr-4`} />
                </div>
              </div>
              {isLogin ? (
                <PasswordField id="login-password" label="Mật khẩu" value={password} onChange={setPassword} visible={showPassword} onToggle={() => setShowPassword((visible) => !visible)} placeholder="••••••••••••" autoComplete="current-password" onForgotPassword={() => showToast?.('Liên kết đặt lại mật khẩu đã được gửi đến email của bạn.')} />
              ) : (
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <PasswordField id="register-password" label="Mật khẩu" value={registerPassword} onChange={setRegisterPassword} visible={showRegisterPassword} onToggle={() => setShowRegisterPassword((visible) => !visible)} placeholder="Mật khẩu" autoComplete="new-password" />
                  <PasswordField id="confirm-password" label="Xác nhận" value={confirmPassword} onChange={setConfirmPassword} visible={showConfirmPassword} onToggle={() => setShowConfirmPassword((visible) => !visible)} placeholder="Nhập lại" autoComplete="new-password" />
                </div>
              )}

              <div className="flex items-start gap-2.5 pt-0.5 text-[11px] leading-normal text-slate-600">
                <input id="auth-consent" type="checkbox" checked={isLogin ? agreed : registerAgreed} onChange={(event) => (isLogin ? setAgreed : setRegisterAgreed)(event.target.checked)} aria-describedby="auth-policies" className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#2563EB]" />
                <span id="auth-policies">
                  <label htmlFor="auth-consent" className="cursor-pointer">{isLogin ? 'Tôi đã đọc và đồng ý với' : 'Tôi đồng ý với'}</label>{' '}
                  <button type="button" onClick={() => showToast?.(`Xem ${termsLabel} DEXAI.`)} className={linkClass}>{termsLabel}</button>{' '}
                  &amp;{' '}
                  <button type="button" onClick={() => showToast?.('Xem Chính sách bảo mật DEXAI.')} className={linkClass}>Chính sách bảo mật</button>
                  {!isLogin && ' của DEXAI.'}
                </span>
              </div>

              <button type="submit" className="dex-cta mt-1 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold">
                {isLogin ? 'Đăng nhập' : 'Tạo tài khoản'} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>

            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-center gap-3 text-center text-xs font-medium leading-4 text-slate-500">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-300/80" aria-hidden="true" />
                <span>{isLogin ? 'Hoặc tiếp tục với' : 'Hoặc đăng ký nhanh với'}</span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-300/80" aria-hidden="true" />
              </div>
              <button type="button" onClick={handleGoogleAuth} className="flex min-h-10 w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-xs font-medium text-slate-700 transition-all hover:border-blue-200 hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 active:scale-[0.99]">
                <svg aria-hidden="true" className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.09 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                {isLogin ? 'Tiếp tục với Google' : 'Đăng ký với Google'}
              </button>
            </div>

            <p className="mt-5 border-t border-slate-100 pt-4 text-center text-xs text-slate-500">
              {isLogin ? 'Chưa có tài khoản?' : 'Đã có tài khoản?'}{' '}
              <button type="button" onClick={() => setMode(isLogin ? 'register' : 'login')} className={`${linkClass} font-bold`}>
                {isLogin ? 'Đăng ký ngay' : 'Đăng nhập ngay'}
              </button>
            </p>
          </div>
        </section>
      </main>

      <footer className="relative z-20 w-full py-5 text-center text-[11px] text-slate-400">
        <span>© 2026 DEXAI Inc. Chuẩn bảo mật SOC2 • SSL 256-bit • Hạ tầng AI Cloud</span>
      </footer>
    </div>
  );
};
