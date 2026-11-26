import React, { useState } from 'react';
import { Search, Plus, ChevronRight } from 'lucide-react';
import { SocialBrandBadge } from '../common/SocialBrandIcon';

interface ProjectsListViewProps {
  onSelectProject: (projectName: string) => void;
  onOpenCreateProject: () => void;
  showToast?: (msg: string) => void;
}

export const ProjectsListView: React.FC<ProjectsListViewProps> = ({
  onSelectProject,
  onOpenCreateProject,
  showToast,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'paused'>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const [projects, setProjects] = useState([
    {
      id: 'proj-01',
      name: 'VinFast Grand Park',
      code: 'VF-GP',
      category: 'Ô tô & Bất động sản',
      description: 'Chiến dịch truyền thông xe điện thông minh VF 7, VF 8 & đặc quyền trạm sạc 360kW cho cư dân đại đô thị.',
      status: 'active',
      statusText: 'Đang hoạt động',
      postsCount: 12,
      scheduledCount: 4,
      connectedChannels: 3,
      channelsList: ['Facebook', 'TikTok', 'Zalo OA'],
      growth: '+28.4%',
      createdAt: '15/10/2026',
      badgeGradient: 'from-blue-600 to-indigo-700',
    },
    {
      id: 'proj-02',
      name: 'HH M',
      code: 'HHM-26',
      category: 'F&B & Bán lẻ',
      description: 'Quảng bá chuỗi cửa hàng đồ uống cao cấp, viral đồ uống mùa lễ hội và thúc đẩy khách hàng đến quán.',
      status: 'active',
      statusText: 'Đang hoạt động',
      postsCount: 8,
      scheduledCount: 2,
      connectedChannels: 2,
      channelsList: ['TikTok', 'Instagram'],
      growth: '+19.2%',
      createdAt: '01/11/2026',
      badgeGradient: 'from-emerald-600 to-teal-700',
    },
    {
      id: 'proj-03',
      name: 'Vitech Digital',
      code: 'VIT-AI',
      category: 'Công nghệ & AI',
      description: 'Xây dựng thương hiệu số B2B, chia sẻ giải pháp tự động hóa Marketing ứng dụng mô hình trí tuệ nhân tạo.',
      status: 'active',
      statusText: 'Đang hoạt động',
      postsCount: 24,
      scheduledCount: 6,
      connectedChannels: 3,
      channelsList: ['Facebook', 'TikTok', 'LinkedIn'],
      growth: '+35.1%',
      createdAt: '10/09/2026',
      badgeGradient: 'from-purple-600 to-indigo-800',
    },
    {
      id: 'proj-04',
      name: 'Highlands Coffee Campaign',
      code: 'HLC-26',
      category: 'F&B & Bán lẻ',
      description: 'Chiến dịch ra mắt bộ sản phẩm Trà Sen Vàng Tết Nguyên Đán trên các kênh mạng xã hội.',
      status: 'paused',
      statusText: 'Tạm dừng',
      postsCount: 6,
      scheduledCount: 0,
      connectedChannels: 2,
      channelsList: ['Facebook', 'Instagram'],
      growth: '+5.4%',
      createdAt: '10/11/2026',
      badgeGradient: 'from-amber-600 to-orange-700',
    },
    {
      id: 'proj-05',
      name: 'Ecopark Grand The Island',
      code: 'ECO-26',
      category: 'Ô tô & Bất động sản',
      description: 'Quảng bá biệt thự đảo sinh thái và tiện ích sống xanh thượng lưu cho giới tinh hoa.',
      status: 'paused',
      statusText: 'Tạm dừng',
      postsCount: 4,
      scheduledCount: 0,
      connectedChannels: 1,
      channelsList: ['Facebook'],
      growth: '+2.1%',
      createdAt: '12/11/2026',
      badgeGradient: 'from-teal-600 to-cyan-700',
    },
    {
      id: 'proj-06',
      name: 'DEXAI Brand Hub',
      code: 'DEX-HQ',
      category: 'Công nghệ & AI',
      description: 'Kênh truyền thông chính thức của nền tảng DEXAI Marketing OS và cập nhật tính năng mới.',
      status: 'active',
      statusText: 'Đang hoạt động',
      postsCount: 19,
      scheduledCount: 5,
      connectedChannels: 4,
      channelsList: ['Facebook', 'TikTok', 'Instagram', 'Zalo OA'],
      growth: '+42.8%',
      createdAt: '01/08/2026',
      badgeGradient: 'from-blue-700 to-blue-950',
    },
  ]);

  const toggleProjectStatus = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const newStatus = p.status === 'active' ? 'paused' : 'active';
          const newStatusText = newStatus === 'active' ? 'Đang hoạt động' : 'Tạm dừng';
          if (showToast) {
            showToast(
              newStatus === 'active'
                ? `Đã kích hoạt lại dự án: ${p.name}`
                : `Đã tạm dừng dự án: ${p.name}`
            );
          }
          return { ...p, status: newStatus, statusText: newStatusText };
        }
        return p;
      })
    );
  };

  const filteredProjects = projects.filter((p) => {
    if (filterStatus !== 'all' && p.status !== filterStatus) return false;
    if (filterCategory !== 'all' && p.category !== filterCategory) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* HEADER: DANH SÁCH DỰ ÁN */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h1 className="text-xl font-semibold text-[#0F172A]">
            Danh sách dự án Marketing
          </h1>
          <p className="mt-1 text-xs font-medium text-slate-800">
            Quản trị toàn bộ các chiến dịch và không gian tiếp thị đa kênh của doanh nghiệp.
          </p>
        </div>

        {/* Nút Tạo dự án mới */}
        <button
          type="button"
          onClick={onOpenCreateProject}
          className="dex-cta text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Tạo dự án mới</span>
        </button>
      </div>

      {/* THANH CÔNG CỤ TÌM KIẾM & BỘ LỌC */}
      <div className="border border-[#E2E8F0] bg-white rounded-xl dex-card p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 ">
        {/* Tab lọc trạng thái */}
        <div className="flex items-center gap-1.5 p-1 bg-white rounded-xl dex-card border border-[#E2E8F0] ">
          {[
            { id: 'all', label: 'Tất cả (6)' },
            { id: 'active', label: 'Đang hoạt động (4)' },
            { id: 'paused', label: 'Tạm dừng (2)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterStatus(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                filterStatus === tab.id
                  ? 'dex-button-selected'
                  : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tìm kiếm & Lọc ngành hàng */}
        <div className="flex items-center gap-2.5 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo tên dự án, mã code hoặc mô tả..."
              className="w-full pl-9 pr-3.5 py-2 text-xs bg-white border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]  text-[#0F172A]"
            />
          </div>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]  font-semibold text-[#0F172A] cursor-pointer"
          >
            <option value="all">Mọi ngành hàng</option>
            <option value="Ô tô & Bất động sản">Ô tô & BĐS</option>
            <option value="F&B & Bán lẻ">F&B & Bán lẻ</option>
            <option value="Công nghệ & AI">Công nghệ & AI</option>
          </select>
        </div>
      </div>

      {/* LƯỚI THẺ DỰ ÁN 3 CỘT (CARD ELEVATION #F5F8FD) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((proj) => (
          <div
            key={proj.id}
            onClick={() => {
              onSelectProject(proj.name);
              if (showToast) showToast(`Mở Không gian làm việc: ${proj.name}`);
            }}
            className="dex-glass-card group rounded-[22px] p-6 shadow-[0_8px_32px_rgba(37,99,235,0.08)] hover:shadow-[0_12px_36px_rgba(37,99,235,0.14)] hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            {/* Header thẻ */}
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${proj.badgeGradient} text-white flex items-center justify-center font-semibold text-xs  tracking-wider shrink-0`}
                  >
                    {proj.code}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition-colors leading-snug">
                      {proj.name}
                    </h3>
                    <span className="text-[11px] font-semibold text-slate-400 mt-0.5 block">
                      {proj.category}
                    </span>
                  </div>
                </div>

                {/* Trạng thái & Toggle */}
                <button
                  type="button"
                  onClick={(e) => toggleProjectStatus(proj.id, e)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold transition-colors ${
                    proj.status === 'active'
                      ? 'bg-white text-emerald-700 '
                      : 'bg-white text-slate-500 '
                  }`}
                  title="Bấm để bật / tạm dừng dự án"
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      proj.status === 'active' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
                    }`}
                  />
                  <span>{proj.statusText}</span>
                </button>
              </div>

              <p className="text-xs text-slate-500 font-medium line-clamp-2 leading-relaxed mt-3">
                {proj.description}
              </p>

              {/* Kênh kết nối dạng brand badge */}
              <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-[#E2E8F0]">
                {proj.channelsList.map((ch) => (
                  <SocialBrandBadge key={ch} name={ch} />
                ))}
              </div>
            </div>

            {/* Footer thẻ: Số liệu & Nút vào không gian dự án */}
            <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
              <div className="text-[11px] font-semibold tabular-nums text-slate-500">
                <span className="font-semibold text-[#0F172A]">{proj.postsCount} bài</span>
                <span className="text-slate-300 mx-1.5">•</span>
                <span className="text-emerald-600 font-semibold">Tăng {proj.growth}</span>
              </div>

              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] group-hover:underline">
                <span>Vào dự án</span>
                <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
