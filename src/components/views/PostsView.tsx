import React, { useState } from 'react';
import {
  Search,
  Plus,
  Trash2,
  FileText,
} from 'lucide-react';
import { SocialBrandBadge } from '../common/SocialBrandIcon';
import { CreatePostView } from './CreatePostView';

interface PostsViewProps {
  projectName: string;
  onOpenCreatePost?: () => void;
  showToast?: (msg: string) => void;
}

export interface PostItem {
  id: string;
  code: string;
  title: string;
  excerpt: string;
  channel: string;
  channels?: string[];
  channelName: string;
  type: 'post' | 'story' | 'reel';
  status: 'draft' | 'ready' | 'published';
  scheduledTime: string;
  views: number;
  engagement: string;
  tokensCost: number;
  image?: string;
}

export const PostsView: React.FC<PostsViewProps> = ({ projectName, showToast }) => {
  // Trạng thái mở màn hình Tạo bài viết
  const [isCreatingPost, setIsCreatingPost] = useState(false);

  // Xem thử trạng thái trống
  const [hasData, setHasData] = useState<boolean>(true);

  // Bộ lọc đa điều kiện
  const [filterStatus, setFilterStatus] = useState<'all' | 'draft' | 'ready'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('updated');

  // Danh sách bài viết mẫu
  const [posts, setPosts] = useState<PostItem[]>([
    {
      id: 'p-1',
      code: 'DEX-01',
      title: 'Top 5 tính năng đột phá trên mẫu xe điện thông minh VF 7 Plus sắp mở bán',
      excerpt: 'Khám phá trải nghiệm lái mượt mà với trợ lý ảo ViVi tiếng Việt đa vùng miền, pin sạc siêu tốc và không gian nội thất da Nappa sang trọng.',
      channel: 'facebook',
      channels: ['facebook', 'instagram'],
      channelName: 'Facebook, Instagram',
      type: 'post',
      status: 'ready',
      scheduledTime: 'Hôm nay - 19:30',
      views: 14820,
      engagement: '8.4%',
      tokensCost: 450,
      image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'p-2',
      code: 'DEX-02',
      title: 'Trải nghiệm trạm sạc siêu nhanh 360kW tại hầm đỗ xe Vincom Grand Park',
      excerpt: 'Sạc đầy 10% lên 70% chỉ trong 20 phút uống cà phê! Xem ngay vị trí chính xác và đặc quyền miễn phí sạc 1 năm cho cư dân.',
      channel: 'tiktok',
      channels: ['tiktok'],
      channelName: 'TikTok Shop',
      type: 'reel',
      status: 'ready',
      scheduledTime: 'Ngày mai - 11:45',
      views: 0,
      engagement: 'Đang xếp lịch',
      tokensCost: 380,
      image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'p-3',
      code: 'DEX-03',
      title: 'Bộ sưu tập hình ảnh không gian sống xanh & xe điện thời thượng tại Grand Park',
      excerpt: 'Lối sống tương lai xanh: Mỗi căn hộ một vị trí đỗ thông minh, sạc ô tô điện ngay tại sảnh với hệ sinh thái Vingroup trọn vẹn.',
      channel: 'instagram',
      channels: ['instagram'],
      channelName: 'Instagram',
      type: 'story',
      status: 'draft',
      scheduledTime: 'Bản nháp',
      views: 9430,
      engagement: '11.2%',
      tokensCost: 520,
      image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'p-4',
      code: 'DEX-04',
      title: 'Hướng dẫn chi tiết thủ tục nhận ưu đãi miễn phí bảo dưỡng xe điện cho cư dân',
      excerpt: 'Toàn bộ quy trình đặt lịch dịch vụ trực tuyến qua ứng dụng VinFast và đặc quyền ưu tiên tại trạm xưởng dịch vụ nội khu.',
      channel: 'facebook',
      channels: ['facebook', 'tiktok'],
      channelName: 'Facebook, TikTok',
      type: 'post',
      status: 'draft',
      scheduledTime: 'Bản nháp',
      views: 0,
      engagement: '0%',
      tokensCost: 320,
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=400&q=80',
    },
  ]);

  // Xóa bài viết
  const handleDeletePost = (id: string, title: string) => {
    setPosts(posts.filter((p) => p.id !== id));
    if (showToast) showToast(`Đã xóa bài viết: "${title}"`);
  };

  // Lọc danh sách bài viết
  const filteredPosts = posts.filter((post) => {
    if (!hasData) return false;

    // Lọc theo trạng thái
    if (filterStatus !== 'all' && post.status !== filterStatus) return false;

    // Lọc theo từ khóa tìm kiếm
    if (
      searchQuery.trim() &&
      !post.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !post.code.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }

    // Lọc theo loại bài
    if (selectedType !== 'all' && post.type !== selectedType) return false;

    // Lọc theo nền tảng
    if (selectedPlatform !== 'all') {
      const match =
        post.channel === selectedPlatform ||
        (post.channels && post.channels.includes(selectedPlatform));
      if (!match) return false;
    }

    return true;
  });

  // Render màn hình Tạo bài viết nếu đang active
  if (isCreatingPost) {
    return (
      <CreatePostView
        projectName={projectName}
        onBack={() => setIsCreatingPost(false)}
        onSaveSuccess={(newPost) => {
          setPosts([newPost, ...posts]);
          setHasData(true);
          setIsCreatingPost(false);
          if (showToast) showToast(`Đã tạo thành công bài viết: "${newPost.title}"!`);
        }}
        showToast={showToast}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* ==================================================================== */}
      {/* 1. HEADER TRANG: Breadcrumb + Tiêu đề + Nút + Tạo bài viết */}
      {/* ==================================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] mb-1">
            BÀI VIẾT
          </div>
          <h1 className="text-xl font-semibold text-[#0F172A]">Quản lý bài viết</h1>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            Soạn thảo, quản lý và lưu trữ bài viết chuẩn bị cho việc lên lịch xuất bản.
          </p>
        </div>

        {/* Nút chính "+ Tạo bài viết" (#2563EB) & Nút gạt xem thử */}
        <div className="flex items-center gap-3">
          {/* Nút gạt xem thử trạng thái */}
          <div className="bg-slate-100 p-1 rounded-full border border-[#E2E8F0] flex items-center">
            <button
              type="button"
              onClick={() => {
                setHasData(true);
                if (showToast) showToast('Đang xem: Đã có dữ liệu bài viết');
              }}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                hasData ? 'bg-white text-[#2563EB] shadow-2xs' : 'text-slate-500 hover:text-[#0F172A]'
              }`}
            >
              Có dữ liệu
            </button>
            <button
              type="button"
              onClick={() => {
                setHasData(false);
                if (showToast) showToast('Đang xem: Chưa có bài viết (Trạng thái trống)');
              }}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                !hasData ? 'bg-white text-[#2563EB] shadow-2xs' : 'text-slate-500 hover:text-[#0F172A]'
              }`}
            >
              Trạng thái trống
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsCreatingPost(true)}
            className="dex-cta text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Tạo bài viết</span>
          </button>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 2. THANH LỌC ĐA ĐIỀU KIỆN (GỌN TRONG 1 THẺ NGANG) */}
      {/* ==================================================================== */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-3.5 dex-card flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        {/* Tab trạng thái bên trái: Tất cả, Bản nháp, Sẵn sàng đăng */}
        <div className="flex items-center gap-1.5 bg-[#F8FAFC] border border-[#E2E8F0] p-1 rounded-lg shrink-0">
          {[
            { id: 'all', label: 'Tất cả', count: posts.length },
            { id: 'draft', label: 'Bản nháp', count: posts.filter((p) => p.status === 'draft').length },
            { id: 'ready', label: 'Sẵn sàng đăng', count: posts.filter((p) => p.status === 'ready').length },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterStatus(tab.id as any)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 ${
                filterStatus === tab.id
                  ? 'bg-white text-[#2563EB] shadow-2xs font-semibold'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full tabular-nums ${
                  filterStatus === tab.id ? 'bg-blue-50 text-[#2563EB]' : 'bg-slate-200/70 text-slate-500'
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Bộ lọc bên phải: Search, Loại bài, Nền tảng, Sắp xếp */}
        <div className="flex flex-wrap items-center gap-2.5 flex-1 justify-start lg:justify-end">
          {/* Ô tìm kiếm */}
          <div className="relative min-w-[200px] flex-1 sm:flex-initial">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm bài viết (không dấu)..."
              className="w-full pl-8 pr-3 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
            />
          </div>

          {/* Dropdown Tất cả loại bài */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-2.5 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs text-slate-700 font-medium focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
          >
            <option value="all">Tất cả loại bài</option>
            <option value="post">Bài viết</option>
            <option value="story">Story</option>
            <option value="reel">Reel</option>
          </select>

          {/* Dropdown Tất cả nền tảng */}
          <select
            value={selectedPlatform}
            onChange={(e) => setSelectedPlatform(e.target.value)}
            className="px-2.5 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs text-slate-700 font-medium focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
          >
            <option value="all">Tất cả nền tảng</option>
            <option value="facebook">Facebook</option>
            <option value="instagram">Instagram</option>
            <option value="tiktok">TikTok</option>
          </select>

          {/* Dropdown Sắp xếp */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-2.5 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs text-slate-700 font-medium focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
          >
            <option value="updated">Mới cập nhật</option>
            <option value="views">Lượt xem nhiều nhất</option>
            <option value="title">Tên A-Z</option>
          </select>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 3. BẢNG DỮ LIỆU BÀI VIẾT (6 CỘT CHUẨN) */}
      {/* ==================================================================== */}
      {!hasData || filteredPosts.length === 0 ? (
        /* Trạng thái trống (Empty State) */
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-12 text-center dex-empty flex flex-col items-center justify-center">
          <div className="w-14 h-14 rounded-xl bg-slate-50 border border-[#E2E8F0] flex items-center justify-center text-slate-400 mb-3">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-semibold text-[#0F172A]">Chưa có bài viết nào</h3>
          <p className="text-xs text-slate-500 max-w-sm mt-1">
            Tạo bài viết đầu tiên để bắt đầu lưu trữ nội dung và chuẩn bị kế hoạch xuất bản đa kênh.
          </p>
          <button
            type="button"
            onClick={() => setIsCreatingPost(true)}
            className="dex-cta mt-4 text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Tạo bài viết ngay</span>
          </button>
        </div>
      ) : (
        /* Bảng 6 cột */
        <div className="dex-glass-card rounded-[20px] overflow-hidden shadow-[0_8px_30px_rgba(37,99,235,0.06)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-slate-500 font-semibold uppercase tracking-wider text-[11px]">
                  <th className="py-3.5 px-4 w-24 whitespace-nowrap">HÌNH ẢNH</th>
                  <th className="py-3.5 px-4 min-w-[280px] whitespace-nowrap">THÔNG TIN BÀI VIẾT</th>
                  <th className="py-3.5 px-4 w-36 whitespace-nowrap">NỀN TẢNG</th>
                  <th className="py-3.5 px-4 w-28 whitespace-nowrap">LOẠI BÀI</th>
                  <th className="py-3.5 px-4 w-32 whitespace-nowrap">TRẠNG THÁI</th>
                  <th className="py-3.5 px-4 w-32 text-right whitespace-nowrap">THAO TÁC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPosts.map((post) => (
                  <tr key={post.id} className="hover:bg-slate-50/70 transition-colors group">
                    {/* Cột 1: HÌNH ẢNH */}
                    <td className="py-3.5 px-4 align-middle whitespace-nowrap">
                      <div className="w-16 h-12 rounded-lg overflow-hidden border border-[#E2E8F0] bg-slate-100 shrink-0">
                        <img
                          src={post.image || 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=200&q=80'}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </td>

                    {/* Cột 2: THÔNG TIN BÀI VIẾT */}
                    <td className="py-3.5 px-4 align-middle min-w-[280px]">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[10px] font-bold text-[#2563EB] tabular-nums tracking-wider">
                          {post.code}
                        </span>
                        <span className="text-slate-300">•</span>
                        <span className="text-[11px] text-slate-400 tabular-nums">
                          {post.scheduledTime}
                        </span>
                      </div>
                      <h3 className="text-xs font-semibold text-[#0F172A] line-clamp-1 group-hover:text-[#2563EB] cursor-pointer transition-colors max-w-md">
                        {post.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5 max-w-md">
                        {post.excerpt}
                      </p>
                    </td>

                    {/* Cột 3: NỀN TẢNG (ICON LOGO CHUẨN) */}
                    <td className="py-3.5 px-4 align-middle whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        {post.channels ? (
                          post.channels.map((ch) => <SocialBrandBadge key={ch} name={ch} />)
                        ) : (
                          <SocialBrandBadge name={post.channel} />
                        )}
                      </div>
                    </td>

                    {/* Cột 4: LOẠI BÀI */}
                    <td className="py-3.5 px-4 align-middle whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-[#F8FAFC] border border-[#E2E8F0] text-slate-700 capitalize">
                        {post.type === 'post' && 'Bài viết'}
                        {post.type === 'story' && 'Story 24h'}
                        {post.type === 'reel' && 'Reel Video'}
                      </span>
                    </td>

                    {/* Cột 5: TRẠNG THÁI */}
                    <td className="py-3.5 px-4 align-middle whitespace-nowrap">
                      {post.status === 'ready' ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>Sẵn sàng đăng</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                          <span>Bản nháp</span>
                        </span>
                      )}
                    </td>

                    {/* Cột 6: THAO TÁC (Sửa, Lên lịch, Xóa) */}
                    <td className="py-3.5 px-4 align-middle whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            if (showToast) showToast(`Chỉnh sửa bài viết: "${post.title}"`);
                          }}
                          className="px-2 py-1 rounded text-slate-600 hover:text-[#2563EB] hover:bg-blue-50 transition-colors font-medium text-xs"
                          title="Sửa nội dung"
                        >
                          Sửa
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (showToast) showToast(`Đã đưa bài viết "${post.code}" vào hàng đợi Lên lịch!`);
                          }}
                          className="px-2 py-1 rounded text-[#2563EB] hover:bg-blue-50 transition-colors font-medium text-xs"
                          title="Lên lịch xuất bản"
                        >
                          Lên lịch
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePost(post.id, post.title)}
                          className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Xóa bài viết"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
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
