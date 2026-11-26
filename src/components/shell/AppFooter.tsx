import React from 'react';

export const AppFooter: React.FC = () => (
  <footer className="mt-10 border-t border-slate-200 pt-4 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
    <span>DEXAI Marketing OS • Phát triển bởi Vitech Digital v1.1.0</span>
    <span className="flex items-center gap-1.5">
      <span>Tài liệu</span>
      <span className="text-slate-300">•</span>
      <span>Bảo mật</span>
      <span className="text-slate-300">•</span>
      <span>Điều khoản</span>
      <span className="text-slate-300">•</span>
      <span className="inline-flex items-center gap-1 text-emerald-600">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        Hệ thống ổn định
      </span>
    </span>
  </footer>
);
