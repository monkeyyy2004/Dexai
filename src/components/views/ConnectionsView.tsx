import React, { useState } from 'react';
import {
  ArrowLeft,
  RefreshCw,
  ShieldCheck,
  Plus,
  Unlink,
  Link2,
  Lightbulb,
} from 'lucide-react';
import { SocialBrandBadge, SocialBrandIcon } from '../common/SocialBrandIcon';

interface ConnectionsViewProps {
  showToast?: (msg: string) => void;
  platforms: typeof initialConnections;
  setPlatforms: React.Dispatch<React.SetStateAction<typeof initialConnections>>;
}

export const initialConnections = [
    {
      id: 'pl-fb',
      platform: 'Facebook Fanpage',
      handle: 'Fanpage VinFast Grand Park Official',
      avatarUrl: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=120&q=80',
      followers: '124,500 người theo dõi',
      connected: true,
      tokenExpiry: 'Còn 58 ngày (Tự động gia hạn)',
      projectsUsing: ['VinFast Grand Park', 'Vitech Digital'],
      color: 'bg-blue-600',
    },
    {
      id: 'pl-tt',
      platform: 'TikTok Shop Official',
      handle: '@vinfast_lifestyle',
      avatarUrl: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=120&q=80',
      followers: '88,200 người theo dõi',
      connected: true,
      tokenExpiry: 'Còn 24 ngày',
      projectsUsing: ['VinFast Grand Park', 'HH M'],
      color: 'bg-slate-900',
    },
    {
      id: 'pl-ig',
      platform: 'Instagram Business',
      handle: '@dexai.auto',
      avatarUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=120&q=80',
      followers: '42,800 người theo dõi',
      connected: true,
      tokenExpiry: 'Còn 45 ngày',
      projectsUsing: ['VinFast Grand Park', 'Highlands Coffee Campaign'],
      color: 'bg-gradient-to-r from-pink-500 to-rose-600',
    },
    {
      id: 'pl-za',
      platform: 'Zalo Official Account',
      handle: 'VinFast Care OA',
      avatarUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=120&q=80',
      followers: '34,100 người quan tâm',
      connected: false,
      tokenExpiry: 'Chưa cấp quyền OAuth',
      projectsUsing: [],
      color: 'bg-sky-500',
    },
    {
      id: 'pl-yt',
      platform: 'YouTube Brand Channel',
      handle: 'VinFast Official VN',
      avatarUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=120&q=80',
      followers: '210,000 người đăng ký',
      connected: false,
      tokenExpiry: 'Chưa kết nối',
      projectsUsing: [],
      color: 'bg-red-600',
    },
    {
      id: 'pl-li',
      platform: 'LinkedIn Company Page',
      handle: 'Vitech Digital Solutions',
      avatarUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=120&q=80',
      followers: '15,600 người theo dõi',
      connected: true,
      tokenExpiry: 'Còn 89 ngày',
      projectsUsing: ['Vitech Digital'],
      color: 'bg-blue-700',
    },
];

const connectorPlatforms = [
  { id: 'pl-fb', name: 'Facebook', loginUrl: 'https://www.facebook.com/login/', description: 'Kết nối tài khoản Facebook để đăng bài viết, story và reels.' },
  { id: 'pl-ig', name: 'Instagram', loginUrl: 'https://www.instagram.com/accounts/login/', description: 'Kết nối tài khoản Instagram để đăng bài viết, story và reels.' },
  { id: 'pl-tt', name: 'TikTok', loginUrl: 'https://www.tiktok.com/login', description: 'Kết nối tài khoản TikTok để đăng video.' },
] as const;
const connectActionClass = 'dex-cta mt-5 rounded-xl px-4 py-2.5 text-xs font-semibold';

export const ConnectionsView: React.FC<ConnectionsViewProps> = ({ showToast, platforms, setPlatforms }) => {
  const [choosingPlatform, setChoosingPlatform] = useState(false);
  const connectedCount = platforms.filter((platform) => platform.connected).length;

  const toggleConnection = (id: string, name: string) => {
    const connection = platforms.find((item) => item.id === id);
    if (!connection) return;
    setPlatforms((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const newState = !p.connected;
          return {
            ...p,
            connected: newState,
            tokenExpiry: newState ? 'Kết nối mô phỏng' : 'Chưa kết nối',
          };
        }
        return p;
      })
    );
    showToast?.(connection.connected ? `Đã ngắt kết nối ${name} trong bản demo.` : `Đã bật kết nối mô phỏng cho ${name}.`);
  };

  const handleRefreshToken = (name: string) => {
    if (showToast) {
      showToast(`Đang làm mới Token API cho kênh ${name}... Thành công!`);
    }
  };

  if (choosingPlatform) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200/80 pb-4">
          <div>
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-blue-900">Quản lý kết nối</p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Chọn nền tảng</h1>
            <p className="mt-1 text-sm text-slate-700">Chọn nền tảng xã hội mà bạn muốn kết nối.</p>
          </div>
          <button type="button" onClick={() => setChoosingPlatform(false)} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/85 px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Quay lại
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {connectorPlatforms.map((platform) => (
            <section key={platform.id} className="dex-glass-card flex flex-col items-center rounded-[22px] p-6 text-center">
              <SocialBrandIcon name={platform.name} size={44} className="mb-4 rounded-xl" />
              <h2 className="text-lg font-bold text-slate-900">{platform.name}</h2>
              <p className="mt-2 max-w-[30ch] flex-1 text-sm leading-relaxed text-slate-600">{platform.description}</p>
              <a href={platform.loginUrl} target="_blank" rel="noopener noreferrer" aria-label={`Kết nối ${platform.name} (mở tab mới)`} className={connectActionClass}>
                Kết nối
              </a>
            </section>
          ))}
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/90 p-4 text-blue-950">
          <Lightbulb className="h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
          <div><h2 className="font-semibold">Mẹo</h2><p className="mt-1 text-sm">Trang đăng nhập của nền tảng sẽ mở trong tab mới. Bạn có thể quay lại tab DEXAI bất cứ lúc nào.</p></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* HEADER: QUẢN LÝ KẾT NỐI */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h1 className="text-xl font-semibold text-[#0F172A]">
            Quản lý kết nối mạng xã hội
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Quản trị token ủy quyền API đăng bài và cấp phép đọc bình luận cho các kênh truyền thông.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 ">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {connectedCount}/{platforms.length} kênh đã kết nối
          </span>
          <button type="button" onClick={() => setChoosingPlatform(true)} className="dex-cta inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold">
            <Plus className="h-4 w-4" aria-hidden="true" /> Tạo kết nối
          </button>
        </div>
      </div>

      {/* LƯỚI THẺ KẾT NỐI CÁC NỀN TẢNG (NỀN #F5F8FD) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {platforms.map((item) => (
          <div
            key={item.id}
            className="dex-glass-card rounded-[22px] p-6 transition-all duration-300 flex flex-col justify-between shadow-[0_8px_32px_rgba(37,99,235,0.08)] hover:shadow-[0_12px_36px_rgba(37,99,235,0.14)] hover:-translate-y-1 hover:bg-white/90"
          >
            <div>
              {/* Header kênh */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <SocialBrandBadge name={item.platform} />
                  <span className="text-xs font-semibold text-[#0F172A]">
                    {item.platform}
                  </span>
                </div>

                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                    item.connected
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      item.connected ? 'bg-emerald-500' : 'bg-slate-400'
                    }`}
                  />
                  <span>{item.connected ? 'Đã kết nối' : 'Chưa liên kết'}</span>
                </span>
              </div>

              {/* Thông tin tài khoản */}
              <div className="mt-4 flex items-center gap-3">
                {item.avatarUrl ? (
                  <img src={item.avatarUrl} alt="" className="h-11 w-11 shrink-0 rounded-xl object-cover" />
                ) : (
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50" aria-hidden="true">
                    <SocialBrandIcon name={item.platform} size={22} />
                  </span>
                )}
                <div className="min-w-0">
                  <h3 className="text-xs font-semibold text-[#0F172A] truncate" title={item.handle}>
                    {item.handle}
                  </h3>
                  <span className="text-[11px] text-slate-500 font-medium tabular-nums block mt-0.5">
                    {item.followers}
                  </span>
                </div>
              </div>

              {/* Thời hạn Token API */}
              <div className="mt-3.5 p-3 bg-white rounded-xl dex-card border border-[#E2E8F0]  flex items-center justify-between text-[11px]">
                <span className="text-slate-500 font-medium">Hạn Token:</span>
                <span className={`font-semibold tabular-nums ${item.connected ? 'text-[#0F172A]' : 'text-slate-400'}`}>
                  {item.tokenExpiry}
                </span>
              </div>

              {/* Các dự án đang dùng */}
              {item.projectsUsing.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1">
                  {item.projectsUsing.map((p) => (
                    <span
                      key={p}
                      className="text-[9px] font-semibold px-2 py-0.5 rounded bg-[#EEF4FF] text-[#2563EB]"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Nút hành động */}
            <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
              {item.connected && (
                <button
                  type="button"
                  onClick={() => handleRefreshToken(item.platform)}
                  className="p-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-500 hover:text-[#2563EB] border border-[#E2E8F0]  transition-colors"
                  title="Làm mới Token OAuth"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              )}

              <button
                type="button"
                onClick={() => toggleConnection(item.id, item.platform)}
                className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5  ${
                  item.connected
                    ? 'bg-white hover:bg-rose-50 text-rose-600 border border-[#E2E8F0]'
                    : 'dex-cta'
                }`}
              >
                {item.connected ? (
                  <>
                    <Unlink className="w-3.5 h-3.5" />
                    <span>Ngắt kết nối</span>
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5" />
                    <span>Kết nối ngay</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* THÔNG BÁO BẢO MẬT ENTERPRISE */}
      <div className="border border-[#E2E8F0] bg-white rounded-xl dex-card p-4.5 flex items-start gap-3 ">
        <ShieldCheck className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
        <div className="text-xs text-[#0F172A] leading-relaxed">
          <span className="font-semibold">Bảo mật chuẩn Enterprise OAuth 2.0: </span>
          DEXAI chỉ yêu cầu các quyền tối thiểu để tự động lên lịch bài viết và thống kê tương tác. Chúng tôi không bao giờ lưu trữ mật khẩu trực tiếp hay can thiệp vào tin nhắn riêng tư không liên quan đến chiến dịch.
        </div>
      </div>
    </div>
  );
};
