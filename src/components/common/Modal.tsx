import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl';
  layout?: 'split';
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  maxWidth = 'md',
  layout,
}) => {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const trigger = document.activeElement;
    closeButtonRef.current?.focus({ preventScroll: true });
    return () => {
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  const maxWidthClass = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  }[maxWidth];
  const isSplit = layout === 'split';
  const surfaceClass = isSplit
    ? 'max-w-[780px] rounded-[28px] border border-slate-200/80 bg-white shadow-[0_32px_80px_-12px_rgba(15,23,42,0.35)]'
    : `${maxWidthClass} rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl`;
  const closeButton = (
    <button ref={closeButtonRef} type="button" onClick={onClose} aria-label="Đóng cửa sổ" className={`shrink-0 p-1 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${isSplit ? 'absolute right-5 top-5 z-20 grid h-8 w-8 place-items-center rounded-full bg-slate-100/80' : 'rounded-lg'}`}>
      <X className="h-5 w-5" aria-hidden="true" />
    </button>
  );

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-40 flex items-center justify-center p-2 sm:p-4"
    >
      {/* Backdrop */}
      <div
        className={`fixed inset-0 transition-opacity duration-200 ${isSplit ? 'bg-slate-950/50 backdrop-blur-md' : 'bg-slate-900/40 backdrop-blur-sm'}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Surface */}
      <div className={`relative z-10 flex max-h-[calc(100dvh-1rem)] w-full flex-col overflow-hidden modal-bloom sm:max-h-[calc(100dvh-2rem)] ${surfaceClass}`}>
        {isSplit ? (
          <>
            <h3 id={titleId} className="sr-only">{title}</h3>
            {closeButton}
            <div className="min-h-0 overflow-y-auto overscroll-contain">{children}</div>
          </>
        ) : (
          <>
            <div className="flex shrink-0 items-start justify-between gap-3 border-b border-slate-100 bg-slate-50/50 px-4 py-4 sm:px-6">
              <div>
                <h3 id={titleId} className="text-base font-semibold text-slate-900">{title}</h3>
                {description && <p className="mt-0.5 text-xs text-slate-500">{description}</p>}
              </div>
              {closeButton}
            </div>
            <div className="min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6">{children}</div>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
};
