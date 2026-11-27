import React, { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, Coins, History, LogOut, Menu, Plus, User } from 'lucide-react';
import type { UserProfile } from '../../types';

interface AppHeaderProps {
  breadcrumb: string[];
  tokenBalance: number;
  currentUser: UserProfile;
  isMobileNavOpen: boolean;
  onOpenMobileNav: () => void;
  onOpenRechargeModal: () => void;
  onOpenProfile: () => void;
  onOpenUsageHistory: () => void;
  onLogout: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  breadcrumb,
  tokenBalance,
  currentUser,
  isMobileNavOpen,
  onOpenMobileNav,
  onOpenRechargeModal,
  onOpenProfile,
  onOpenUsageHistory,
  onLogout,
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
    <header className="dex-workspace-header sticky top-0 z-30 flex h-[var(--dex-header-height)] shrink-0 select-none items-center justify-between gap-2 border-b border-white/80 px-3 backdrop-blur-md sm:gap-3 sm:px-6 md:px-7">
      {/* 1. Trái: Breadcrumb điều hướng sắc nét */}
      <div className="flex min-w-0 items-center gap-2">
        <button type="button" onClick={onOpenMobileNav} aria-label="Mở menu" aria-haspopup="dialog" aria-controls="mobile-navigation" aria-expanded={isMobileNavOpen}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white bg-white/80 text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 md:hidden">
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-xs font-medium md:text-[13px]">
        {breadcrumb.map((b, i) => {
          const last = i === breadcrumb.length - 1;
          return (
            <React.Fragment key={`${b}-${i}`}>
              {i > 0 && <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-slate-300 md:block" />}
              <span
                className={`truncate ${
                  last ? 'font-semibold text-slate-800' : 'hidden text-slate-500 md:block'
                }`}
              >
                {b}
              </span>
            </React.Fragment>
          );
        })}
        </nav>
      </div>

      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <div className="flex min-w-0 items-center gap-1.5 rounded-full border border-white/90 bg-white/85 p-1 pl-2 shadow-2xs backdrop-blur-md sm:gap-2.5 sm:pl-3 md:py-1.5 md:pl-3.5 md:pr-1.5">
          <div className="flex min-w-0 items-center gap-1.5">
            <Coins className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
            <span className="truncate whitespace-nowrap text-xs font-bold tabular-nums text-[#0F172A] md:text-[13px]">
              {tokenBalance.toLocaleString('vi-VN')}<span className="sr-only sm:not-sr-only"> Tokens</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenRechargeModal}
            aria-label="Nạp thêm Tokens"
            className="dex-cta inline-flex h-7 w-7 shrink-0 items-center justify-center whitespace-nowrap rounded-full text-[11px] font-semibold sm:h-auto sm:w-auto sm:px-2.5 sm:py-1 md:px-3.5 md:py-1.5 md:text-xs"
          >
            <Plus className="h-4 w-4 sm:hidden" aria-hidden="true" /><span className="hidden sm:inline">+ Nạp thêm</span>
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

