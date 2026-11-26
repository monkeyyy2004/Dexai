import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
  RefreshCw,
  CheckCircle2,
  ListOrdered,
  CalendarDays,
  XCircle,
  RotateCw,
} from 'lucide-react';
import { SocialBrandIcon } from '../common/SocialBrandIcon';

interface ScheduleViewProps {
  onOpenCreatePost?: () => void;
  showToast?: (msg: string) => void;
}

interface ScheduledPostEvent {
  id: string;
  dayIndex: number; // 0: Thứ 2 (23/11), ... 6: Chủ Nhật (29/11)
  time: string;
  platform: 'facebook' | 'tiktok' | 'zalo' | 'instagram';
  platformName: string;
  title: string;
  status: 'pending' | 'processing' | 'published' | 'failed' | 'cancelled';
  image?: string;
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({ onOpenCreatePost, showToast }) => {
  // Chế độ xem: Calendar (Lịch) hoặc Queue (Hàng đợi)
  const [viewTab, setViewTab] = useState<'calendar' | 'queue'>('calendar');

  // Bộ lọc nền tảng
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');

  // Danh sách 7 ngày trong tuần hiện tại
  const weekDays = [
    { name: 'THỨ 2', date: '23/11', isToday: false },
    { name: 'THỨ 3', date: '24/11', isToday: true }, // Ngày hôm nay
    { name: 'THỨ 4', date: '25/11', isToday: false },
    { name: 'THỨ 5', date: '26/11', isToday: false },
    { name: 'THỨ 6', date: '27/11', isToday: false },
    { name: 'THỨ 7', date: '28/11', isToday: false },
    { name: 'CHỦ NHẬT', date: '29/11', isToday: false },
  ];

  // Danh sách sự kiện bài đăng lên lịch
  const [scheduledEvents] = useState<ScheduledPostEvent[]>([
    {
      id: 'sc-1',
      dayIndex: 0, // Thứ 2 (23/11)
      time: '19:30',
      platform: 'facebook',
      platformName: 'Facebook Fanpage',
      title: 'Top 5 tính năng đột phá trên mẫu xe điện VF 7 Plus mở bán',
      status: 'published',
      image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=120&q=80',
    },
    {
      id: 'sc-2',
      dayIndex: 1, // Thứ 3 (24/11) - Hôm nay
      time: '11:45',
      platform: 'tiktok',
      platformName: 'TikTok Shop Official',
      title: 'Trải nghiệm trạm sạc siêu nhanh 360kW tại hầm Grand Park',
      status: 'processing',
      image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=120&q=80',
    },
    {
      id: 'sc-3',
      dayIndex: 1, // Thứ 3 (24/11) - Hôm nay
      time: '20:15',
      platform: 'instagram',
      platformName: 'Instagram',
      title: 'Bộ sưu tập hình ảnh không gian sống xanh & xe điện thời thượng',
      status: 'pending',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=120&q=80',
    },
    {
      id: 'sc-4',
      dayIndex: 2, // Thứ 4 (25/11)
      time: '08:30',
      platform: 'zalo',
      platformName: 'Zalo OA',
      title: 'Thông báo đặc quyền ưu đãi bảo dưỡng và miễn phí sạc pin',
      status: 'pending',
      image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=120&q=80',
    },
    {
      id: 'sc-5',
      dayIndex: 3, // Thứ 5 (26/11)
      time: '20:00',
      platform: 'facebook',
      platformName: 'Facebook Fanpage',
      title: 'Video cận cảnh nội thất da Nappa và công nghệ trợ lý ảo ViVi',
      status: 'pending',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=120&q=80',
    },
    {
      id: 'sc-6',
      dayIndex: 5, // Thứ 7 (28/11)
      time: '09:00',
      platform: 'tiktok',
      platformName: 'TikTok Shop Official',
      title: 'Livestream cuối tuần: Lái thử VF 6 và VF 7 tại đại đô thị',
      status: 'pending',
      image: 'https://images.unsplash.com/photo-1542362567-b07e5359815a?auto=format&fit=crop&w=120&q=80',
    },
  ]);

  // Bộ màu viền thẻ theo nền tảng
  const getPlatformBorder = (platform: ScheduledPostEvent['platform']) => {
    switch (platform) {
      case 'facebook':
        return 'border-l-[#1877F2]';
      case 'tiktok':
        return 'border-l-[#0F172A]';
      case 'instagram':
        return 'border-l-[#E4405F]';
      case 'zalo':
        return 'border-l-[#0068FF]';
      default:
        return 'border-l-slate-400';
    }
  };

  // Màu nền pastel mềm mại theo từng nền tảng
  const getPlatformPastel = (platform: ScheduledPostEvent['platform']) => {
    switch (platform) {
      case 'facebook':
        return 'bg-blue-50/70 border-blue-200/90 hover:bg-blue-50/95 text-blue-950';
      case 'tiktok':
        return 'bg-slate-100/70 border-slate-300/80 hover:bg-slate-100/95 text-slate-900';
      case 'instagram':
        return 'bg-rose-50/70 border-rose-200/90 hover:bg-rose-50/95 text-rose-950';
      case 'zalo':
        return 'bg-sky-50/70 border-sky-200/90 hover:bg-sky-50/95 text-sky-950';
      default:
        return 'bg-white/90 border-slate-200 hover:bg-white text-slate-900';
    }
  };

  // Badge trạng thái bài đăng
  const renderStatusBadge = (status: ScheduledPostEvent['status']) => {
    switch (status) {
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
            <Clock className="w-2.5 h-2.5" />
            <span>Chờ đăng</span>
          </span>
        );
      case 'processing':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
            <RotateCw className="w-2.5 h-2.5 animate-spin" />
            <span>Đang xử lý</span>
          </span>
        );
      case 'published':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
            <CheckCircle2 className="w-2.5 h-2.5" />
            <span>Đã xuất bản</span>
          </span>
        );
      case 'failed':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full">
            <XCircle className="w-2.5 h-2.5" />
            <span>Thất bại</span>
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">
            <span>Đã hủy</span>
          </span>
        );
    }
  };

  // Lọc theo nền tảng
  const filteredEvents = scheduledEvents.filter((ev) => {
    if (selectedPlatform === 'all') return true;
    return ev.platform === selectedPlatform;
  });

  return (
    <div className="space-y-6">
      {/* ==================================================================== */}
      {/* 1. HEADER TRANG: Breadcrumb + Tiêu đề + Nút chính + Lên lịch bài viết */}
      {/* ==================================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] mb-1">
            LÊN LỊCH ĐĂNG BÀI
          </div>
          <h1 className="text-xl font-semibold text-[#0F172A]">Lên lịch &amp; Đăng bài</h1>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            Quản lý hàng đợi và lịch tự động xuất bản nội dung lên các kênh mạng xã hội.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (onOpenCreatePost) onOpenCreatePost();
            else if (showToast) showToast('Mở trình tạo và lên lịch bài viết mới');
          }}
          className="dex-cta text-xs font-semibold px-4 py-2.5 rounded-lg flex items-center gap-1.5 shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Lên lịch bài viết</span>
        </button>
      </div>

      {/* ==================================================================== */}
      {/* 2. THANH ĐIỀU HƯỚNG LỊCH: Bộ lọc nền tảng + Tab Calendar / Queue */}
      {/* ==================================================================== */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-3.5 dex-card flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Bộ lọc Tất cả nền tảng */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-500">Nền tảng:</span>
          <select
            value={selectedPlatform}
            onChange={(e) => setSelectedPlatform(e.target.value)}
            className="px-3 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs text-slate-700 font-medium focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
          >
            <option value="all">Tất cả nền tảng</option>
            <option value="facebook">Facebook</option>
            <option value="instagram">Instagram</option>
            <option value="tiktok">TikTok</option>
            <option value="zalo">Zalo OA</option>
          </select>
        </div>

        {/* Tab chuyển chế độ xem: Lịch đăng bài (Calendar) / Hàng đợi (Queue) */}
        <div className="flex items-center gap-1 bg-[#F8FAFC] border border-[#E2E8F0] p-1 rounded-lg">
          <button
            type="button"
            onClick={() => setViewTab('calendar')}
            className={`px-3 py-1 rounded text-xs font-medium transition-all flex items-center gap-1.5 ${
              viewTab === 'calendar'
                ? 'bg-white text-[#2563EB] shadow-2xs font-semibold'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5" />
            <span>Lịch đăng bài (Calendar)</span>
          </button>

          <button
            type="button"
            onClick={() => setViewTab('queue')}
            className={`px-3 py-1 rounded text-xs font-medium transition-all flex items-center gap-1.5 ${
              viewTab === 'queue'
                ? 'bg-white text-[#2563EB] shadow-2xs font-semibold'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            <ListOrdered className="w-3.5 h-3.5" />
            <span>Hàng đợi đăng bài (Queue)</span>
          </button>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 3. THANH CHỌN TUẦN & CHÚ THÍCH MÀU TRẠNG THÁI */}
      {/* ==================================================================== */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-3.5 dex-card flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        {/* Điều hướng tuần */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (showToast) showToast('Chuyển về tuần trước');
            }}
            className="w-7 h-7 rounded-lg border border-[#E2E8F0] bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-colors shadow-2xs"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="px-3 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] tabular-nums">
            23 - 29 Thg 11 2026 • GMT+7
          </div>

          <button
            type="button"
            onClick={() => {
              if (showToast) showToast('Chuyển sang tuần tiếp theo');
            }}
            className="w-7 h-7 rounded-lg border border-[#E2E8F0] bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-colors shadow-2xs"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (showToast) showToast('Đang ở tuần hiện tại');
            }}
            className="px-2.5 py-1 rounded-lg border border-[#E2E8F0] bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors shadow-2xs ml-1"
          >
            Hôm nay
          </button>

          <button
            type="button"
            onClick={() => {
              if (showToast) showToast('Đã làm mới dữ liệu lịch đăng bài!');
            }}
            className="p-1.5 rounded-lg border border-[#E2E8F0] bg-white hover:bg-slate-50 text-slate-500 hover:text-[#2563EB] transition-colors shadow-2xs"
            title="Làm mới"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Chú thích màu trạng thái (Legend) */}
        <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 font-medium">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span>Chờ đăng</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <span>Đang xử lý</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Đã xuất bản</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            <span>Thất bại</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-slate-400" />
            <span>Đã hủy</span>
          </span>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 4. VÙNG DỮ LIỆU: LƯỚI LỊCH 7 CỘT HOẶC HÀNG ĐỢI QUEUE */}
      {/* ==================================================================== */}
      {viewTab === 'calendar' ? (
        /* LƯỚI LỊCH 7 CỘT (THỨ 2 ĐẾN CHỦ NHẬT) */
        <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
          {weekDays.map((day, idx) => {
            const eventsForDay = filteredEvents.filter((ev) => ev.dayIndex === idx);

            return (
              <div
                key={day.date}
                className={`bg-white/85 backdrop-blur-xl rounded-[20px] border p-3 flex flex-col justify-between min-h-[380px] transition-all shadow-[0_8px_30px_rgba(37,99,235,0.04)] ${
                  day.isToday
                    ? 'border-[#2563EB] ring-2 ring-[#2563EB]/25 shadow-xs'
                    : 'border-white/90 hover:border-blue-200/80'
                }`}
              >
                {/* Header cột ngày */}
                <div className="pb-2.5 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      {day.name}
                    </span>
                    <span className="text-xs font-semibold text-[#0F172A] tabular-nums mt-0.5 block">
                      {day.date}
                    </span>
                  </div>

                  {/* Badge xanh dương tròn làm nổi bật ngày hiện tại */}
                  {day.isToday && (
                    <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#2563EB] to-[#3B82F6] text-white text-[10px] font-bold flex items-center justify-center shadow-xs">
                      HN
                    </span>
                  )}
                </div>

                {/* Danh sách bài đăng theo ngày */}
                <div className="flex-1 py-2.5 space-y-2 overflow-y-auto">
                  {eventsForDay.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center text-slate-300 py-8">
                      <span className="text-[11px] italic font-medium">Trống lịch</span>
                    </div>
                  ) : (
                    eventsForDay.map((ev) => (
                      <div
                        key={ev.id}
                        onClick={() => {
                          if (showToast) showToast(`Xem chi tiết bài đăng "${ev.title}"`);
                        }}
                        className={`p-2.5 rounded-xl border border-l-4 ${getPlatformBorder(
                          ev.platform
                        )} ${getPlatformPastel(
                          ev.platform
                        )} hover:-translate-y-0.5 transition-all duration-200 cursor-pointer shadow-2xs hover:shadow-xs group`}
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          {ev.image && (
                            <img
                              src={ev.image}
                              alt="Thumbnail"
                              className="w-8 h-8 rounded-lg object-cover border border-white/80 shrink-0 shadow-2xs"
                            />
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between text-[10px]">
                              <span className="flex items-center gap-1 font-bold text-slate-700 tabular-nums">
                                <Clock className="w-2.5 h-2.5 text-slate-400" />
                                <span>{ev.time}</span>
                              </span>
                              <SocialBrandIcon name={ev.platform} size={13} className="shrink-0" />
                            </div>
                          </div>
                        </div>

                        <h4 className="text-[11px] font-semibold text-[#0F172A] line-clamp-2 leading-snug group-hover:text-[#2563EB] transition-colors">
                          {ev.title}
                        </h4>

                        <div className="mt-2 pt-1.5 border-t border-slate-200/50 flex items-center justify-between">
                          {renderStatusBadge(ev.status)}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Nút thêm bài nhanh */}
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenCreatePost) onOpenCreatePost();
                    else if (showToast) showToast(`Tạo bài viết lên lịch cho ngày ${day.date}`);
                  }}
                  className="w-full py-1 rounded text-[11px] font-medium text-slate-400 hover:text-[#2563EB] hover:bg-blue-50/50 transition-colors text-center border border-dashed border-transparent hover:border-blue-200"
                >
                  + Thêm bài
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        /* HÀNG ĐỢI ĐĂNG BÀI (QUEUE VIEW) */
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden dex-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-slate-500 font-semibold uppercase tracking-wider text-[11px]">
                  <th className="py-3.5 px-4 whitespace-nowrap w-36">THỜI GIAN ĐĂNG</th>
                  <th className="py-3.5 px-4 whitespace-nowrap w-32">NỀN TẢNG</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">TIÊU ĐỀ NỘI DUNG</th>
                  <th className="py-3.5 px-4 whitespace-nowrap w-36">TRẠNG THÁI</th>
                  <th className="py-3.5 px-4 whitespace-nowrap w-28 text-right">THAO TÁC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredEvents.map((ev) => (
                  <tr key={ev.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 align-middle whitespace-nowrap font-semibold text-[#0F172A] tabular-nums">
                      <div>{weekDays[ev.dayIndex]?.date} • 2026</div>
                      <div className="text-[11px] text-slate-400 font-normal">{ev.time}</div>
                    </td>
                    <td className="py-3.5 px-4 align-middle whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <SocialBrandIcon name={ev.platform} size={15} className="w-4 h-4" />
                        <span className="capitalize font-medium text-slate-700">{ev.platform}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-middle font-medium text-[#0F172A] max-w-md">
                      <div className="line-clamp-1">{ev.title}</div>
                    </td>
                    <td className="py-3.5 px-4 align-middle whitespace-nowrap">{renderStatusBadge(ev.status)}</td>
                    <td className="py-3.5 px-4 align-middle whitespace-nowrap text-right">
                      <button
                        type="button"
                        onClick={() => {
                          if (showToast) showToast(`Chỉnh sửa lịch phát hành bài: "${ev.title}"`);
                        }}
                        className="px-2.5 py-1 text-xs text-[#2563EB] hover:underline font-medium"
                      >
                        Sửa lịch
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
