import React, { useState } from 'react';
import {
  Upload,
  Sparkles,
  Search,
  LayoutGrid,
  List,
  Download,
  Trash2,
  Copy,
  Eye,
  Image as ImageIcon,
  Video,
} from 'lucide-react';
import { Modal } from '../common/Modal';

interface MediaViewProps {
  showToast?: (msg: string) => void;
}

interface MediaItem {
  id: string;
  name: string;
  type: 'image' | 'video';
  source: 'upload' | 'ai' | 'canva';
  url: string;
  size: string;
  resolution: string;
  date: string;
  prompt?: string;
}

export const MediaView: React.FC<MediaViewProps> = ({ showToast }) => {
  // Chế độ xem: Grid hoặc List
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Bộ lọc & Tìm kiếm
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'image' | 'video'>('all');
  const [selectedSource, setSelectedSource] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'size'>('newest');

  // Xem trước & Modal tạo ảnh AI
  const [previewItem, setPreviewItem] = useState<MediaItem | null>(null);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [aiImagePrompt, setAiImagePrompt] = useState('Xe điện VinFast VF 7 Plus màu xanh Midnight trên đường phố hiện đại Sài Gòn, ánh sáng hoàng hôn điện ảnh 8K');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  // Danh sách tệp media
  const [mediaList, setMediaList] = useState<MediaItem[]>([
    {
      id: 'm-1',
      name: 'VinFast-VF7-Plus-Midnight-Blue.jpg',
      type: 'image',
      source: 'upload',
      url: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80',
      size: '3.2 MB',
      resolution: '2400 x 1600',
      date: '24/11/2026',
    },
    {
      id: 'm-2',
      name: 'Tram-Sac-Sieu-Nhanh-360kW-GrandPark.jpg',
      type: 'image',
      source: 'upload',
      url: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=80',
      size: '2.8 MB',
      resolution: '2048 x 1365',
      date: '23/11/2026',
    },
    {
      id: 'm-3',
      name: 'GenAI-Hero-Banner-VF7-Future.webp',
      type: 'image',
      source: 'ai',
      url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
      size: '1.9 MB',
      resolution: '1920 x 1080',
      date: '22/11/2026',
      prompt: 'Xe điện siêu sang chạy trên cung đường tương lai với trạm sạc năng lượng mặt trời',
    },
    {
      id: 'm-4',
      name: 'Video-Review-Noi-That-VF8-Nappa.mp4',
      type: 'video',
      source: 'upload',
      url: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
      size: '28.4 MB',
      resolution: '1080 x 1920 (9:16)',
      date: '21/11/2026',
    },
    {
      id: 'm-5',
      name: 'Khong-Gian-Xanh-Cong-Vien-36ha.jpg',
      type: 'image',
      source: 'canva',
      url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      size: '2.5 MB',
      resolution: '1920 x 1080',
      date: '20/11/2026',
    },
    {
      id: 'm-6',
      name: 'Teaser-Lai-Thu-VF6-Cuoi-Tuan.mp4',
      type: 'video',
      source: 'upload',
      url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
      size: '19.2 MB',
      resolution: '1920 x 1080',
      date: '19/11/2026',
    },
  ]);

  // Xóa media
  const handleDelete = (id: string, name: string) => {
    setMediaList((prev) => prev.filter((m) => m.id !== id));
    if (showToast) showToast(`Đã xóa tệp: "${name}"`);
  };

  // Sinh ảnh bằng AI
  const handleGenerateAiImage = () => {
    if (!aiImagePrompt.trim()) return;
    setIsGeneratingAi(true);
    if (showToast) showToast('AI đang khởi tạo hình ảnh chất lượng cao 8K...');

    setTimeout(() => {
      const newMedia: MediaItem = {
        id: `m-${Date.now()}`,
        name: `GenAI-Image-${Date.now().toString().slice(-4)}.webp`,
        type: 'image',
        source: 'ai',
        url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
        size: '2.1 MB',
        resolution: '2048 x 2048 (1:1)',
        date: 'Vừa xong',
        prompt: aiImagePrompt,
      };

      setMediaList([newMedia, ...mediaList]);
      setIsGeneratingAi(false);
      setIsAiModalOpen(false);
      if (showToast) showToast('Đã tạo ảnh AI thành công và lưu vào thư viện media!');
    }, 1200);
  };

  // Lọc danh sách
  const filteredMedia = mediaList.filter((item) => {
    if (selectedType !== 'all' && item.type !== selectedType) return false;
    if (selectedSource !== 'all' && item.source !== selectedSource) return false;
    if (
      searchQuery.trim() &&
      !item.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !(item.prompt && item.prompt.toLowerCase().includes(searchQuery.toLowerCase()))
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* ==================================================================== */}
      {/* 1. HEADER TRANG: Breadcrumb + Tiêu đề + 2 Nút tác vụ */}
      {/* ==================================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] mb-1">
            MEDIA LIBRARY
          </div>
          <h1 className="text-xl font-semibold text-[#0F172A]">Thư viện Media</h1>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            Quản lý và sử dụng hình ảnh, video trong dự án của bạn.
          </p>
        </div>

        {/* 2 nút góc phải: Tải lên (viền mảnh) & Tạo ảnh với AI (#2563EB) */}
        <div className="flex items-center gap-2.5">
          <label
            htmlFor="media-upload-input"
            className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#E2E8F0] hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors shadow-2xs"
          >
            <Upload className="w-3.5 h-3.5 text-slate-500" />
            <span>Tải lên</span>
          </label>
          <input
            id="media-upload-input"
            type="file"
            multiple
            accept="image/*,video/*"
            className="hidden"
            onChange={(e) => {
              const files = e.target.files;
              if (files && files.length > 0) {
                if (showToast) showToast(`Đã tải lên thành công ${files.length} tệp media!`);
              }
            }}
          />

          <button
            type="button"
            onClick={() => setIsAiModalOpen(true)}
            className="dex-cta inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Tạo ảnh với AI</span>
          </button>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 2. THANH TÌM KIẾM & BỘ LỌC ĐA NĂNG */}
      {/* ==================================================================== */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-3.5 dex-card flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        {/* Tìm kiếm theo câu lệnh AI, tên file */}
        <div className="relative min-w-[260px] flex-1">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kiếm theo câu lệnh AI, tên file..."
            className="w-full pl-8 pr-3 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
          />
        </div>

        {/* Cụm bộ lọc: Tab loại tệp, Nguồn, Khoảng ngày, Sắp xếp, Grid/List */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Tab loại tệp: Tất cả, Hình ảnh, Video */}
          <div className="flex items-center gap-1 bg-[#F8FAFC] border border-[#E2E8F0] p-1 rounded-lg shrink-0">
            {[
              { id: 'all', label: 'Tất cả' },
              { id: 'image', label: 'Hình ảnh' },
              { id: 'video', label: 'Video' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedType(t.id as any)}
                className={`px-2.5 py-0.5 rounded text-xs font-medium transition-all ${
                  selectedType === t.id
                    ? 'bg-white text-[#2563EB] shadow-2xs font-semibold'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Bộ lọc Tất cả nguồn */}
          <select
            value={selectedSource}
            onChange={(e) => setSelectedSource(e.target.value)}
            className="px-2.5 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs text-slate-700 font-medium focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
          >
            <option value="all">Tất cả nguồn</option>
            <option value="upload">Upload thủ công</option>
            <option value="ai">Sinh từ AI</option>
            <option value="canva">Thiết kế Canva</option>
          </select>

          {/* Chọn khoảng ngày (dd/mm/yyyy) */}
          <div className="relative">
            <input
              type="text"
              placeholder="Khoảng ngày (dd/mm/yyyy)"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="px-2.5 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs text-slate-700 placeholder-slate-400 w-40 focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
            />
          </div>

          {/* Sắp xếp: Mới nhất trước */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-2.5 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs text-slate-700 font-medium focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
          >
            <option value="newest">Mới nhất trước</option>
            <option value="oldest">Cũ nhất trước</option>
            <option value="size">Dung lượng lớn nhất</option>
          </select>

          {/* Nút chuyển chế độ xem Lưới / Danh sách (Grid / List) */}
          <div className="flex items-center gap-1 bg-[#F8FAFC] border border-[#E2E8F0] p-1 rounded-lg shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`p-1 rounded transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white text-[#2563EB] shadow-2xs'
                  : 'text-slate-400 hover:text-[#0F172A]'
              }`}
              title="Chế độ xem lưới"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`p-1 rounded transition-colors ${
                viewMode === 'list'
                  ? 'bg-white text-[#2563EB] shadow-2xs'
                  : 'text-slate-400 hover:text-[#0F172A]'
              }`}
              title="Chế độ xem danh sách"
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 3. VÙNG HIỂN THỊ MEDIA (GRID / LIST HOẶC EMPTY STATE) */}
      {/* ==================================================================== */}
      {filteredMedia.length === 0 ? (
        /* Empty State */
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-12 text-center dex-empty flex flex-col items-center justify-center">
          <div className="w-14 h-14 rounded-xl bg-slate-50 border border-[#E2E8F0] flex items-center justify-center text-slate-400 mb-3">
            <ImageIcon className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-semibold text-[#0F172A]">Không tìm thấy media nào</h3>
          <p className="text-xs text-slate-500 max-w-sm mt-1">
            Upload hoặc gen Ảnh/video AI để bắt đầu xây dựng kho tài nguyên truyền thông cho dự án.
          </p>
          <div className="flex items-center gap-2.5 mt-4">
            <button
              type="button"
              onClick={() => setIsAiModalOpen(true)}
              className="dex-cta text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tạo ảnh với AI</span>
            </button>
          </div>
        </div>
      ) : viewMode === 'grid' ? (
        /* CHẾ ĐỘ XEM LƯỚI (GRID) */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredMedia.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden dex-card group flex flex-col justify-between transition-all hover:border-[#2563EB]"
            >
              <div className="relative aspect-square overflow-hidden bg-slate-100">
                <img
                  src={item.url}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Badge loại / nguồn */}
                <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded text-[9px] font-semibold bg-black/60 text-white backdrop-blur-xs flex items-center gap-1">
                  {item.type === 'video' ? <Video className="w-2.5 h-2.5" /> : <ImageIcon className="w-2.5 h-2.5" />}
                  <span className="uppercase">{item.source}</span>
                </span>

                {/* Overlay kính mờ khi hover với 3 nút: Xem trước, Dùng viết bài, Tải về */}
                <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-all duration-200 p-2.5 flex flex-col justify-between">
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(item.id, item.name);
                      }}
                      className="w-6 h-6 rounded-md bg-white/20 hover:bg-rose-600 text-white flex items-center justify-center transition-colors"
                      title="Xóa tệp"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="space-y-1.5 w-full">
                    <button
                      type="button"
                      onClick={() => setPreviewItem(item)}
                      className="w-full py-1.5 px-2 rounded-lg bg-white/95 hover:bg-white text-slate-900 text-[10px] font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs"
                    >
                      <Eye className="w-3 h-3 text-[#2563EB]" />
                      <span>Xem trước</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (showToast) showToast(`Đã đưa hình ảnh "${item.name}" vào trình tạo bài viết!`);
                      }}
                      className="dex-cta w-full py-1.5 px-2 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1.5"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Dùng viết bài</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (showToast) showToast(`Bắt đầu tải tệp "${item.name}"...`);
                      }}
                      className="w-full py-1 px-2 rounded-lg bg-white/20 hover:bg-white/30 text-white text-[10px] font-medium flex items-center justify-center gap-1 transition-all"
                    >
                      <Download className="w-2.5 h-2.5" />
                      <span>Tải về</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Thông tin metadata */}
              <div className="p-2.5">
                <div className="text-xs font-semibold text-[#0F172A] truncate" title={item.name}>
                  {item.name}
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 tabular-nums mt-1">
                  <span>{item.size}</span>
                  <span>{item.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* CHẾ ĐỘ XEM DANH SÁCH (LIST) */
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden dex-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-slate-500 font-semibold uppercase tracking-wider text-[11px]">
                  <th className="py-3.5 px-4 w-16 whitespace-nowrap">PREVIEW</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">TÊN FILE</th>
                  <th className="py-3.5 px-4 w-28 whitespace-nowrap">LOẠI</th>
                  <th className="py-3.5 px-4 w-28 whitespace-nowrap">NGUỒN</th>
                  <th className="py-3.5 px-4 w-28 whitespace-nowrap">KÍCH THƯỚC</th>
                  <th className="py-3.5 px-4 w-28 whitespace-nowrap">DUNG LƯỢNG</th>
                  <th className="py-3.5 px-4 w-28 whitespace-nowrap">NGÀY TẢI</th>
                  <th className="py-3.5 px-4 w-28 text-right whitespace-nowrap">THAO TÁC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMedia.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 align-middle whitespace-nowrap">
                      <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#E2E8F0] bg-slate-100">
                        <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-middle font-medium text-[#0F172A]">
                      <div className="truncate max-w-xs">{item.name}</div>
                      {item.prompt && (
                        <div className="text-[10px] text-slate-400 italic truncate max-w-xs">
                          ✨ "{item.prompt}"
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-4 align-middle whitespace-nowrap capitalize text-slate-600">{item.type}</td>
                    <td className="py-3.5 px-4 align-middle whitespace-nowrap uppercase text-[10px] font-semibold text-[#2563EB]">
                      {item.source}
                    </td>
                    <td className="py-3.5 px-4 align-middle whitespace-nowrap text-slate-500 tabular-nums">{item.resolution}</td>
                    <td className="py-3.5 px-4 align-middle whitespace-nowrap text-slate-500 tabular-nums">{item.size}</td>
                    <td className="py-3.5 px-4 align-middle whitespace-nowrap text-slate-500 tabular-nums">{item.date}</td>
                    <td className="py-3.5 px-4 align-middle whitespace-nowrap text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id, item.name)}
                        className="p-1 rounded text-slate-400 hover:text-rose-600 transition-colors"
                        title="Xóa tệp"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL: TẠO ẢNH VỚI AI */}
      {/* ==================================================================== */}
      <Modal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        title="Tạo hình ảnh quảng cáo bằng AI"
        description="Mô tả ý tưởng hình ảnh bạn muốn tạo. AI sẽ sinh tác phẩm đồ họa 8K phù hợp nhận diện thương hiệu."
        maxWidth="md"
      >
        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-[#0F172A] mb-1.5">
              Câu lệnh mô tả hình ảnh (Prompt) *
            </label>
            <textarea
              rows={4}
              value={aiImagePrompt}
              onChange={(e) => setAiImagePrompt(e.target.value)}
              placeholder="VD: Xe điện VinFast VF 7 Plus màu xanh Midnight trên đường phố hiện đại Sài Gòn..."
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl leading-relaxed text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#0F172A] mb-1.5">Tỷ lệ khung hình</label>
              <select className="w-full px-3 py-2 border border-slate-300 rounded-xl bg-white text-[#0F172A] font-medium">
                <option value="1:1">1:1 (Vuông - Feed Facebook/Instagram)</option>
                <option value="9:16">9:16 (Dọc - Story/TikTok/Reel)</option>
                <option value="16:9">16:9 (Ngang - Website/Banner)</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-[#0F172A] mb-1.5">Phong cách nghệ thuật</label>
              <select className="w-full px-3 py-2 border border-slate-300 rounded-xl bg-white text-[#0F172A] font-medium">
                <option value="photo">Chụp ảnh thực tế (Photorealistic 8K)</option>
                <option value="studio">Chụp Studio sản phẩm cao cấp</option>
                <option value="3d">Đồ họa 3D Render tương lai</option>
              </select>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setIsAiModalOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Hủy
            </button>
            <button
              type="button"
              onClick={handleGenerateAiImage}
              disabled={isGeneratingAi || !aiImagePrompt.trim()}
              className="dex-cta px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isGeneratingAi ? 'AI đang vẽ ảnh...' : 'Bắt đầu tạo ảnh'}</span>
            </button>
          </div>
        </div>
      </Modal>

      {/* ==================================================================== */}
      {/* MODAL: XEM TRƯỚC HÌNH ẢNH / VIDEO */}
      {/* ==================================================================== */}
      {previewItem && (
        <Modal
          isOpen={!!previewItem}
          onClose={() => setPreviewItem(null)}
          title={previewItem.name}
          description={`${previewItem.resolution} • ${previewItem.size} • Đăng ngày ${previewItem.date}`}
          maxWidth="lg"
        >
          <div className="space-y-3">
            <div className="rounded-xl overflow-hidden bg-slate-100 max-h-[500px] flex items-center justify-center border border-[#E2E8F0]">
              <img src={previewItem.url} alt={previewItem.name} className="max-h-[480px] w-auto object-contain" />
            </div>
            {previewItem.prompt && (
              <p className="text-xs text-slate-500 italic p-3 bg-slate-50 rounded-lg border border-slate-200">
                ✨ Câu lệnh AI: "{previewItem.prompt}"
              </p>
            )}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(previewItem.url);
                  if (showToast) showToast('Đã sao chép link ảnh trực tiếp!');
                }}
                className="px-3.5 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Sao chép link</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="rounded-lg bg-slate-100 px-4 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200"
              >
                Đóng
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
