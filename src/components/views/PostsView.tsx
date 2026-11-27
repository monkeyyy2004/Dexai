import { FilterToolbar, FilterSegments, GlassDropdown, FilterSearch } from '../common/FilterToolbar';
import { PageHeader } from '../common/PageHeader';
import React, { useState } from 'react';
import {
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

  // Bộ lọc đa điều kiện
  const [filterStatus, setFilterStatus] = useState<'all' | 'draft' | 'ready'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');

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
    ...([
      { title: 'Checklist chuẩn bị trước buổi lái thử VF 7', excerpt: 'Gợi ý những tính năng và tình huống nên trải nghiệm trong buổi lái thử.', channel: 'facebook', channelName: 'Facebook', type: 'post', status: 'ready', scheduledTime: 'Ngày mai - 18:30' },
      { title: 'Một vòng quanh Grand Park cùng VF 7', excerpt: 'Kịch bản video ngắn ghi lại hành trình từ khu dân cư đến công viên.', channel: 'tiktok', channelName: 'TikTok', type: 'reel', status: 'draft', scheduledTime: 'Bản nháp' },
      { title: 'Hỏi đáp nhanh về sạc xe điện tại nhà', excerpt: 'Giải đáp các câu hỏi thường gặp về vị trí sạc và cách lên kế hoạch sạc.', channel: 'instagram', channelName: 'Instagram', type: 'story', status: 'ready', scheduledTime: 'Ngày mai - 20:00' },
      { title: 'Gợi ý chăm sóc xe điện trước chuyến đi cuối tuần', excerpt: 'Các bước kiểm tra lốp, pin và thiết bị cần mang theo.', channel: 'facebook', channelName: 'Facebook', type: 'post', status: 'draft', scheduledTime: 'Bản nháp' },
      { title: 'Khám phá khoang nội thất VF 7 trong 30 giây', excerpt: 'Kịch bản quay cận cảnh màn hình, ghế ngồi và khu vực để đồ.', channel: 'tiktok', channelName: 'TikTok', type: 'reel', status: 'ready', scheduledTime: 'Ngày mai - 21:00' },
      { title: 'Bình chọn màu xe yêu thích cùng cộng đồng Grand Park', excerpt: 'Chuỗi story giới thiệu các lựa chọn màu và mời người xem bình chọn.', channel: 'instagram', channelName: 'Instagram', type: 'story', status: 'draft', scheduledTime: 'Bản nháp' },
    ] satisfies Pick<PostItem, 'title' | 'excerpt' | 'channel' | 'channelName' | 'type' | 'status' | 'scheduledTime'>[]).map((post, index): PostItem => ({
      ...post,
      id: `p-${index + 5}`,
      code: `DEX-${String(index + 5).padStart(2, '0')}`,
      views: 0,
      engagement: '0%',
      tokensCost: 0,
    })),
  ]);

  // Xóa bài viết
  const handleDeletePost = (id: string, title: string) => {
    setPosts(posts.filter((p) => p.id !== id));
    if (showToast) showToast(`Đã xóa bài viết: "${title}"`);
  };

  // Lọc danh sách bài viết
  const filteredPosts = posts.filter((post) => {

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

          setIsCreatingPost(false);
          if (showToast) showToast(`Đã tạo thành công bài viết: "${newPost.title}"!`);
        }}
        showToast={showToast}
      />
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Quản lý bài viết" description="Soạn thảo và quản lý bài viết của dự án." actions={<>
          <button type="button" onClick={() => setIsCreatingPost(true)} className="dex-page-primary"><Plus className="h-4 w-4" /> Tạo bài viết</button>
        </>} />

      {/* ==================================================================== */}
      {/* 2. THANH LỌC ĐA ĐIỀU KIỆN (GỌN TRONG 1 THẺ NGANG) */}
      {/* ==================================================================== */}
      <FilterToolbar>
        <FilterSearch value={searchQuery} onChange={setSearchQuery} placeholder="Tìm bài viết theo tên hoặc mã…" />
        <FilterSegments label="Trạng thái bài viết" value={filterStatus} onChange={setFilterStatus} options={[
          { value: 'all', label: `Tất cả (${posts.length})` },
          { value: 'draft', label: `Bản nháp (${posts.filter(post => post.status === 'draft').length})` },
          { value: 'ready', label: `Sẵn sàng đăng (${posts.filter(post => post.status === 'ready').length})` },
        ]} />
        <GlassDropdown label="Loại bài" value={selectedType} onChange={setSelectedType} options={[
          { value: 'all', label: 'Tất cả loại bài' }, { value: 'post', label: 'Bài viết' },
          { value: 'story', label: 'Story' }, { value: 'reel', label: 'Reel' },
        ]} />
        <GlassDropdown label="Nền tảng" value={selectedPlatform} onChange={setSelectedPlatform} options={[
          { value: 'all', label: 'Tất cả nền tảng' }, { value: 'facebook', label: 'Facebook' },
          { value: 'instagram', label: 'Instagram' }, { value: 'tiktok', label: 'TikTok' },
        ]} />
      </FilterToolbar>

      {/* ==================================================================== */}
      {/* 3. BẢNG DỮ LIỆU BÀI VIẾT (6 CỘT CHUẨN) */}
      {/* ==================================================================== */}
      {filteredPosts.length === 0 ? (
        /* Trạng thái trống (Empty State) */
        <div className="dex-dashboard-glass p-12 text-center dex-empty flex flex-col items-center justify-center">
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
        <div className="dex-dashboard-glass overflow-hidden">
          <div role="region" aria-label="Danh sách bài viết" tabIndex={0} className="custom-scrollbar lg:max-h-[clamp(15rem,calc(100dvh-20rem),34rem)] lg:overflow-auto focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-700">
            <table role="table" aria-label="Bài viết" className="posts-table w-full border-separate border-spacing-0 text-left text-xs">
              <thead className="sticky top-0 z-10 shadow-[0_1px_0_#e2e8f0]">
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-slate-500 font-semibold uppercase tracking-wider text-[11px]">
                  <th className="py-3.5 px-4 w-24 whitespace-nowrap">HÌNH ẢNH</th>
                  <th className="py-3.5 px-4 min-w-[280px] whitespace-nowrap">THÔNG TIN BÀI VIẾT</th>
                  <th className="py-3.5 px-4 w-36 whitespace-nowrap">NỀN TẢNG</th>
                  <th className="py-3.5 px-4 w-28 whitespace-nowrap">LOẠI BÀI</th>
                  <th className="py-3.5 px-4 w-32 whitespace-nowrap">TRẠNG THÁI</th>
                  <th className="py-3.5 px-4 w-32 text-right whitespace-nowrap">THAO TÁC</th>
                </tr>
              </thead>
              <tbody role="rowgroup" className="lg:[&>tr+tr>td]:border-t lg:[&>tr+tr>td]:border-slate-100">
                {filteredPosts.map((post) => (
                  <tr role="row" key={post.id} className="hover:bg-slate-50/70 transition-colors group">
                    {/* Cột 1: HÌNH ẢNH */}
                    <td className="py-3.5 px-4 align-middle whitespace-nowrap">
                      <div className="w-16 h-12 rounded-lg overflow-hidden border border-[#E2E8F0] bg-slate-100 shrink-0">
                        <img
                          src={post.image || 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=200&q=80'}
                          alt={post.title}
                          loading="lazy"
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
                      <h3 className="text-xs font-semibold text-[#0F172A] line-clamp-2 lg:line-clamp-1 group-hover:text-[#2563EB] cursor-pointer transition-colors max-w-md">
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
                          aria-label={`Xóa bài viết ${post.code}`}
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
