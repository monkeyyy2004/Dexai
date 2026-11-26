import React, { useState } from 'react';
import {
  ArrowLeft,
  Sparkles,
  Upload,
  Check,
  X,
  ShieldCheck,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  ThumbsUp,
  MoreHorizontal,
  Send,
  Eye,
  Music,
} from 'lucide-react';
import { SocialBrandIcon } from '../common/SocialBrandIcon';
import { loadAiPresets } from '../../lib/aiPresets';

interface CreatePostViewProps {
  projectName: string;
  onBack: () => void;
  onSaveSuccess: (post: any) => void;
  showToast?: (msg: string) => void;
}

export const CreatePostView: React.FC<CreatePostViewProps> = ({
  projectName,
  onBack,
  onSaveSuccess,
  showToast,
}) => {
  // Khối 1: Tên bài viết
  const [postTitle, setPostTitle] = useState('');

  // Khối 2: Loại bài viết
  const [postType, setPostType] = useState<'post' | 'story' | 'reel'>('post');

  // Khối 2: Platforms sẽ đăng (chọn đa kênh)
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['facebook', 'instagram']);

  // Nền tảng đang xem trước ở cột phải
  const [previewPlatform, setPreviewPlatform] = useState<'facebook' | 'instagram' | 'tiktok'>('facebook');

  // Khối 2: Cấu hình AI
  const [aiPresets] = useState(() => loadAiPresets(projectName));
  const [selectedAiConfig, setSelectedAiConfig] = useState(() => (aiPresets.find(preset => preset.isDefault) ?? aiPresets[0])?.id ?? '');
  const activePreset = aiPresets.find(preset => preset.id === selectedAiConfig);

  // Khối 4: Soạn thảo nội dung
  const [postContent, setPostContent] = useState('');
  const [aiPrompt, setAiPrompt] = useState('');
  const [draftBrief, setDraftBrief] = useState('');

  // Khối 5: Media
  const [mediaTab, setMediaTab] = useState<'upload' | 'library'>('upload');
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);

  // Toggle platform
  const togglePlatform = (platform: string) => {
    if (selectedPlatforms.includes(platform)) {
      if (selectedPlatforms.length === 1) {
        if (showToast) showToast('Cần giữ ít nhất 1 nền tảng xuất bản!');
        return;
      }
      const updated = selectedPlatforms.filter((p) => p !== platform);
      setSelectedPlatforms(updated);
      if (!updated.includes(previewPlatform)) {
        setPreviewPlatform(updated[0] as any);
      }
    } else {
      setSelectedPlatforms([...selectedPlatforms, platform]);
      setPreviewPlatform(platform as any);
    }
  };

  const prepareBrief = () => {
    if (!activePreset || !aiPrompt.trim()) return;
    setDraftBrief([
      'Dự án: ' + projectName,
      'Mô hình: ' + activePreset.model,
      'Giọng văn: ' + (activePreset.tone || 'Theo hướng dẫn'),
      'Kênh: ' + selectedPlatforms.join(', '),
      'Hướng dẫn: ' + activePreset.prompt,
      'Yêu cầu: ' + aiPrompt.trim(),
    ].join('\n'));
  };

  // Lưu bài viết
  const handleSave = (status: 'draft' | 'ready') => {
    if (!postTitle.trim()) {
      if (showToast) showToast('Vui lòng nhập Tên bài viết!');
      return;
    }
    if (selectedPlatforms.length === 0) {
      if (showToast) showToast('Vui lòng chọn ít nhất 1 Platform xuất bản!');
      return;
    }

    const newPost = {
      id: `p-${Date.now()}`,
      code: `DEX-${Math.floor(10 + Math.random() * 90)}`,
      title: postTitle,
      aiPresetId: activePreset?.id,
      excerpt: postContent.slice(0, 110) + '...',
      channel: selectedPlatforms[0],
      channels: selectedPlatforms,
      channelName: selectedPlatforms.map((p) => p.toUpperCase()).join(', '),
      type: postType,
      status: status,
      scheduledTime: status === 'ready' ? 'Hôm nay - 20:00' : 'Bản nháp',
      views: 0,
      engagement: '0%',
      tokensCost: 450,
      image: attachedFiles[0] || 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=400&q=80',
    };

    onSaveSuccess(newPost);
  };

  return (
    <div className="space-y-6">
      {/* ==================================================================== */}
      {/* HEADER TRANG */}
      {/* ==================================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="w-8 h-8 rounded-lg bg-white border border-[#E2E8F0] hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-colors shadow-2xs"
            title="Quay lại danh sách bài viết"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
              BÀI VIẾT &gt; TẠO BÀI VIẾT
            </div>
            <h1 className="text-xl font-bold text-[#0F172A] tracking-tight">
              Tạo bài viết &amp; Studio đa kênh
            </h1>
          </div>
        </div>

        {/* 3 nút tác vụ góc phải */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={() => handleSave('draft')}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold text-[#0F172A] bg-white/90 border border-white/90 hover:bg-slate-50 transition-colors shadow-2xs"
          >
            Lưu nháp
          </button>
          <button
            type="button"
            onClick={() => handleSave('ready')}
            className="dex-cta px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Lưu bài viết</span>
          </button>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* BỐ CỤC CHIA ĐÔI: 7 CỘT TRÁI (STUDIO) : 5 CỘT PHẢI (LIVE PREVIEW) */}
      {/* ==================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ================================================================== */}
        {/* CỘT TRÁI (7 CỘT) - AI CONTENT STUDIO */}
        {/* ================================================================== */}
        <div className="lg:col-span-7 space-y-5">
          {/* KHỐI 1: TÊN BÀI VIẾT */}
          <div className="bg-white/85 backdrop-blur-xl border border-white/90 rounded-[20px] p-4.5 shadow-[0_8px_30px_rgba(37,99,235,0.06)]">
            <label className="block text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-2">
              Tên bài viết <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={postTitle}
              onChange={(e) => setPostTitle(e.target.value)}
              placeholder="VD: Ra mắt tính năng sạc pin siêu tốc cho VF 7 Plus..."
              className="w-full px-3.5 py-2.5 bg-white/90 border border-slate-200/90 rounded-xl text-xs text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 font-medium transition-all"
            />
          </div>

          {/* KHỐI 2: ĐIỀU KHIỂN GỌN (LOẠI BÀI | NỀN TẢNG | CẤU HÌNH AI) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
            {/* Loại bài viết */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-3.5 dex-card flex flex-col justify-between h-full">
              <label className="block text-[11px] font-bold text-[#0F172A] uppercase tracking-wider mb-2">
                Loại bài
              </label>
              <div className="flex items-center gap-1">
                {[
                  { id: 'post', label: 'Bài viết' },
                  { id: 'story', label: 'Story' },
                  { id: 'reel', label: 'Reel' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setPostType(t.id as any)}
                    className={`flex-1 py-1.5 px-1.5 rounded-lg text-[11px] font-semibold transition-all text-center ${
                      postType === t.id
                        ? 'dex-button-selected'
                        : 'bg-[#F8FAFC] border border-[#E2E8F0] text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Platform sẽ đăng */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-3.5 dex-card flex flex-col justify-between h-full">
              <label className="block text-[11px] font-bold text-[#0F172A] uppercase tracking-wider mb-2">
                Platform
              </label>
              <div className="flex items-center gap-1.5">
                {[
                  { id: 'facebook', label: 'Facebook' },
                  { id: 'instagram', label: 'Instagram' },
                  { id: 'tiktok', label: 'TikTok' },
                ].map((p) => {
                  const isSelected = selectedPlatforms.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => togglePlatform(p.id)}
                      className={`flex-1 py-1.5 px-1.5 rounded-lg border text-[11px] font-semibold flex items-center justify-center gap-1 transition-all ${
                        isSelected
                          ? 'border-[#2563EB] bg-blue-50/70 text-[#2563EB] ring-1 ring-[#2563EB]/40'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-slate-500 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <SocialBrandIcon name={p.id as any} size={13} className="shrink-0" />
                      <span className="truncate">{p.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cấu hình AI */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-3.5 dex-card flex flex-col justify-between h-full">
              <label className="block text-[11px] font-bold text-[#0F172A] uppercase tracking-wider mb-2">
                Cấu hình AI
              </label>
              <select
                value={selectedAiConfig}
                onChange={(e) => setSelectedAiConfig(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
              >
                {!aiPresets.length && <option value="">Chưa có cấu hình AI</option>}
                {aiPresets.map(preset => <option key={preset.id} value={preset.id}>{preset.model} • {preset.name}</option>)}
              </select>
            </div>
          </div>

          {/* KHỐI 3: QUY TẮC NGHIÊM NGẶT NHẤT (STRICTEST RULES) */}
          <div className="bg-amber-50/60 border border-amber-200/80 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 border border-amber-300/60">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="font-bold text-amber-900 flex items-center gap-2">
                  <span>QUY TẮC NGHIÊM NGẶT NHẤT (STRICTEST RULES)</span>
                </div>
                <div className="text-[11px] text-amber-800/90 font-medium">
                  {selectedPlatforms.includes('tiktok')
                    ? 'TikTok: Video dọc 9:16, tối đa 2.200 ký tự caption, 3-5 hashtag chính'
                    : selectedPlatforms.includes('instagram')
                    ? 'Instagram: Tỉ lệ 1:1 hoặc 4:5, tối đa 30 hashtag, không chèn link trực tiếp'
                    : 'Facebook: Tối đa 63.206 ký tự, hỗ trợ link click trực tiếp và gắn thẻ page'}
                </div>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-100/90 border border-emerald-300 px-2 py-0.5 rounded-full shrink-0">
              <Check className="w-3 h-3 text-emerald-600" />
              <span>Hợp lệ cho tất cả kênh</span>
            </span>
          </div>

          {/* KHỐI 4: SOẠN THẢO VỚI TRỢ LÝ AI */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 dex-card space-y-3">
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-2.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 flex-1 min-w-0 pl-1">
                <Sparkles className="w-4 h-4 text-[#2563EB] shrink-0" />
                <input
                  type="text"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Nhập yêu cầu cho AI (VD: Viết caption hấp dẫn, kêu gọi lái thử...)"
                  className="w-full bg-transparent text-xs text-[#0F172A] placeholder-slate-400 focus:outline-none font-medium"
                />
              </div>

              <button
                type="button"
                disabled={!activePreset || !aiPrompt.trim()}
                onClick={prepareBrief}
                className="dex-cta text-xs font-semibold px-3.5 py-1.5 rounded-lg flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Chuẩn bị yêu cầu AI</span>
              </button>
            </div>

            {draftBrief && (
              <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-3 text-xs text-slate-700" aria-live="polite">
                <p className="font-semibold text-indigo-900">Yêu cầu soạn bài</p>
                <p className="mt-1 text-slate-600">Ứng dụng hiện chưa kết nối dịch vụ sinh bài viết AI.</p>
                <pre className="mt-2 whitespace-pre-wrap break-words font-sans">{draftBrief}</pre>
              </div>
            )}

            {/* Khung nội dung bài viết */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                  Nội dung bài viết
                </label>
                <span className="text-[10px] text-slate-400 font-medium tabular-nums">
                  {postContent.length} / 2.000 ký tự
                </span>
              </div>

              <textarea
                rows={9}
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                placeholder="Nhập nội dung bài viết..."
                className="w-full px-3.5 py-2.5 bg-white border border-[#E2E8F0] rounded-xl text-xs text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] font-normal leading-relaxed resize-y custom-scrollbar"
              />
            </div>
          </div>

          {/* KHỐI 5: QUẢN LÝ MEDIA ĐÍNH KÈM */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 dex-card space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                Hình ảnh &amp; Video ({attachedFiles.length})
              </label>
              <div className="flex items-center gap-1 text-xs">
                <button
                  type="button"
                  onClick={() => setMediaTab('upload')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                    mediaTab === 'upload' ? 'dex-button-selected' : 'text-slate-500 hover:text-[#0F172A]'
                  }`}
                >
                  Tải tệp từ máy
                </button>
                <button
                  type="button"
                  onClick={() => setMediaTab('library')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                    mediaTab === 'library' ? 'dex-button-selected' : 'text-slate-500 hover:text-[#0F172A]'
                  }`}
                >
                  Chọn từ thư viện
                </button>
              </div>
            </div>

            {/* Thumbnail danh sách ảnh đính kèm */}
            <div className="flex flex-wrap items-center gap-3">
              {attachedFiles.map((url, idx) => (
                <div
                  key={idx}
                  className="relative w-20 h-20 rounded-xl overflow-hidden border border-[#E2E8F0] group shadow-2xs"
                >
                  <img src={url} alt="Attached" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setAttachedFiles(attachedFiles.filter((_, i) => i !== idx))}
                    className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 hover:bg-rose-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Xóa ảnh"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}

              {/* Vùng tải thêm */}
              <label className="w-20 h-20 rounded-xl border border-dashed border-slate-300 hover:border-[#2563EB] dex-stripes flex flex-col items-center justify-center text-slate-400 hover:text-[#2563EB] cursor-pointer transition-colors">
                <Upload className="w-4 h-4 mb-1" />
                <span className="text-[10px] font-bold">Thêm ảnh</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const fakeUrl = URL.createObjectURL(file);
                      setAttachedFiles([...attachedFiles, fakeUrl]);
                    }
                  }}
                />
              </label>
            </div>
          </div>
        </div>

        {/* ================================================================== */}
        {/* CỘT PHẢI (5 CỘT) - LIVE SOCIAL PREVIEW DÍNH CỐ ĐỊNH (STICKY TOP-6) */}
        {/* ================================================================== */}
        <div className="lg:col-span-5 sticky top-6">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl dex-card overflow-hidden shadow-md">
            {/* Thanh chọn giao diện xem trước (Facebook / Instagram / TikTok) */}
            <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] p-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-[#0F172A]">Live Social Preview</span>
              </div>

              {/* Tabs chuyển đổi Mockup */}
              <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-[#E2E8F0]">
                {[
                  { id: 'facebook', label: 'Facebook' },
                  { id: 'instagram', label: 'Instagram' },
                  { id: 'tiktok', label: 'TikTok' },
                ].map((p) => {
                  const isActive = previewPlatform === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPreviewPlatform(p.id as any)}
                      className={`px-2 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1 transition-all ${
                        isActive
                          ? 'dex-button-selected'
                          : 'text-slate-500 hover:text-[#0F172A]'
                      }`}
                    >
                      <SocialBrandIcon name={p.id as any} size={11} />
                      <span>{p.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* NỘI DUNG MÔ PHỎNG CHI TIẾT TỪNG MẠNG XÃ HỘI */}
            <div className="p-4 bg-slate-50 max-h-[640px] overflow-y-auto custom-scrollbar">
              {/* ============================================================ */}
              {/* MOCKUP 1: FACEBOOK PREVIEW */}
              {/* ============================================================ */}
              {previewPlatform === 'facebook' && (
                <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm overflow-hidden">
                  {/* Page header */}
                  <div className="p-3.5 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-xs ring-2 ring-blue-100">
                        VF
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0F172A] flex items-center gap-1">
                          <span>VinFast Grand Park</span>
                          <span className="w-3.5 h-3.5 rounded-full bg-[#1877F2] text-white flex items-center justify-center text-[8px] font-bold">
                            ✓
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                          <span>Vừa xong</span>
                          <span>•</span>
                          <span>🌐 Công khai</span>
                        </div>
                      </div>
                    </div>
                    <MoreHorizontal className="w-4 h-4 text-slate-400" />
                  </div>

                  {/* Caption text */}
                  <div className="px-3.5 pb-3 text-xs text-[#0F172A] leading-relaxed whitespace-pre-line font-normal">
                    {postContent || 'Nội dung bài viết sẽ hiển thị ở đây theo thời gian thực...'}
                  </div>

                  {/* Image attachment */}
                  {attachedFiles[0] && (
                    <div className="w-full aspect-[4/3] bg-slate-100 overflow-hidden">
                      <img
                        src={attachedFiles[0]}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Stats & Reactions */}
                  <div className="px-3.5 py-2 border-b border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                    <div className="flex items-center gap-1">
                      <span className="flex -space-x-1">
                        <span className="w-4 h-4 rounded-full bg-[#1877F2] text-white flex items-center justify-center text-[8px]">
                          👍
                        </span>
                        <span className="w-4 h-4 rounded-full bg-rose-500 text-white flex items-center justify-center text-[8px]">
                          ❤️
                        </span>
                      </span>
                      <span className="tabular-nums font-medium pl-1">248</span>
                    </div>
                    <div className="flex items-center gap-2 tabular-nums">
                      <span>42 bình luận</span>
                      <span>•</span>
                      <span>18 lượt chia sẻ</span>
                    </div>
                  </div>

                  {/* Facebook action bar */}
                  <div className="px-2 py-1 flex items-center justify-around text-slate-600 text-xs font-semibold">
                    <button type="button" className="flex items-center gap-1.5 py-1.5 px-3 rounded hover:bg-slate-100 transition-colors">
                      <ThumbsUp className="w-4 h-4" />
                      <span>Thích</span>
                    </button>
                    <button type="button" className="flex items-center gap-1.5 py-1.5 px-3 rounded hover:bg-slate-100 transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      <span>Bình luận</span>
                    </button>
                    <button type="button" className="flex items-center gap-1.5 py-1.5 px-3 rounded hover:bg-slate-100 transition-colors">
                      <Share2 className="w-4 h-4" />
                      <span>Chia sẻ</span>
                    </button>
                  </div>
                </div>
              )}

              {/* ============================================================ */}
              {/* MOCKUP 2: INSTAGRAM PREVIEW */}
              {/* ============================================================ */}
              {previewPlatform === 'instagram' && (
                <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm overflow-hidden">
                  {/* Insta header */}
                  <div className="p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full p-[1.5px] bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600">
                        <div className="w-full h-full rounded-full bg-white p-[1px]">
                          <div className="w-full h-full rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center">
                            VF
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0F172A] leading-tight">vinfast.grandpark</div>
                        <div className="text-[10px] text-slate-400">Đại đô thị Vinhomes Grand Park</div>
                      </div>
                    </div>
                    <MoreHorizontal className="w-4 h-4 text-slate-500" />
                  </div>

                  {/* Insta image */}
                  <div className="w-full aspect-square bg-slate-100 overflow-hidden">
                    <img
                      src={attachedFiles[0] || 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80'}
                      alt="Insta preview"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Insta actions */}
                  <div className="p-3 space-y-2">
                    <div className="flex items-center justify-between text-[#0F172A]">
                      <div className="flex items-center gap-3">
                        <Heart className="w-5 h-5 hover:text-rose-500 cursor-pointer" />
                        <MessageCircle className="w-5 h-5 cursor-pointer" />
                        <Send className="w-5 h-5 cursor-pointer" />
                      </div>
                      <Bookmark className="w-5 h-5 cursor-pointer" />
                    </div>

                    <div className="text-xs font-bold text-[#0F172A] tabular-nums">
                      1.482 lượt thích
                    </div>

                    <div className="text-xs text-[#0F172A] leading-relaxed line-clamp-4 font-normal">
                      <span className="font-bold mr-1.5">vinfast.grandpark</span>
                      {postContent || 'Nội dung bài viết sẽ hiển thị ở đây theo thời gian thực...'}
                    </div>

                    <div className="text-[11px] text-slate-400 cursor-pointer">
                      Xem tất cả 48 bình luận
                    </div>
                    <div className="text-[9px] uppercase tracking-wider text-slate-400">
                      1 GIỜ TRƯỚC
                    </div>
                  </div>
                </div>
              )}

              {/* ============================================================ */}
              {/* MOCKUP 3: TIKTOK PREVIEW */}
              {/* ============================================================ */}
              {previewPlatform === 'tiktok' && (
                <div className="bg-[#0F172A] rounded-2xl border border-slate-800 shadow-xl overflow-hidden text-white relative aspect-[9/16] max-w-[320px] mx-auto flex flex-col justify-between p-3.5">
                  {/* Background media */}
                  <img
                    src={attachedFiles[0] || 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80'}
                    alt="TikTok background"
                    className="absolute inset-0 w-full h-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/90 pointer-events-none" />

                  {/* TikTok Top bar */}
                  <div className="relative z-10 flex items-center justify-between text-xs text-white/80 font-bold">
                    <span>Đang theo dõi</span>
                    <span className="text-white border-b-2 border-white pb-0.5">Dành cho bạn</span>
                    <span className="w-4" />
                  </div>

                  {/* TikTok Sidebar actions & Bottom Content */}
                  <div className="relative z-10 flex items-end justify-between gap-3">
                    {/* Bottom info */}
                    <div className="flex-1 space-y-1.5 text-left">
                      <div className="font-bold text-xs flex items-center gap-1.5">
                        <span>@vinfast.official</span>
                        <span className="px-1 py-0.2 rounded bg-cyan-400 text-black text-[8px] font-black">
                          ✓
                        </span>
                      </div>
                      <p className="text-[11px] text-white/90 leading-tight line-clamp-3">
                        {postContent || 'Nội dung video ngắn viral TikTok...'}
                      </p>
                      <div className="flex items-center gap-1 text-[10px] text-white/75 pt-1">
                        <Music className="w-3 h-3 animate-spin [animation-duration:4s]" />
                        <span className="truncate">Nhạc nền thịnh hành • VinFast Official Audio</span>
                      </div>
                    </div>

                    {/* Right action icons */}
                    <div className="flex flex-col items-center gap-3 shrink-0 text-white">
                      <div className="relative">
                        <div className="w-9 h-9 rounded-full bg-white/20 border-2 border-white overflow-hidden">
                          <img
                            src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=120&q=80"
                            alt="Avatar"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#FE2C55] text-white flex items-center justify-center text-[10px] font-bold">
                          +
                        </span>
                      </div>

                      <div className="flex flex-col items-center">
                        <Heart className="w-6 h-6 fill-rose-500 text-rose-500" />
                        <span className="text-[10px] font-semibold tabular-nums">24.5K</span>
                      </div>

                      <div className="flex flex-col items-center">
                        <MessageCircle className="w-6 h-6" />
                        <span className="text-[10px] font-semibold tabular-nums">842</span>
                      </div>

                      <div className="flex flex-col items-center">
                        <Bookmark className="w-6 h-6" />
                        <span className="text-[10px] font-semibold tabular-nums">1.2K</span>
                      </div>

                      <div className="flex flex-col items-center">
                        <Share2 className="w-6 h-6" />
                        <span className="text-[10px] font-semibold tabular-nums">312</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Chú thích thông minh */}
            <div className="p-3 bg-white border-t border-[#E2E8F0] text-[11px] text-slate-500 flex items-center justify-between">
              <span className="flex items-center gap-1 font-medium">
                <Eye className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Hiển thị khớp 100% tỷ lệ khung hình thực tế</span>
              </span>
              <span className="font-semibold text-[#2563EB]">Real-time Sync</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
