import React, { useState, useRef, useEffect, useLayoutEffect, useCallback, useId } from 'react';
import {
  ArrowUpRight,
  LayoutDashboard,
  FolderKanban,
  FileText,
  Image,
  CalendarClock,
  Bot,
  ChevronsUpDown,
  Share2,
  User,
  History,
  Check,
  Sparkles,
  Sliders,
} from 'lucide-react';

interface AppSidebarProps {
  level: 'global' | 'project';
  selectedProject: string | null;
  projects: string[];
  onBackToDashboard: () => void;
  onSelectProject: (projectName: string) => void;
  activeNav: string;
  setActiveNav: (nav: string) => void;
}

export interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  badge?: string;
}

// ============================================================================
// CẤP 1 (TẤT CẢ DỰ ÁN)
// ============================================================================
export const globalWorkNavItems: NavItem[] = [
  { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
  { id: 'projects', label: 'Danh sách dự án', icon: FolderKanban },
  { id: 'chatbots', label: 'AI Chatbots', icon: Bot, badge: 'BETA' },
];

export const globalAccountNavItems: NavItem[] = [
  { id: 'connections', label: 'Quản lý kết nối', icon: Share2 },
  { id: 'profile', label: 'Hồ sơ cá nhân', icon: User },
  { id: 'history', label: 'Lịch sử sử dụng', icon: History },
];

// ============================================================================
// CẤP 2 (KHI ĐÃ CHỌN DỰ ÁN - ĐÚNG 100% LUỒNG THẬT)
// ============================================================================
// Nhóm 1 - "CÔNG VIỆC":
export const projectWorkNavItems: NavItem[] = [
  { id: 'overview', label: 'Tổng quan dự án', icon: LayoutDashboard },
  { id: 'media', label: 'Quản lý hình ảnh', icon: Image },
  { id: 'posts', label: 'Quản lý bài viết', icon: FileText },
  { id: 'schedule', label: 'Lên lịch đăng bài', icon: CalendarClock },
  { id: 'project-config', label: 'Cấu hình chung', icon: Sliders },
  { id: 'ai-config', label: 'Cấu hình AI', icon: Sparkles },
];

// Nhóm 2 - "CẤU HÌNH":
export const projectAccountNavItems: NavItem[] = [
  { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
  { id: 'chatbots', label: 'AI Chatbots', icon: Bot, badge: 'BETA' },
  { id: 'connections', label: 'Quản lý kết nối', icon: Share2 },
  { id: 'profile', label: 'Hồ sơ cá nhân', icon: User },
  { id: 'history', label: 'Lịch sử sử dụng', icon: History },
];

export const accountNavItems: NavItem[] = [...globalWorkNavItems, ...globalAccountNavItems];
export const projectNavItems: NavItem[] = [...projectWorkNavItems, ...projectAccountNavItems];

export const AppSidebar: React.FC<AppSidebarProps> = ({
  level,
  selectedProject,
  projects,
  onBackToDashboard,
  onSelectProject,
  activeNav,
  setActiveNav,
}) => {
  const [open, setOpen] = useState(false);
  const vitechId = useId();
  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicatorStyle, setIndicatorStyle] = useState<{ top: number; height: number; opacity: number }>({
    top: 0,
    height: 44,
    opacity: 0,
  });
  const [isMounted, setIsMounted] = useState(false);

  const group1Items = level === 'global' ? globalWorkNavItems : projectWorkNavItems;
  const group2Items = level === 'global' ? globalAccountNavItems : projectAccountNavItems;

  const handleItemClick = (id: string) => {
    if (id === 'dashboard' && level === 'project') {
      onBackToDashboard();
      return;
    }
    setActiveNav(id);
  };

  const updateIndicator = useCallback(() => {
    const el = itemRefs.current[activeNav];
    const nav = navRef.current;
    if (el && nav) {
      const navRect = nav.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      setIndicatorStyle({
        top: elRect.top - navRect.top + nav.scrollTop,
        height: elRect.height,
        opacity: 1,
      });
    }
  }, [activeNav]);

  useLayoutEffect(() => {
    updateIndicator();
    const frame = requestAnimationFrame(() => {
      updateIndicator();
      setIsMounted(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [updateIndicator, level]);

  useEffect(() => {
    const handleResize = () => updateIndicator();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [updateIndicator]);

  const renderNavGroup = (title: string, items: NavItem[]) => (
    <div className="shrink-0 space-y-1 [@media(max-height:760px)]:space-y-0.5">
      <div className="pl-4 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-cyan-200/60 select-none [@media(max-height:760px)]:py-1">
        {title}
      </div>
      <div className="space-y-1 [@media(max-height:760px)]:space-y-0.5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activeNav === item.id;
          return (
            <div key={item.id} className="relative">
              <button
                ref={(el) => {
                  itemRefs.current[item.id] = el;
                }}
                type="button"
                onClick={() => handleItemClick(item.id)}
                className={`group relative z-20 w-full py-2.5 px-4 flex items-center justify-between text-[14px] transition-colors duration-200 active:scale-[0.98] [@media(max-height:760px)]:py-1.5 ${
                  active
                    ? 'font-semibold text-[#1D4ED8]'
                    : 'text-white/80 hover:bg-white/10 hover:text-white font-medium rounded-xl mr-2'
                }`}
              >
                <span className="flex items-center gap-3 truncate">
                  <Icon
                    className={`w-[18px] h-[18px] shrink-0 transition-all duration-200 ${
                      active ? 'text-[#1D4ED8] scale-105' : 'text-cyan-200/70 group-hover:text-white group-hover:scale-105'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>

                {item.badge && (
                  <span
                    className={`px-1.5 h-4.5 inline-flex items-center rounded text-[10px] font-bold transition-colors duration-200 ${
                      active
                        ? 'bg-[#2563EB]/15 text-[#1D4ED8] border border-[#2563EB]/30'
                        : 'bg-white/20 text-white border border-white/30'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <aside
      className="relative z-30 flex h-dvh w-full shrink-0 select-none flex-col overflow-hidden bg-gradient-to-b from-[#0F172A] via-[#1E3A8A] to-[#312E81] text-white shadow-2xl"
      aria-label="Điều hướng chính"
    >
      {/* 1. Header Logo */}
      <div className="h-[var(--dex-desktop-header-height)] px-5 flex items-center border-b border-white/10 shrink-0 relative z-10">
        <div className="flex items-center gap-2.5">
          <img
            src="/dexai-logo.webp"
            alt="DEXAI"
            className="h-9 w-auto object-contain brightness-0 invert drop-shadow-sm"
          />
          <span className="shrink-0 rounded-full border border-white/[0.15] bg-white/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-blue-200">v1.1.0</span>
        </div>
      </div>

      {/* 2. Thẻ chọn dự án Dropdown */}
      <div className="p-2.5 pb-1 relative shrink-0 z-20">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="w-full p-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-xs text-white font-medium transition-all shadow-xs flex items-center justify-between gap-2 text-left backdrop-blur-md group"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="relative w-7 h-7 rounded-lg bg-gradient-to-tr from-white/30 to-white/10 text-white flex items-center justify-center font-bold text-xs shrink-0 border border-white/30 shadow-xs">
              {level === 'project' && selectedProject ? (
                selectedProject.charAt(0).toUpperCase()
              ) : (
                <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              )}
              <span className="absolute -bottom-0.5 -right-0.5 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 border border-white" />
              </span>
            </div>

            <div className="min-w-0">
              <div className="text-[9px] uppercase font-bold tracking-wider text-cyan-200/80">
                {level === 'global' ? 'Không gian chung' : 'Dự án đang mở'}
              </div>
              <div className="text-xs font-bold text-white truncate">
                {level === 'project' && selectedProject ? selectedProject : 'Tất cả dự án'}
              </div>
            </div>
          </div>

          <ChevronsUpDown className="w-3.5 h-3.5 text-cyan-200/70 group-hover:text-white shrink-0 transition-colors" />
        </button>

        {open && (
          <div className="absolute left-2.5 right-2.5 top-[60px] bg-[#0A1A3A]/95 border border-white/20 rounded-xl shadow-2xl py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150 backdrop-blur-xl">
            <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-200/70">
              Chuyển đổi dự án
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onBackToDashboard();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between text-xs text-white hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                <span className="font-semibold">Tất cả dự án (Tổng hợp)</span>
              </div>
              {level === 'global' && <Check className="w-3.5 h-3.5 text-emerald-400" />}
            </button>
            <div className="my-1 border-t border-white/10" />
            {projects.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setOpen(false);
                  onSelectProject(p);
                }}
                className="w-full px-3 py-1.5 flex items-center justify-between text-xs text-blue-100 hover:bg-white/10 hover:text-white transition-colors"
              >
                <div className="flex items-center gap-2 truncate">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="truncate font-medium">{p}</span>
                </div>
                {level === 'project' && selectedProject === p && (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3. Phân nhóm Navigation (Active Cutout nối liền sang vùng nội dung, không thanh cuộn) */}
      <nav
        ref={navRef}
        className="no-scrollbar relative z-10 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto overscroll-contain py-1.5 pl-3"
        aria-label="Menu"
      >
        {/* LỚP NỀN TRẮNG KHOÉT CONG TRƯỢT ĐỘC LẬP (SLIDING PILL CUTOUT) */}
        <div
          className="dex-sliding-cutout"
          style={{
            transform: `translateY(${indicatorStyle.top}px)`,
            height: `${indicatorStyle.height}px`,
            opacity: indicatorStyle.opacity,
            transition: isMounted
              ? 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1), height 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease'
              : 'none',
          }}
          aria-hidden="true"
        />

        {/* Nhóm 1 - "CÔNG VIỆC" */}
        {renderNavGroup('CÔNG VIỆC', group1Items)}

        {/* ĐƯỜNG KẺ PHÂN TÁCH MẢNH GIỮA 2 NHÓM */}
        <div className="my-1.5 mr-3 shrink-0 border-t border-white/10 [@media(max-height:760px)]:my-0.5" />

        {/* Nhóm 2 - "CẤU HÌNH" */}
        {renderNavGroup('CẤU HÌNH', group2Items)}
      </nav>

      <footer className="shrink-0 px-3 pb-2.5 pt-1.5">
        <a
          href="https://vitechdigital.vn/"
          target="_blank"
          rel="noopener noreferrer"
          aria-labelledby={`${vitechId}-cta ${vitechId}-name`}
          className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 rounded-xl border border-white/[0.12] bg-white/[0.07] px-2.5 py-2 transition-colors hover:border-orange-200/35 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-200"
        >
          <div className="flex min-w-0 items-center gap-2">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white">
              <span className="relative block h-5 w-5 overflow-hidden">
                <img src="/vitech-logo.png" alt="" width={3730} height={990} className="absolute -left-[11px] top-0 h-5 w-auto max-w-none" />
              </span>
            </span>
            <div className="min-w-0">
              <p className="text-[10px] leading-tight text-indigo-200/90">Phát triển bởi</p>
              <p id={`${vitechId}-name`} className="mt-0.5 text-xs font-semibold leading-tight text-white">VITECH DIGITAL</p>
            </div>
          </div>
          <div className="inline-flex items-center gap-0.5 whitespace-nowrap text-[10px] font-semibold text-orange-100 group-hover:text-white">
            <span id={`${vitechId}-cta`}>Tìm hiểu thêm</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </div>
          <p className="col-span-2 text-[10px] leading-tight text-indigo-50/90">
            Giải pháp chuyển đổi số toàn diện cho doanh nghiệp.
          </p>
        </a>
      </footer>
    </aside>
  );
};
