import React, { lazy, Suspense, useState } from 'react';
import { AppSidebar, accountNavItems, projectNavItems } from './components/shell/AppSidebar';
import { AppHeader } from './components/shell/AppHeader';
import { AppFooter } from './components/shell/AppFooter';
import { AuroraBackground } from './components/layout/AuroraBackground';
import { GlobalDashboardView } from './components/views/GlobalDashboardView';
import { ProjectsListView } from './components/views/ProjectsListView';
import { ConnectionsView, initialConnections } from './components/views/ConnectionsView';
import { ProfileView } from './components/views/ProfileView';
import { UsageHistoryView } from './components/views/UsageHistoryView';
import { LoginView } from './components/views/LoginView';
import { MediaView } from './components/views/MediaView';
import { ScheduleView } from './components/views/ScheduleView';
import { ProjectConfigView } from './components/views/ConfigView';
import { AiConfigView } from './components/views/AiConfigView';
import { ProjectOverviewView } from './components/views/ProjectOverviewView';
import { Modal } from './components/common/Modal';
import { VietQRModal } from './components/common/VietQRModal';
import { currentTokens, currentUser as initialUser } from './mock/data';
import { CheckCircle2, Plus } from 'lucide-react';

const PostsView = lazy(() => import('./components/views/PostsView').then(({ PostsView }) => ({ default: PostsView })));
const ChatbotsView = lazy(() => import('./components/views/ChatbotsView').then(({ ChatbotsView }) => ({ default: ChatbotsView })));

export default function App() {
  // TRẠNG THÁI XÁC THỰC (ĐĂNG NHẬP / ĐĂNG XUẤT)
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  // CẤP ĐỘ LÀM VIỆC: 'global' (Cấp 1 - Tất cả dự án) hoặc 'project' (Cấp 2 - Không gian dự án)
  const [level, setLevel] = useState<'global' | 'project'>('global');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [workspaceProjects, setWorkspaceProjects] = useState(['VinFast Grand Park', 'HH M', 'Vitech Digital']);

  // Tab đang chọn ở từng cấp độ
  const [globalNav, setGlobalNav] = useState('dashboard');
  const [projectNav, setProjectNav] = useState('overview');

  // Trạng thái tài khoản & Tokens
  const [currentUser, setCurrentUser] = useState(initialUser);
  const [connections, setConnections] = useState(initialConnections);
  const [tokenBalance, setTokenBalance] = useState(currentTokens.balance);
  const [tokenEmailNotifications, setTokenEmailNotifications] = useState(false);

  // Trạng thái Modals
  const [isCreateProjectModalOpen, setIsCreateProjectModalOpen] = useState(false);
  const [isVietQRModalOpen, setIsVietQRModalOpen] = useState(false);
  const [isDocsModalOpen, setIsDocsModalOpen] = useState(false);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form tạo dự án mới
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectCategory, setNewProjectCategory] = useState('Bán lẻ & Dịch vụ');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Chuyển sang Cấp 2 khi chọn một dự án
  const handleSelectProject = (proj: string | null) => {
    if (!proj || proj === 'all') {
      setLevel('global');
      setSelectedProject(null);
      setGlobalNav('dashboard');
      showToast('Đang ở Trang Dashboard Tổng hợp (Tất cả dự án)');
    } else {
      setLevel('project');
      setSelectedProject(proj);
      setProjectNav('overview');
      showToast(`Đã mở Không gian làm việc: ${proj}`);
    }
  };

  // Quay lại Cấp 1 (Dashboard Tổng hợp)
  const handleBackToDashboard = () => {
    setLevel('global');
    setSelectedProject(null);
    setGlobalNav('dashboard');
    showToast('Đã quay về Trang Dashboard Tổng hợp (Tất cả dự án)');
  };

  const openAccountPage = (page: 'profile' | 'history') => {
    setLevel('global');
    setGlobalNav(page);
    window.scrollTo(0, 0);
  };

  const handleAddTokens = (amount: number) => {
    setTokenBalance((prev) => prev + amount);
    showToast(`Đã cộng ${amount.toLocaleString('vi-VN')} token mô phỏng.`);
  };

  const handleCreateNewProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;

    const createdName = newProjectName.trim();
    if (workspaceProjects.some((project) => project.toLocaleLowerCase('vi-VN') === createdName.toLocaleLowerCase('vi-VN'))) {
      showToast('Đã có dự án trùng tên. Hãy chọn tên khác.');
      return;
    }
    setWorkspaceProjects((previous) => [...previous, createdName]);
    setIsCreateProjectModalOpen(false);
    setNewProjectName('');

    // Sau khi tạo thành công, chuyển sang Cấp 2 của dự án vừa tạo
    handleSelectProject(createdName);
    showToast(`Đã khởi tạo thành công chiến dịch dự án: ${createdName}!`);
  };

  const breadcrumb: string[] =
    level === 'global'
      ? ['DEXAI', globalNav === 'dashboard' ? 'Tổng quan' : accountNavItems.find((n: any) => n.id === globalNav)?.label || '']
      : ['DEXAI', selectedProject || 'Dự án', projectNavItems.find((n: any) => n.id === projectNav)?.label || 'Tổng quan dự án'];

  if (!isAuthenticated) {
    return (
      <div className="relative min-h-screen bg-[#F3F7FF]">
        {/* Toast thông báo nhẹ nhàng */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 bg-[#0D254C] text-white px-4 py-3 rounded-full shadow-lg border border-slate-700 text-xs font-semibold flex items-center gap-2.5 transition-all animate-in fade-in slide-in-from-bottom-2 duration-200"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
        <LoginView
          onLoginSuccess={() => {
            setIsAuthenticated(true);
            showToast('Đăng nhập thành công! Chào mừng trở lại, Huyền Trần.');
          }}
          showToast={showToast}
        />
      </div>
    );
  }

  return (
    <div className="dex-workspace min-h-screen text-[#0F172A] font-sans antialiased selection:bg-blue-100 selection:text-blue-900 flex relative overflow-x-hidden">
      <AuroraBackground />

      {/* Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 bg-[#0F172A] text-white px-4 py-2.5 rounded-lg shadow-lg text-sm flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-2 duration-200"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. KHÓA CỐ ĐỊNH SIDEBAR BÊN TRÁI TOÀN CHIỀU CAO MÀN HÌNH */}
      <div className="hidden md:flex fixed inset-y-0 left-0 z-30 w-[var(--dex-sidebar-width)] h-screen flex-col overflow-hidden">
        <AppSidebar
          level={level}
          selectedProject={selectedProject}
          projects={workspaceProjects}
          onBackToDashboard={handleBackToDashboard}
          onSelectProject={handleSelectProject}
          activeNav={level === 'global' ? globalNav : projectNav}
          setActiveNav={(nav) => {
            if (['dashboard', 'projects', 'chatbots', 'connections', 'profile', 'history'].includes(nav)) {
              if (nav === 'dashboard' && level === 'project') {
                handleBackToDashboard();
                return;
              }
              setLevel('global');
              setGlobalNav(nav);
              return;
            }
            setLevel('project');
            setProjectNav(nav);
          }}
        />
      </div>

      {/* 2. VÙNG NỘI DUNG CHÍNH BÊN PHẢI */}
      <div className="pl-[var(--dex-sidebar-width)] min-h-screen w-full flex flex-col relative z-10">
        <AppHeader
          breadcrumb={breadcrumb}
          tokenBalance={tokenBalance}
          currentUser={currentUser}
          onOpenRechargeModal={() => setIsVietQRModalOpen(true)}
          onOpenProfile={() => openAccountPage('profile')}
          onOpenUsageHistory={() => openAccountPage('history')}
          onSearchClick={() => showToast('Tìm kiếm nhanh (⌘K) sẽ sớm ra mắt')}
          onLogout={() => {
            setIsAuthenticated(false);
            showToast('Bạn đã đăng xuất khỏi hệ thống DEXAI.');
          }}
        />

        <div className="flex-1 bg-transparent">
          <main className="max-w-[1440px] mx-auto px-8 pt-6 pb-14 space-y-6">
            <div
              key={level === 'global' ? `global-${globalNav}` : `project-${selectedProject}-${projectNav}`}
              className="aurora-page-transition"
            >
              {/* ==================================================================== */}
              {/* CẤP 1: TRANG DASHBOARD TỔNG HỢP (KHI Ở TẤT CẢ DỰ ÁN) */}
              {/* ==================================================================== */}
              {level === 'global' && (
                <>
                  {globalNav === 'dashboard' && (
                    <GlobalDashboardView
                      onOpenUsageHistory={() => openAccountPage('history')}
                      onOpenProjectSchedule={(projectName) => {
                        handleSelectProject(projectName);
                        setProjectNav('schedule');
                        window.scrollTo(0, 0);
                      }}
                    />
                  )}

                  {globalNav === 'projects' && (
                    <ProjectsListView
                      onSelectProject={handleSelectProject}
                      onOpenCreateProject={() => setIsCreateProjectModalOpen(true)}
                      showToast={showToast}
                    />
                  )}

                  {globalNav === 'chatbots' && (
                    <Suspense fallback={<p role="status" className="py-8 text-sm text-slate-600">Đang tải AI Chatbots…</p>}>
                      <ChatbotsView showToast={showToast} />
                    </Suspense>
                  )}

                  {globalNav === 'connections' && (
                    <ConnectionsView showToast={showToast} platforms={connections} setPlatforms={setConnections} />
                  )}

                  {globalNav === 'profile' && (
                    <ProfileView
                      currentUser={currentUser}
                      tokenExpiryDate={currentTokens.expiryDate}
                      tokenEmailNotifications={tokenEmailNotifications}
                      onTokenEmailNotificationsChange={setTokenEmailNotifications}
                      onAvatarChange={(avatarUrl) => setCurrentUser((user) => ({ ...user, avatarUrl, updatedAt: new Date().toISOString() }))}
                      onSave={(details) => {
                        if (details.name === currentUser.name && details.phone === currentUser.phone) return;
                        setCurrentUser((user) => ({
                          ...user,
                          ...details,
                          avatarChar: details.name.charAt(0).toLocaleUpperCase('vi-VN'),
                          updatedAt: new Date().toISOString(),
                        }));
                        showToast('Đã cập nhật thông tin hồ sơ cá nhân.');
                      }}
                    />
                  )}

                  {globalNav === 'history' && (
                    <UsageHistoryView
                      tokenBalance={tokenBalance}
                      onOpenRechargeModal={() => setIsVietQRModalOpen(true)}
                      showToast={showToast}
                    />
                  )}
                </>
              )}

              {/* ==================================================================== */}
              {/* CẤP 2: KHÔNG GIAN LÀM VIỆC DỰ ÁN (KHI ĐÃ CHỌN 1 DỰ ÁN CỤ THỂ) */}
              {/* ==================================================================== */}
              {level === 'project' && (
                <>
                  {/* TAB 1: TỔNG QUAN DỰ ÁN (SÁNG THANH THOÁT - ĐÚNG 100% LUỒNG THỰC TẾ) */}
                  {projectNav === 'overview' && (
                    <ProjectOverviewView
                      projectName={selectedProject || 'VinFast Grand Park'}
                      onNavigate={(nav) => setProjectNav(nav)}
                      onOpenCreatePost={() => setProjectNav('posts')}
                      onDeleteProject={() => {
                        handleBackToDashboard();
                        showToast(`Đã xóa dự án ${selectedProject || 'VinFast Grand Park'} thành công.`);
                      }}
                      showToast={showToast}
                    />
                  )}

                  {/* TAB 2: QUẢN LÝ BÀI VIẾT */}
                  {projectNav === 'posts' && (
                    <Suspense fallback={<p role="status" className="py-8 text-sm text-slate-600">Đang tải bài viết…</p>}>
                      <PostsView projectName={selectedProject || 'VinFast Grand Park'} showToast={showToast} />
                    </Suspense>
                  )}

                  {/* TAB 3: QUẢN LÝ HÌNH ẢNH */}
                  {projectNav === 'media' && (
                    <MediaView showToast={showToast} />
                  )}

                  {/* TAB 4: LÊN LỊCH ĐĂNG BÀI */}
                  {projectNav === 'schedule' && (
                    <ScheduleView
                      onOpenCreatePost={() => setProjectNav('posts')}
                      showToast={showToast}
                    />
                  )}

                  {(projectNav === 'config' || projectNav === 'project-config') && (
                    <ProjectConfigView
                      projectName={selectedProject || 'VinFast Grand Park'}
                      showToast={showToast}
                      onDeleteProject={() => {
                        handleBackToDashboard();
                        showToast(`Đã xóa dự án ${selectedProject || 'VinFast Grand Park'} thành công.`);
                      }}
                    />
                  )}
                  {projectNav === 'ai-config' && (
                    <AiConfigView projectName={selectedProject || 'VinFast Grand Park'} showToast={showToast} />
                  )}
                </>
              )}
            </div>
            <AppFooter />
          </main>
        </div>
      </div>

      {/* MODAL: TẠO DỰ ÁN MỚI */}
      <Modal
        isOpen={isCreateProjectModalOpen}
        onClose={() => setIsCreateProjectModalOpen(false)}
        title="Khởi tạo Dự án Marketing mới"
        description="Tạo không gian làm việc độc lập với ngữ cảnh thương hiệu và kênh mạng xã hội riêng"
        maxWidth="md"
      >
        <form onSubmit={handleCreateNewProject} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-[#0D254C] mb-1.5">
              Tên dự án / Thương hiệu *
            </label>
            <input
              type="text"
              required
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              placeholder="VD: Highlands Coffee Campaign, Tesla Vietnam..."
              className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div>
            <label className="block font-bold text-[#0D254C] mb-1.5">
              Ngành nghề / Lĩnh vực hoạt động
            </label>
            <select
              value={newProjectCategory}
              onChange={(e) => setNewProjectCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#2563EB] bg-white font-semibold text-[#0D254C]"
            >
              <option value="Bán lẻ & Dịch vụ">Bán lẻ & Dịch vụ</option>
              <option value="F&B & Ẩm thực">F&B & Ẩm thực</option>
              <option value="Ô tô & Bất động sản">Ô tô & Bất động sản</option>
              <option value="Giải pháp Chuyển đổi số & AI">Giải pháp Chuyển đổi số & AI</option>
              <option value="Thời trang & Mỹ phẩm">Thời trang & Mỹ phẩm</option>
            </select>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setIsCreateProjectModalOpen(false)}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-full"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="dex-cta px-5 py-2 text-xs font-bold rounded-full flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Khởi tạo ngay</span>
            </button>
          </div>
        </form>
      </Modal>

      {/* MODAL: NẠP TOKENS QUA VIETQR THÔNG MINH */}
      <VietQRModal
        isOpen={isVietQRModalOpen}
        balance={tokenBalance}
        onClose={() => setIsVietQRModalOpen(false)}
        onDemoComplete={handleAddTokens}
      />

      {/* MODAL: TÀI LIỆU */}
      <Modal
        isOpen={isDocsModalOpen}
        onClose={() => setIsDocsModalOpen(false)}
        title="Tài liệu hướng dẫn nền tảng DEXAI"
        description="Khám phá các hướng dẫn sử dụng tính năng và tối ưu hóa chuyển đổi"
        maxWidth="md"
      >
        <div className="space-y-3 text-xs">
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-[14px]">
            <div className="font-bold text-[#0D254C]">Kết nối Facebook, TikTok & Zalo OA</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Cách cấp quyền API cho các kênh mạng xã hội.</div>
          </div>
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-[14px]">
            <div className="font-bold text-[#0D254C]">Hướng dẫn cấu hình AI Chatbot chốt đơn 24/7</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Tạo kịch bản tư vấn thông minh cho khách hàng.</div>
          </div>
        </div>
      </Modal>

      {/* MODAL: HỖ TRỢ */}
      <Modal
        isOpen={isSupportModalOpen}
        onClose={() => setIsSupportModalOpen(false)}
        title="Kênh hỗ trợ trực tiếp 24/7"
        description="Đội ngũ kỹ sư Vitech Digital luôn sẵn sàng đồng hành"
        maxWidth="md"
      >
        <div className="space-y-3 text-xs text-[#0D254C]">
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-[14px]">
            <div className="font-bold">Hotline kỹ thuật:</div>
            <div className="text-slate-600 mt-0.5 tabular-nums">1900 8888 (Nhánh 2)</div>
          </div>
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-[14px]">
            <div className="font-bold">Email hỗ trợ đối tác:</div>
            <div className="text-slate-600 mt-0.5">support@dexai.vn</div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
