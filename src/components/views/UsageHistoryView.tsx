import React, { useState } from 'react';
import {
  Coins,
  ArrowUpRight,
  ArrowDownLeft,
  Download,
  Sparkles,
  Zap,
} from 'lucide-react';
import { tokenTransactions } from '../../mock/data';

interface UsageHistoryViewProps {
  tokenBalance: number;
  expiryDate?: string;
  onOpenRechargeModal: () => void;
  showToast?: (msg: string) => void;
}

export const UsageHistoryView: React.FC<UsageHistoryViewProps> = ({
  tokenBalance,
  onOpenRechargeModal,
  showToast,
}) => {
  const [filterType, setFilterType] = useState<'all' | 'cost' | 'recharge'>('all');

  const filtered = tokenTransactions.filter((t) => {
    if (filterType === 'all') return true;
    return t.type === filterType;
  });

  return (
    <div className="space-y-6">
      {/* HEADER: LỊCH SỬ SỬ DỤNG */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h1 className="text-xl font-semibold text-[#0F172A]">
            Lịch sử sử dụng & Quản lý Tokens
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Theo dõi chi tiết số lần gọi mô hình AI và lịch sử nạp/trừ Tokens của toàn bộ tài khoản.
          </p>
        </div>

        {/* Nút nạp Tokens (#2563EB) */}
        <button
          type="button"
          onClick={onOpenRechargeModal}
          className="dex-cta text-xs font-semibold px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 shrink-0"
        >
          <Coins className="w-4 h-4" />
          <span>Nạp thêm Tokens</span>
        </button>
      </div>

      {/* THẺ TỔNG HỢP SỐ DƯ & TIÊU HAO (NỀN #F5F8FD) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Thẻ 1: Số dư khả dụng */}
        <div className="border border-[#E2E8F0] bg-white rounded-xl p-6  hover:bg-[#F8FAFC] transition-all duration-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Số dư Tokens khả dụng
              </span>
              <Coins className="w-4 h-4 text-[#2563EB]" />
            </div>
            <div className="text-3xl font-semibold text-[#0F172A] tabular-nums tracking-tight mt-3">
              {tokenBalance.toLocaleString('vi-VN')}
            </div>
            <span className="text-[11px] text-slate-400 font-semibold tabular-nums mt-1 block">
              Không giới hạn thời gian sử dụng
            </span>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-600 bg-white  px-2.5 py-0.5 rounded-full">
              Đang hoạt động ổn định
            </span>
            <button
              type="button"
              onClick={onOpenRechargeModal}
              className="text-xs font-semibold text-[#2563EB] hover:underline"
            >
              Nạp ngay →
            </button>
          </div>
        </div>

        {/* Thẻ 2: Đã sử dụng tháng này */}
        <div className="border border-[#E2E8F0] bg-white rounded-xl p-6  hover:bg-[#F8FAFC] transition-all duration-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Tiêu hao tháng 11/2026
              </span>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-3xl font-semibold text-[#0F172A] tabular-nums tracking-tight mt-3">
              84,500
            </div>
            <div className="w-full h-2 rounded-full bg-slate-200 mt-3 overflow-hidden">
              <div style={{ width: '84.5%' }} className="h-full rounded-full bg-[#2563EB]" />
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-slate-500 font-semibold tabular-nums">
            <span>Định mức: 100,000</span>
            <span className="text-[#2563EB] font-semibold">84.5%</span>
          </div>
        </div>

        {/* Thẻ 3: Tác vụ AI thực hiện */}
        <div className="border border-[#E2E8F0] bg-white rounded-xl p-6  hover:bg-[#F8FAFC] transition-all duration-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Tổng tác vụ AI đã chạy
              </span>
              <Zap className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-3xl font-semibold text-[#0F172A] tabular-nums tracking-tight mt-3">
              1,422
            </div>
            <span className="text-[11px] text-slate-400 font-semibold mt-1 block">
              Bao gồm sinh bài, phân tích và chatbot
            </span>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-semibold text-slate-600">
            <span>Chi phí TB / tác vụ:</span>
            <span className="text-[#2563EB] tabular-nums">~59 Tokens</span>
          </div>
        </div>
      </div>

      {/* BẢNG LỊCH SỬ CHI TIẾT (NỀN #F5F8FD) */}
      <div className="border border-[#E2E8F0] bg-white rounded-xl dex-card p-6 space-y-4 ">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 p-1 bg-white rounded-xl dex-card border border-[#E2E8F0] ">
            {[
              { id: 'all', label: 'Tất cả giao dịch' },
              { id: 'cost', label: 'Tiêu hao AI' },
              { id: 'recharge', label: 'Nạp Tokens' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterType(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                  filterType === tab.id
                    ? 'dex-button-selected'
                    : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              if (showToast) showToast('Đang xuất sao kê lịch sử Tokens dạng CSV...');
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-600 transition-colors  self-end sm:self-center border border-[#E2E8F0]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Xuất sao kê CSV</span>
          </button>
        </div>

        {/* Danh sách giao dịch */}
        <div className="space-y-2.5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="p-4 bg-white rounded-xl dex-card border border-[#E2E8F0]  hover: transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start sm:items-center gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0  ${
                    item.type === 'recharge'
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'bg-blue-50 text-[#2563EB]'
                  }`}
                >
                  {item.type === 'recharge' ? (
                    <ArrowDownLeft className="w-4 h-4 stroke-[2.5]" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  )}
                </div>

                <div className="min-w-0">
                  <h4 className="text-xs font-semibold text-[#0F172A] truncate leading-snug">
                    {item.title}
                  </h4>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400 font-semibold tabular-nums mt-0.5">
                    <span className="text-[#2563EB] font-semibold">{item.project}</span>
                    <span>•</span>
                    <span>{item.channel}</span>
                    <span>•</span>
                    <span>{item.model}</span>
                    <span>•</span>
                    <span>{item.time}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700">
                  {item.status}
                </span>

                <span
                  className={`text-sm font-semibold tabular-nums ${
                    item.type === 'recharge' ? 'text-emerald-600' : 'text-slate-800'
                  }`}
                >
                  {item.amount > 0 ? `+${item.amount.toLocaleString('vi-VN')}` : item.amount.toLocaleString('vi-VN')} Tokens
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
