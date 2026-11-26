import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { CalendarDays, Camera, CheckCircle2, Clock, Copy, Hash, History, LockKeyhole, Mail, Pencil, Phone, Plus, Shield, User, type LucideIcon } from 'lucide-react';
import type { UserProfile } from '../../types';
import { Switch } from '../common/Switch';

interface ProfileViewProps {
  currentUser: UserProfile;
  tokenExpiryDate: string;
  tokenEmailNotifications: boolean;
  onSave: (profile: Pick<UserProfile, 'name' | 'phone'>) => void;
  onAvatarChange: (url: string) => void;
  onTokenEmailNotificationsChange: (enabled: boolean) => void;
}

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit',
});
const timeFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
const primaryAction = 'dex-cta inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold';
const linkAction = 'rounded-sm text-xs font-semibold text-blue-800 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700';
const fieldClass = 'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 sm:w-56';

function ProfileDate({ value, showTime = false }: { value: string; showTime?: boolean }) {
  const date = new Date(value);
  return <time dateTime={value}>{showTime && `${timeFormat.format(date)} `}{dateFormat.format(date)}</time>;
}

function ProfileRow({ icon: Icon, label, htmlFor, children }: { icon: LucideIcon; label: string; htmlFor?: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
      <dt className="flex items-center gap-2.5 text-slate-600">
        <Icon className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
        {htmlFor ? <label htmlFor={htmlFor}>{label}</label> : label}
      </dt>
      <dd className="min-w-0 max-w-full font-medium tabular-nums text-slate-900">{children}</dd>
    </div>
  );
}

export function ProfileView({ currentUser, tokenExpiryDate, tokenEmailNotifications, onSave, onAvatarChange, onTokenEmailNotificationsChange }: ProfileViewProps) {
  const [editing, setEditing] = useState<'name' | 'phone' | null>(null);
  const [profileNotice, setProfileNotice] = useState('');
  const [showPasswordNotice, setShowPasswordNotice] = useState(false);
  const nameField = useRef<HTMLInputElement>(null);
  const phoneField = useRef<HTMLInputElement>(null);
  const photoField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) (editing === 'name' ? nameField : phoneField).current?.focus();
  }, [editing]);

  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    if (!name) {
      nameField.current?.setCustomValidity('Vui lòng nhập họ và tên.');
      nameField.current?.reportValidity();
      return;
    }
    onSave({ name, phone: String(data.get('phone') ?? '').trim() });
    setEditing(null);
  };

  const copyUid = async () => {
    try {
      await navigator.clipboard.writeText(currentUser.userId);
      setProfileNotice('Đã sao chép UID.');
    } catch {
      setProfileNotice('Chưa sao chép được. Bạn có thể sao chép UID trong mục Thông tin cá nhân.');
    }
  };

  const changeAvatar = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = '';
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      setProfileNotice('Chọn ảnh JPG, PNG hoặc WebP tối đa 5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAvatarChange(reader.result);
        setProfileNotice('Đã cập nhật ảnh đại diện.');
      }
    };
    reader.onerror = () => setProfileNotice('Không đọc được ảnh đã chọn.');
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6 font-sans">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Hồ sơ cá nhân</h1>
        <p className="mt-1 text-sm text-slate-700">Quản lý thông tin tài khoản và tùy chọn của bạn.</p>
      </header>

      <section aria-label="Tóm tắt hồ sơ" className="dex-glass-card flex flex-col justify-between gap-4 rounded-[24px] p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
        <div className="flex min-w-0 items-center gap-4">
          <div className="relative shrink-0">
            <div className="grid h-16 w-16 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-[#2979FF] via-[#3B5BDB] to-[#5B57D9] text-2xl font-bold text-white ring-2 ring-white" aria-hidden="true">
              {currentUser.avatarUrl ? <img src={currentUser.avatarUrl} alt="" className="h-full w-full object-cover" /> : currentUser.avatarChar}
            </div>
            <input ref={photoField} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={changeAvatar} />
            <button type="button" onClick={() => photoField.current?.click()} aria-label="Đổi ảnh đại diện" className="absolute -bottom-1 -right-1 grid h-7 w-7 place-items-center rounded-full border border-blue-100 bg-white text-blue-800 shadow-sm hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="break-words text-xl font-bold text-slate-900 sm:text-2xl">{currentUser.name}</h2>
              <button type="button" onClick={copyUid} aria-label={`Sao chép UID ${currentUser.userId}`} className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-blue-800 hover:bg-blue-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">
                #{currentUser.userId} <Copy className="h-3 w-3" aria-hidden="true" />
              </button>
              {currentUser.emailVerified ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800"><CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Đã xác thực</span>
              ) : <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] text-slate-700">Chưa xác thực</span>}
            </div>
            <p className="mt-1 break-all text-sm text-slate-600">{currentUser.email}</p>
            <p role="status" className="mt-1 text-xs font-medium text-slate-700 empty:hidden">{profileNotice}</p>
          </div>
        </div>

        {!editing && <button type="button" onClick={() => setEditing('name')} className={`${primaryAction} shrink-0 self-start sm:self-auto`}><Pencil className="h-4 w-4" aria-hidden="true" /> Chỉnh sửa hồ sơ</button>}
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section aria-labelledby="profile-info-heading" className="dex-glass-card min-w-0 rounded-[24px] p-5 sm:p-6 lg:col-span-7">
          <div className="mb-4 flex items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-800"><User className="h-5 w-5" aria-hidden="true" /></span>
            <h2 id="profile-info-heading" className="font-bold text-slate-900">Thông tin cá nhân</h2>
          </div>
          <form onSubmit={saveProfile}>
            <dl className="divide-y divide-slate-200/80 text-sm">
              <ProfileRow icon={User} label="Họ và tên" htmlFor={editing ? 'profile-name' : undefined}>
                {editing ? <input ref={nameField} id="profile-name" name="name" autoComplete="name" defaultValue={currentUser.name} required onInput={(event) => event.currentTarget.setCustomValidity('')} className={fieldClass} /> : currentUser.name}
              </ProfileRow>
              <ProfileRow icon={Mail} label="Email đăng nhập"><span className="break-all">{currentUser.email}</span></ProfileRow>
              <ProfileRow icon={Phone} label="Số điện thoại" htmlFor={editing ? 'profile-phone' : undefined}>
                {editing ? <input ref={phoneField} id="profile-phone" name="phone" type="tel" autoComplete="tel" defaultValue={currentUser.phone} placeholder="Nhập số điện thoại" className={fieldClass} /> : currentUser.phone || (
                  <button type="button" onClick={() => setEditing('phone')} className={`${linkAction} inline-flex items-center gap-1`}><Plus className="h-3.5 w-3.5" aria-hidden="true" /> Thêm số điện thoại</button>
                )}
              </ProfileRow>
              <ProfileRow icon={Hash} label="Mã định danh UID">{currentUser.userId}</ProfileRow>
            </dl>
            {editing && (
              <div className="mt-3 flex flex-wrap justify-end gap-2">
                <button type="button" onClick={() => setEditing(null)} className="rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">Hủy</button>
                <button type="submit" className={primaryAction}>Lưu thay đổi</button>
              </div>
            )}
          </form>
          <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/90 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs"><LockKeyhole className="h-4 w-4 text-blue-800" aria-hidden="true" /><span className="font-semibold text-slate-900">Mật khẩu</span><span className="text-slate-600">Đã thiết lập</span></div>
              <button type="button" className={linkAction} aria-expanded={showPasswordNotice} onClick={() => setShowPasswordNotice(!showPasswordNotice)}>Đổi mật khẩu</button>
            </div>
            {showPasswordNotice && <p role="status" className="mt-2 text-xs text-slate-700">Đổi mật khẩu cần kết nối dịch vụ xác thực tài khoản.</p>}
          </div>
        </section>

        <section aria-labelledby="profile-activity-heading" className="dex-glass-card min-w-0 rounded-[24px] p-5 sm:p-6 lg:col-span-5">
          <div className="mb-4 flex items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-800"><Shield className="h-5 w-5" aria-hidden="true" /></span>
            <h2 id="profile-activity-heading" className="font-bold text-slate-900">Tài khoản &amp; Hoạt động</h2>
          </div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-3.5">
            <div><p className="text-xs text-slate-700">Hạn sử dụng Tokens hiện tại</p><p className="mt-1 text-base font-bold tabular-nums text-slate-900">{tokenExpiryDate}</p></div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800"><span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" /> Đang hoạt động</span>
          </div>
          <dl className="divide-y divide-slate-200/80 text-sm">
            <ProfileRow icon={CalendarDays} label="Ngày tham gia"><ProfileDate value={currentUser.joinedOn} /></ProfileRow>
            <ProfileRow icon={Clock} label="Lần đăng nhập cuối"><ProfileDate value={currentUser.lastLoginAt} showTime /></ProfileRow>
            <ProfileRow icon={History} label="Cập nhật lần cuối"><ProfileDate value={currentUser.updatedAt} showTime /></ProfileRow>
          </dl>
          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/80 p-3">
            <span className="flex items-center gap-2 text-xs font-medium text-slate-700"><Mail className="h-4 w-4 shrink-0 text-indigo-800" aria-hidden="true" /> Thông báo biến động Tokens qua Email</span>
            <Switch checked={tokenEmailNotifications} onChange={onTokenEmailNotificationsChange} label="Thông báo biến động Tokens qua Email" />
          </div>
        </section>
      </div>
    </div>
  );
}
