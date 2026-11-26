import { useState, type FormEvent } from 'react';
import { Image as ImageIcon, Plus, Save, Trash2, Upload } from 'lucide-react';
import { Modal } from '../common/Modal';
import { SocialBrandBadge } from '../common/SocialBrandIcon';

interface ProjectConfigViewProps {
  projectName: string;
  showToast?: (msg: string) => void;
  onDeleteProject?: () => void;
}

export function ProjectConfigView({ projectName, showToast, onDeleteProject }: ProjectConfigViewProps) {
  const [name, setName] = useState(projectName);
  const [description, setDescription] = useState(
    'Chiến dịch truyền thông xe điện thế hệ mới kết hợp hệ sinh thái đô thị thông minh Vinhomes Grand Park.'
  );
  const [avatarUrl, setAvatarUrl] = useState<string | null>(
    'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=160&q=80'
  );
  const [watermarkUrl, setWatermarkUrl] = useState<string | null>(
    'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=160&q=80'
  );

  // Kênh kết nối riêng cho dự án này (Connectors)
  const [connectors, setConnectors] = useState([
    {
      id: 'conn-1',
      platform: 'Facebook',
      accountName: 'Fanpage VinFast Grand Park Official',
      handle: '@vinfastgrandpark',
      connected: true,
      lastSync: 'Hôm nay - 14:10',
    },
    {
      id: 'conn-2',
      platform: 'TikTok',
      accountName: 'TikTok Shop VF Official',
      handle: '@vinfast_official',
      connected: true,
      lastSync: 'Hôm nay - 12:30',
    },
    {
      id: 'conn-3',
      platform: 'Instagram',
      accountName: 'Instagram @dexai.auto',
      handle: '@dexai.auto',
      connected: true,
      lastSync: 'Hôm qua - 18:00',
    },
    {
      id: 'conn-4',
      platform: 'Zalo',
      accountName: 'Zalo OA VinFast Care',
      handle: 'VinFast Customer Care',
      connected: false,
      lastSync: 'Chưa liên kết',
    },
  ]);


  // Modal Xóa dự án
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Lưu cấu hình chung
  const handleSaveGeneral = (e: FormEvent) => {
    e.preventDefault();
    if (showToast) showToast('Đã lưu thông tin nhận diện dự án thành công!');
  };

  // Toggle kết nối kênh
  const handleToggleConnector = (id: string) => {
    setConnectors((prev) =>
      prev.map((conn) => {
        if (conn.id === id) {
          const next = !conn.connected;
          if (showToast) {
            showToast(next ? `Đã liên kết kênh: ${conn.accountName}` : `Đã tạm ngưng kênh: ${conn.accountName}`);
          }
          return { ...conn, connected: next };
        }
        return conn;
      })
    );
  };


  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Cấu hình chung</h1>
          <p className="mt-1 text-xs text-slate-600">Quản lý thông tin, nhận diện thương hiệu và tài khoản mạng xã hội của {projectName}.</p>
        </div>
        <button
          type="button"
          onClick={() => setIsDeleteModalOpen(true)}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-rose-300 px-3.5 py-2 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          Xóa dự án
        </button>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* CỘT TRÁI (7 CỘT): Thông tin & Nhận diện dự án */}
        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl p-5 dex-card space-y-4">
          <div className="pb-3 border-b border-[#E2E8F0]">
            <h2 className="text-sm font-semibold text-[#0F172A]">
              Thông tin &amp; Nhận diện dự án
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Thiết lập avatar và logo chèn watermark cho hình ảnh xuất bản tự động.
            </p>
          </div>

          <form onSubmit={handleSaveGeneral} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { id: 'project-avatar-upload', title: 'Ảnh đại diện dự án (Avatar)', url: avatarUrl, setUrl: setAvatarUrl, button: 'Tải ảnh lên', hint: 'Khuyến nghị tỉ lệ 1:1', message: 'Đã cập nhật ảnh đại diện dự án' },
                { id: 'project-watermark-upload', title: 'Logo thương hiệu (Watermark)', url: watermarkUrl, setUrl: setWatermarkUrl, button: 'Tải logo lên', hint: 'Định dạng PNG nền trong suốt', message: 'Đã cập nhật logo watermark thương hiệu' },
              ].map(({ id, title, url, setUrl, button, hint, message }) => (
                <div key={id}>
                  <p className="mb-2 font-semibold uppercase tracking-wider text-slate-900">{title}</p>
                  <div className="flex items-center gap-3">
                    <div className="dex-stripes flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                      {url ? <img src={url} alt={title} className="h-full w-full object-cover" /> : <ImageIcon className="h-6 w-6 text-slate-400" />}
                    </div>
                    <div>
                      <label htmlFor={id} className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50">
                        <Upload className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" /> {button}
                      </label>
                      <input id={id} type="file" accept="image/*" className="hidden" onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          setUrl(reader.result as string);
                          showToast?.(message);
                        };
                        reader.readAsDataURL(file);
                      }} />
                      <p className="mt-1 text-[10px] text-slate-400">{hint}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <label htmlFor="project-config-name" className="mb-1.5 block font-semibold uppercase tracking-wider text-slate-900">Tên dự án <span className="text-rose-500">*</span></label>
              <input id="project-config-name" required value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="project-config-description" className="mb-1.5 block font-semibold uppercase tracking-wider text-slate-900">Mô tả dự án</label>
              <textarea id="project-config-description" rows={4} value={description} onChange={(event) => setDescription(event.target.value)} className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <button type="submit" className="dex-cta inline-flex items-center gap-1.5 rounded-lg px-4 py-2 font-semibold">
              <Save className="h-3.5 w-3.5" aria-hidden="true" /> Lưu thay đổi
            </button>
          </form>
        </div>

        <div className="dex-card space-y-4 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Tài khoản mạng xã hội (Connectors)</h2>
              <p className="mt-0.5 text-xs text-slate-500">Các trang Fanpage và tài khoản liên kết riêng cho dự án này.</p>
            </div>
            <button type="button" onClick={() => showToast?.('Chọn nền tảng bên dưới để kết nối.')} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50">
              <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Kết nối
            </button>
          </div>
          <div className="space-y-2.5">
            {connectors.map((conn) => (
              <div key={conn.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex min-w-0 items-center gap-2">
                  <SocialBrandBadge name={conn.platform} />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-900">{conn.accountName}</p>
                    <p className="truncate text-[11px] text-slate-500">{conn.handle} • {conn.lastSync}</p>
                  </div>
                </div>
                <button type="button" onClick={() => handleToggleConnector(conn.id)} className={`shrink-0 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${conn.connected ? 'border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100' : 'bg-slate-200/80 text-slate-600 hover:bg-slate-300'}`}>
                  {conn.connected ? 'Đang nối' : 'Kết nối'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Xác nhận xóa dự án"
        description={`Bạn có chắc chắn muốn xóa vĩnh viễn dự án "${name}" cùng toàn bộ bài viết và lịch đăng không?`}
        maxWidth="md"
      >
        <div className="space-y-4 text-xs">
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 leading-relaxed">
            Hành động này <strong>không thể hoàn tác</strong>. Toàn bộ lịch đăng bài và dữ liệu media liên quan sẽ bị xóa vĩnh viễn khỏi hệ thống DEXAI.
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsDeleteModalOpen(false)}
              className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-medium"
            >
              Hủy bỏ
            </button>
            <button
              type="button"
              onClick={() => {
                setIsDeleteModalOpen(false);
                if (onDeleteProject) onDeleteProject();
                else if (showToast) showToast(`Đã xóa dự án: "${name}"`);
              }}
              className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold shadow-xs"
            >
              Xác nhận xóa
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
