import React from 'react';
import {
  Sliders,
  Trash2,
  Plus,
  FileText,
  Image as ImageIcon,
  Sparkles,
  Clock,
  Eye,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { SocialBrandBadge } from '../common/SocialBrandIcon';

interface ProjectOverviewViewProps {
  projectName?: string;
  onNavigate: (nav: string) => void;
  onOpenCreatePost: () => void;
  onDeleteProject?: () => void;
  showToast?: (msg: string) => void;
}

export const ProjectOverviewView: React.FC<ProjectOverviewViewProps> = ({
  projectName = 'VinFast Grand Park',
  onNavigate,
  onOpenCreatePost,
  onDeleteProject,
  showToast,
}) => {
  // Danh sách bài viết gần nhất của dự án
  const recentPosts = [
    {
      id: 'p-1',
      code: 'DEX-01',
      title: 'Top 5 tính năng đột phá trên mẫu xe điện VF 7 Plus sắp mở bán chính thức',
      channel: 'facebook',
      type: 'Bài viết',
      status: 'ready',
      scheduledTime: 'Hôm nay • 19:30',
      views: 14820,
    },
    {
      id: 'p-2',
      code: 'DEX-02',
      title: 'Trải nghiệm trạm sạc siêu nhanh 360kW tại hầm Grand Park cùng cư dân',
      channel: 'tiktok',
      type: 'Reel',
      status: 'published',
      scheduledTime: 'Hôm qua • 11:45',
      views: 8940,
    },
    {
      id: 'p-3',
      code: 'DEX-03',
      title: 'Bộ sưu tập hình ảnh không gian sống xanh & đặc quyền xe điện thông minh',
      channel: 'instagram',
      type: 'Story',
      status: 'ready',
      scheduledTime: '25/11 • 20:15',
      views: 6320,
    },
    {
      id: 'p-4',
      code: 'DEX-04',
      title: 'Thông báo đặc quyền ưu đãi bảo dưỡng và miễn phí sạc pin cho cư dân',
      channel: 'zalo',
      type: 'Bài viết',
      status: 'draft',
      scheduledTime: '26/11 • 08:30',
      views: 0,
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ready':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Sẵn sàng đăng
          </span>
        );
      case 'published':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-[#2563EB] border border-blue-200">
            <CheckCircle2 className="w-3 h-3 text-[#2563EB]" />
            Đã xuất bản
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            Bản nháp
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* ==================================================================== */}
      {/* HEADER TRANG: Breadcrumb + Tiêu đề + 2 Nút góc phải (STAGGER ITEM 1) */}
      {/* ==================================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0] stagger-item-1">
        <div>
          <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-blue-950">
            PROJECT
          </div>
          <h1 className="text-xl font-bold text-[#0F172A] tracking-tight">
            Tổng quan dự án
          </h1>
        </div>

        {/* Cụm 2 nút góc phải: "Cấu hình dự án" & icon "Xóa" */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('project-config')}
            className="px-3.5 py-2 rounded-lg bg-white border border-[#E2E8F0] hover:bg-slate-50 text-xs font-semibold text-[#0F172A] transition-all shadow-2xs flex items-center gap-1.5 cursor-pointer"
          >
            <Sliders className="w-3.5 h-3.5 text-slate-500" />
            <span>Cấu hình dự án</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (onDeleteProject) {
                onDeleteProject();
              } else if (showToast) {
                showToast(`Đã gửi yêu cầu xóa dự án "${projectName}"`);
              }
            }}
            title="Xóa dự án"
            className="px-3 py-2 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Xóa</span>
          </button>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* HÀNG 1: THẺ HỒ SƠ & CHỈ SỐ NHANH CỦA DỰ ÁN (STAGGER ITEM 2)          */}
      {/* ==================================================================== */}
      <div className="dex-glass-card rounded-[22px] shadow-[0_8px_30px_rgba(37,99,235,0.06)] p-6 transition-all stagger-item-2 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* NỬA TRÁI: HỒ SƠ DỰ ÁN */}
        <div className="flex items-start gap-4 flex-1 min-w-0">
          {/* Avatar vuông bo góc nền xanh nhạt "VF" */}
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-600 text-white font-black text-xl flex items-center justify-center shrink-0 shadow-sm ring-4 ring-blue-100/60">
            VF
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-base font-bold text-[#0F172A] tracking-tight">
                {projectName}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Active
              </span>
            </div>

            <p className="text-xs text-slate-600 mt-1 leading-relaxed line-clamp-2 font-normal">
              Chiến dịch marketing xe điện thông minh VF 7 Plus và hệ sinh thái trạm sạc V-GREEN nội khu.
            </p>

            <div className="text-[11px] text-slate-400 mt-2 font-medium">
              Khởi tạo: 01/10/2026 • Bởi Huyền Trần
            </div>
          </div>
        </div>

        {/* NỬA PHẢI: 3 CỘT CHỈ SỐ NGĂN CÁCH BẰNG KẺ DỌC */}
        <div className="flex items-start divide-x divide-slate-200/70 border-t lg:border-t-0 pt-4 lg:pt-0 shrink-0">
          {/* Chỉ số 1: Bài viết */}
          <div className="px-6 first:pl-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Bài viết
            </div>
            <div className="text-2xl font-bold text-[#0F172A] tabular-nums mt-1">
              12
            </div>
            <div className="text-[11px] text-slate-500 font-medium mt-0.5">
              9 đã đăng, 3 chờ duyệt
            </div>
          </div>

          {/* Chỉ số 2: Media */}
          <div className="px-6">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Media
            </div>
            <div className="text-2xl font-bold text-[#0F172A] tabular-nums mt-1">
              48
            </div>
            <div className="text-[11px] text-slate-500 font-medium mt-0.5">
              120 MB đã dùng / 1 GB
            </div>
          </div>

          {/* Chỉ số 3: Kênh kết nối */}
          <div className="px-6">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Kênh kết nối
            </div>
            <div className="text-2xl font-bold text-[#0F172A] tabular-nums mt-1">
              3
            </div>
            <div className="flex items-center gap-1.5 mt-1.5">
              <SocialBrandBadge name="Facebook" />
              <SocialBrandBadge name="TikTok" />
              <SocialBrandBadge name="Zalo" />
            </div>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* HÀNG 2: PHÍM TẮT TÁC VỤ NHANH (STAGGER ITEM 3 & MICRO-INTERACTIONS)   */}
      {/* ==================================================================== */}
      <div className="stagger-item-3">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 px-0.5">
          PHÍM TẮT TÁC VỤ NHANH
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Card 1: Quản lý bài viết */}
          <div
            onClick={() => onNavigate('posts')}
            className="dex-glass-card hover:border-indigo-300/80 rounded-[20px] p-5 shadow-[0_8px_30px_rgba(37,99,235,0.06)] hover:shadow-[0_14px_36px_rgba(99,102,241,0.18)] cursor-pointer transition-all duration-300 hover:-translate-y-1 group flex items-start gap-4"
          >
            <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-100 text-[#2563EB] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-2xs">
              <FileText className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                  Quản lý bài viết
                </h3>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#2563EB] group-hover:translate-x-1 transition-all duration-300" />
              </div>
              <p className="text-xs text-slate-500 font-normal mt-1 leading-relaxed">
                Tạo, chỉnh sửa và quản lý các bài đăng của dự án.
              </p>
            </div>
          </div>

          {/* Card 2: Quản lý hình ảnh */}
          <div
            onClick={() => onNavigate('media')}
            className="dex-glass-card hover:border-indigo-300/80 rounded-[20px] p-5 shadow-[0_8px_30px_rgba(37,99,235,0.06)] hover:shadow-[0_14px_36px_rgba(99,102,241,0.18)] cursor-pointer transition-all duration-300 hover:-translate-y-1 group flex items-start gap-4"
          >
            <div className="w-11 h-11 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-2xs">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                  Quản lý hình ảnh
                </h3>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#2563EB] group-hover:translate-x-1 transition-all duration-300" />
              </div>
              <p className="text-xs text-slate-500 font-normal mt-1 leading-relaxed">
                Thư viện hình ảnh, video và tạo ảnh với AI.
              </p>
            </div>
          </div>

          {/* Card 3: Cấu hình AI */}
          <div
            onClick={() => onNavigate('ai-config')}
            className="dex-glass-card hover:border-indigo-300/80 rounded-[20px] p-5 shadow-[0_8px_30px_rgba(37,99,235,0.06)] hover:shadow-[0_14px_36px_rgba(99,102,241,0.18)] cursor-pointer transition-all duration-300 hover:-translate-y-1 group flex items-start gap-4"
          >
            <div className="w-11 h-11 rounded-2xl bg-cyan-50 border border-cyan-100 text-cyan-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-2xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                  Cấu hình AI
                </h3>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#2563EB] group-hover:translate-x-1 transition-all duration-300" />
              </div>
              <p className="text-xs text-slate-500 font-normal mt-1 leading-relaxed">
                Thiết lập model AI, giọng văn và prompt theo dự án.
              </p>
            </div>
          </div>

          {/* Card 4: Cấu hình dự án */}
          <div
            onClick={() => onNavigate('project-config')}
            className="dex-glass-card hover:border-indigo-300/80 rounded-[20px] p-5 shadow-[0_8px_30px_rgba(37,99,235,0.06)] hover:shadow-[0_14px_36px_rgba(99,102,241,0.18)] cursor-pointer transition-all duration-300 hover:-translate-y-1 group flex items-start gap-4"
          >
            <div className="w-11 h-11 rounded-2xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-2xs">
              <Sliders className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                  Cấu hình dự án
                </h3>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#2563EB] group-hover:translate-x-1 transition-all duration-300" />
              </div>
              <p className="text-xs text-slate-500 font-normal mt-1 leading-relaxed">
                Quản lý thông tin, kết nối mạng xã hội và logo thương hiệu.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* HÀNG 3: BẢNG "BÀI VIẾT & LỊCH ĐĂNG GẦN ĐÂY CỦA DỰ ÁN" (STAGGER ITEM 4)*/}
      {/* ==================================================================== */}
      <div className="dex-glass-card rounded-[20px] shadow-[0_8px_30px_rgba(37,99,235,0.06)] overflow-hidden stagger-item-4">
        {/* Header bảng kèm nút Tạo bài viết */}
        <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-bold text-[#0F172A]">
              Bài viết &amp; Lịch đăng gần đây của dự án
            </h3>
            <p className="text-xs text-slate-500 font-normal mt-0.5">
              Theo dõi các nội dung mới nhất đã xuất bản hoặc sẵn sàng lên sóng.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCreatePost}
            className="dex-cta text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shrink-0 self-start sm:self-center cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Tạo bài viết</span>
          </button>
        </div>

        {/* Bảng dữ liệu */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4 whitespace-nowrap">TÊN BÀI VIẾT</th>
                <th className="py-3.5 px-4 w-28 whitespace-nowrap">KÊNH</th>
                <th className="py-3.5 px-4 w-28 whitespace-nowrap">LOẠI BÀI</th>
                <th className="py-3.5 px-4 w-36 whitespace-nowrap">TRẠNG THÁI</th>
                <th className="py-3.5 px-4 w-40 whitespace-nowrap">GIỜ ĐĂNG</th>
                <th className="py-3.5 px-4 w-28 text-right whitespace-nowrap">THAO TÁC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {recentPosts.map((post) => (
                <tr
                  key={post.id}
                  onClick={() => onNavigate('posts')}
                  className="hover:bg-blue-50/40 transition-colors cursor-pointer group"
                >
                  {/* Tên bài viết */}
                  <td className="py-3.5 px-4 align-middle">
                    <div className="font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors leading-snug line-clamp-1 max-w-md">
                      {post.title}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                      {post.code}
                    </div>
                  </td>

                  {/* Kênh */}
                  <td className="py-3.5 px-4 align-middle whitespace-nowrap">
                    <SocialBrandBadge name={post.channel} />
                  </td>

                  {/* Loại bài */}
                  <td className="py-3.5 px-4 align-middle whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-700">
                      {post.type}
                    </span>
                  </td>

                  {/* Trạng thái */}
                  <td className="py-3.5 px-4 align-middle whitespace-nowrap">
                    {getStatusBadge(post.status)}
                  </td>

                  {/* Giờ đăng */}
                  <td className="py-3.5 px-4 align-middle whitespace-nowrap text-slate-600 font-medium tabular-nums text-xs">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{post.scheduledTime}</span>
                    </div>
                  </td>

                  {/* Thao tác */}
                  <td className="py-3.5 px-4 align-middle whitespace-nowrap text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('posts');
                      }}
                      className="p-1 rounded-md text-slate-400 hover:text-[#2563EB] hover:bg-blue-50 transition-colors"
                      title="Xem chi tiết"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
