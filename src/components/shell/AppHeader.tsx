import React, { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, Coins, History, LogOut, Search, User } from 'lucide-react';
import type { UserProfile } from '../../types';

interface AppHeaderProps {
  breadcrumb: string[];
  tokenBalance: number;
  currentUser: UserProfile;
  onOpenRechargeModal: () => void;
  onOpenProfile: () => void;
  onOpenUsageHistory: () => void;
  onLogout: () => void;
  onSearchClick?: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  breadcrumb,
  tokenBalance,
  currentUser,
  onOpenRechargeModal,
  onOpenProfile,
  onOpenUsageHistory,
  onLogout,
  onSearchClick,
}) => {
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const accountMenuId = useId();

  useEffect(() => {
    if (!isAccountOpen) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !accountRef.current?.contains(event.target)) {
        setIsAccountOpen(false);
      }
    };
    document.addEventListener('pointerdown', closeOnOutsidePointer);
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointer);
  }, [isAccountOpen]);

  const selectAccountAction = (action: () => void) => {
    setIsAccountOpen(false);
    triggerRef.current?.focus();
    action();
  };
  const accountItemClass = 'flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700';

  return (
    <header className="dex-workspace-header sticky top-0 z-30 flex h-14 shrink-0 select-none items-center justify-between gap-2 border-b border-white/80 px-3 backdrop-blur-md sm:gap-3 sm:px-6 md:h-[var(--dex-desktop-header-height)] md:px-7">
      {/* 1. Trái: Breadcrumb điều hướng sắc nét */}
      <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-xs font-medium md:text-[13px]">
        {breadcrumb.map((b, i) => {
          const last = i === breadcrumb.length - 1;
          return (
            <React.Fragment key={`${b}-${i}`}>
              {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />}
              <span
                className={`truncate ${
                  last ? 'font-semibold text-slate-800' : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                {b}
              </span>
            </React.Fragment>
          );
        })}
      </nav>

      {/* 2. Giữa: Thanh tìm kiếm dạng viên thuốc */}
      <div className="hidden min-w-10 flex-1 justify-center md:flex">
        <button
          type="button"
          onClick={onSearchClick}
          aria-label="Tìm kiếm chiến dịch, bài viết"
          className="group flex h-10 w-80 max-w-full items-center gap-2 rounded-full border border-white/90 bg-white/90 px-4 text-[13px] text-[#64748B] shadow-2xs backdrop-blur-sm transition-all hover:border-blue-300 hover:bg-white xl:w-96"
        >
          <Search className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-colors group-hover:text-[#2563EB]" />
          <span className="min-w-0 flex-1 truncate text-left font-normal">Tìm kiếm chiến dịch, bài viết...</span>
          <kbd className="hidden h-4.5 items-center rounded-full border border-slate-200/80 bg-slate-50 px-1.5 font-mono text-[10px] font-medium text-slate-400 lg:inline-flex">
            ⌘K
          </kbd>
        </button>
      </div>

      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <div className="flex min-w-0 items-center gap-1.5 rounded-full border border-white/90 bg-white/85 p-1 pl-2 shadow-2xs backdrop-blur-md sm:gap-2.5 sm:pl-3 md:py-1.5 md:pl-3.5 md:pr-1.5">
          <div className="flex min-w-0 items-center gap-1.5">
            <Coins className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
            <span className="truncate whitespace-nowrap text-xs font-bold tabular-nums text-[#0F172A] md:text-[13px]">
              {tokenBalance.toLocaleString('vi-VN')} Tokens
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenRechargeModal}
            className="dex-cta shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold md:px-3.5 md:py-1.5 md:text-xs"
          >
            + Nạp thêm
          </button>
        </div>

        <div
          ref={accountRef}
          className="relative shrink-0"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setIsAccountOpen(false);
          }}
          onKeyDown={(event) => {
            if (event.key !== 'Escape' || !isAccountOpen) return;
            event.stopPropagation();
            setIsAccountOpen(false);
            triggerRef.current?.focus();
          }}
        >
          <button
            ref={triggerRef}
            type="button"
            aria-label={`Tài khoản ${currentUser.name}, ID: ${currentUser.userId}`}
            aria-expanded={isAccountOpen}
            aria-controls={isAccountOpen ? accountMenuId : undefined}
            onClick={() => setIsAccountOpen((open) => !open)}
            className="flex h-9 items-center gap-1.5 rounded-full border border-white bg-white/80 pl-0.5 pr-2 text-left shadow-sm backdrop-blur-md transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:gap-2.5 sm:pl-1.5 sm:pr-3 md:h-11"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#2979FF] to-[#5B57D9] text-xs font-bold text-white md:h-9 md:w-9 md:text-sm" aria-hidden="true">
              {currentUser.avatarUrl ? <img src={currentUser.avatarUrl} alt="" className="h-full w-full object-cover" /> : currentUser.avatarChar}
            </span>
            <span className="hidden max-w-24 leading-tight sm:block lg:max-w-36">
              <span className="block truncate text-xs font-bold text-slate-800 md:text-[13px]">{currentUser.name}</span>
              <span className="block truncate text-[10px] tabular-nums text-slate-500 md:text-[11px]">ID: {currentUser.userId}</span>
            </span>
            <ChevronDown className={`h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform ${isAccountOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
          {isAccountOpen && (
            <div id={accountMenuId} role="group" aria-label="Thao tác tài khoản" className="absolute right-0 top-full z-10 mt-2 w-52 rounded-2xl border border-white bg-white/95 p-1.5 shadow-[0_16px_40px_-10px_rgba(15,23,42,0.18)] backdrop-blur-xl">
              <button type="button" onClick={() => selectAccountAction(onOpenProfile)} className={`${accountItemClass} text-slate-700 hover:bg-blue-50 hover:text-blue-800`}>
                <User className="h-4 w-4" aria-hidden="true" /> Hồ sơ cá nhân
              </button>
              <button type="button" onClick={() => selectAccountAction(onOpenUsageHistory)} className={`${accountItemClass} text-slate-700 hover:bg-blue-50 hover:text-blue-800`}>
                <History className="h-4 w-4" aria-hidden="true" /> Lịch sử Tokens
              </button>
              <div className="my-1 border-t border-slate-100" aria-hidden="true" />
              <button type="button" onClick={() => selectAccountAction(onLogout)} className={`${accountItemClass} text-rose-600 hover:bg-rose-50`}>
                <LogOut className="h-4 w-4" aria-hidden="true" /> Đăng xuất
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

