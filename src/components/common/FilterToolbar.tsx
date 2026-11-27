import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';

type Option<T extends string> = { value: T; label: ReactNode };

export function FilterToolbar({ children }: { children: ReactNode }) {
  return (
    <div role="group" aria-label="Bộ lọc và tùy chọn hiển thị" className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 rounded-[22px] border border-white bg-white/80 p-2 shadow-[0_8px_24px_-8px_rgba(37,99,235,0.06)] backdrop-blur-xl">
      {children}
    </div>
  );
}

export function FilterSearch({ value, onChange, placeholder }: { value: string; onChange: (value: string) => void; placeholder: string }) {
  return (
    <label className="flex min-w-0 basis-full items-center gap-2 rounded-full bg-slate-100/70 px-3.5 py-1.5 text-xs focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/30 sm:basis-52 sm:flex-1">
      <Search className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
      <input type="search" aria-label={placeholder} placeholder={placeholder} value={value} onChange={event => onChange(event.target.value)}
        className="w-full min-w-0 bg-transparent text-slate-900 outline-none placeholder:text-slate-500" />
    </label>
  );
}

export function FilterSegments<T extends string>({ label, value, options, onChange }: {
  label: string; value: T; options: readonly Option<T>[]; onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-full bg-slate-100/70 p-1">
      {options.map(option => (
        <button key={option.value} type="button" aria-pressed={value === option.value} onClick={() => onChange(option.value)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 ${value === option.value ? 'bg-white text-[#2563EB] shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function GlassDropdown<T extends string>({ label, value, options, onChange }: {
  label: string; value: T; options: readonly Option<T>[]; onChange: (value: T) => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [alignRight, setAlignRight] = useState(false);
  const selected = options.find(option => option.value === value);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);

  return (
    <div ref={rootRef} className={`relative min-w-0 max-w-full ${open ? 'z-20' : ''}`}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={event => {
        if (!open || event.key !== 'Escape') return;
        event.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
      }}>
      <button ref={triggerRef} type="button" aria-expanded={open} aria-label={`${label}: ${typeof selected?.label === 'string' ? selected.label : value}`}
        onClick={event => {
          setAlignRight(event.currentTarget.getBoundingClientRect().left + 256 > document.documentElement.clientWidth);
          setOpen(!open);
        }}
        className="flex max-w-full items-center gap-2 rounded-full border border-slate-200/60 bg-white/90 px-3.5 py-1.5 text-left text-xs font-medium text-slate-700 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">
        <span className="min-w-0 truncate">{selected?.label ?? label}</span>
        <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      </button>
      {open && (
        <div role="group" aria-label={label} className={`absolute top-full mt-2 max-h-60 w-max min-w-40 max-w-[min(16rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-white bg-white/95 p-1.5 text-xs shadow-[0_12px_32px_rgba(37,99,235,0.12)] backdrop-blur-xl ${alignRight ? 'right-0' : 'left-0'}`}>
          {options.map(option => (
            <button key={option.value} type="button" aria-pressed={value === option.value}
              onClick={() => { onChange(option.value); setOpen(false); triggerRef.current?.focus(); }}
              className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 ${value === option.value ? 'bg-[#F0F5FF] font-semibold text-[#2563EB]' : 'text-slate-700 hover:bg-slate-50'}`}>
              {option.label}{value === option.value && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
