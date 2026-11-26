import { useState } from 'react';
import { ArrowRight, Check, CreditCard, QrCode, Sparkles, Zap } from 'lucide-react';
import { Modal } from './Modal';

const tokenPackages = [
  { id: 'starter', name: 'Starter', baseTokens: 10_000, bonusTokens: 0, price: 20_000 },
  { id: 'creator', name: 'Creator', baseTokens: 25_000, bonusTokens: 5_000, price: 50_000 },
  { id: 'growth', name: 'Growth', baseTokens: 50_000, bonusTokens: 22_000, price: 100_000 },
  { id: 'pro', name: 'Pro Studio', baseTokens: 100_000, bonusTokens: 75_000, price: 200_000, tag: 'Phổ biến nhất' },
  { id: 'agency', name: 'Agency Scale', baseTokens: 250_000, bonusTokens: 275_000, price: 500_000, tag: 'Tối ưu chi phí' },
] as const;

const paymentMethods = [
  { id: 'vietqr', label: 'VietQR 24/7', icon: QrCode },
  { id: 'card', label: 'Thẻ Visa/MC', icon: CreditCard },
] as const;

const numberFormat = new Intl.NumberFormat('vi-VN');
const unitCostFormat = new Intl.NumberFormat('vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const primaryButton = 'dex-cta flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold';

interface VietQRModalProps {
  isOpen: boolean;
  balance: number;
  onClose: () => void;
  onDemoComplete: (tokens: number) => void;
}

export function VietQRModal({ isOpen, ...dialogProps }: VietQRModalProps) {
  return isOpen ? <TokenRechargeDialog {...dialogProps} /> : null;
}

function TokenRechargeDialog({ balance, onClose, onDemoComplete }: Omit<VietQRModalProps, 'isOpen'>) {
  const [selected, setSelected] = useState<(typeof tokenPackages)[number]>(tokenPackages[3]);
  const [method, setMethod] = useState<(typeof paymentMethods)[number]>(paymentMethods[0]);
  const [reviewing, setReviewing] = useState(false);
  const selectedTotal = selected.baseTokens + selected.bonusTokens;
  const MethodIcon = method.icon;

  const confirmDemo = () => {
    onDemoComplete(selectedTotal);
    onClose();
  };

  return (
    <Modal isOpen onClose={onClose} title="Nạp Credits & Tokens" layout="split">
      <div className="grid grid-cols-1 md:grid-cols-12">
        <section className="min-w-0 bg-white p-6 sm:p-7 md:col-span-7" aria-labelledby="token-amount-heading">
          <div className="mb-5 flex items-center gap-3 pr-8 md:pr-0">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#2979FF] to-[#5B57D9] text-white shadow-md shadow-blue-500/20">
              <Zap className="h-5 w-5 fill-current" aria-hidden="true" />
            </span>
            <div>
              <h2 id="token-amount-heading" className="text-[19px] font-bold tracking-tight text-slate-900">Nạp Credits &amp; Tokens</h2>
              <p className="mt-1 text-xs text-slate-600">Thời hạn sử dụng 60 ngày kể từ lúc nạp</p>
            </div>
          </div>

          <fieldset className="space-y-2.5">
            <legend className="sr-only">Chọn mức nạp</legend>
            {tokenPackages.map((pkg) => {
              const total = pkg.baseTokens + pkg.bonusTokens;
              const isSelected = selected.id === pkg.id;
              return (
                <label key={pkg.id} className="block cursor-pointer">
                  <input
                    type="radio"
                    name="token-package"
                    value={pkg.id}
                    checked={isSelected}
                    onChange={() => {
                      setSelected(pkg);
                      setReviewing(false);
                    }}
                    className="peer sr-only"
                  />
                  <span className="relative flex items-center justify-between gap-2 rounded-2xl border border-slate-200/75 bg-white px-3 py-3 text-slate-900 transition-colors hover:border-slate-300 hover:bg-slate-50/70 peer-checked:border-[#2979FF] peer-checked:bg-[#F5F8FF] peer-checked:shadow-[0_4px_20px_-4px_rgba(41,121,255,0.2)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-700 sm:px-4">
                    {isSelected && <span className="absolute bottom-3 left-0 top-3 w-1 rounded-r-full bg-gradient-to-b from-[#2979FF] to-[#5B57D9]" aria-hidden="true" />}
                    <span className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
                      <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${isSelected ? 'bg-gradient-to-r from-[#2979FF] to-[#5B57D9] text-white' : 'border-2 border-slate-300'}`} aria-hidden="true">
                        {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                          <span className="whitespace-nowrap text-[15px] font-bold tabular-nums">{numberFormat.format(total)} Tokens</span>
                          {pkg.bonusTokens > 0 && <span className="rounded-full bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-800">+{Math.round(pkg.bonusTokens / pkg.baseTokens * 100)}%</span>}
                          {'tag' in pkg && <span className="hidden rounded-full border border-indigo-100 bg-indigo-50 px-1.5 py-0.5 text-[10px] font-medium text-indigo-800 sm:inline-block">{pkg.tag}</span>}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-slate-600">Gói {pkg.name} · {unitCostFormat.format(pkg.price / total)}đ / token</span>
                      </span>
                    </span>
                    <span className={`shrink-0 whitespace-nowrap text-sm font-bold tabular-nums ${isSelected ? 'text-blue-700' : 'text-slate-800'}`}>{numberFormat.format(pkg.price)}đ</span>
                  </span>
                </label>
              );
            })}
          </fieldset>
        </section>

        <section className="flex min-w-0 flex-col justify-between gap-5 border-t border-slate-200/70 bg-gradient-to-b from-[#F6F9FF] via-[#F1F5FF] to-[#EBF1FF] p-6 sm:p-7 md:col-span-5 md:border-l md:border-t-0" aria-label="Thông tin thanh toán">
          <div className="space-y-4">
            <h3 className="pr-8 text-xs font-bold uppercase tracking-wider text-slate-600">Chi tiết thanh toán</h3>
            <div className="rounded-2xl border border-white bg-white/95 p-4 shadow-sm">
              <dl className="space-y-2 text-xs" aria-live="polite">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                  <dt className="text-slate-600">Số dư hiện tại</dt>
                  <dd className="font-medium tabular-nums text-slate-900">{numberFormat.format(balance)} Tokens</dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                  <dt className="text-slate-600">Token cơ bản</dt>
                  <dd className="font-medium tabular-nums text-slate-900">+{numberFormat.format(selected.baseTokens)}</dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-emerald-800">
                  <dt className="flex items-center gap-1.5 font-medium"><Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Tặng thêm ưu đãi</dt>
                  <dd className="font-bold tabular-nums">+{numberFormat.format(selected.bonusTokens)}</dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 border-t border-dashed border-slate-300 pt-2.5">
                  <dt className="font-medium text-slate-700">Tổng sau nạp</dt>
                  <dd className="text-base font-extrabold tabular-nums text-blue-700">{numberFormat.format(balance + selectedTotal)} <span className="text-xs">Tokens</span></dd>
                </div>
              </dl>
            </div>

            {reviewing ? (
              <div className="space-y-2 rounded-xl border border-blue-100 bg-white/80 p-3 text-xs leading-relaxed text-slate-700" role="status">
                <p className="flex items-center gap-2 font-semibold text-slate-900">
                  <MethodIcon className="h-4 w-4 text-blue-700" aria-hidden="true" /> Nạp thử qua {method.label}
                </p>
                <p>Xác nhận sẽ cộng token thử vào phiên hiện tại, không thu tiền.</p>
              </div>
            ) : (
              <fieldset>
                <legend className="mb-2 text-xs font-semibold text-slate-900">Hình thức thanh toán</legend>
                <div className="grid grid-cols-2 gap-2">
                  {paymentMethods.map((option) => (
                    <label key={option.id} className="cursor-pointer">
                      <input
                        type="radio"
                        name="token-payment-method"
                        value={option.id}
                        checked={method.id === option.id}
                        onChange={() => setMethod(option)}
                        className="peer sr-only"
                      />
                      <span className="flex h-full items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-1.5 py-2 text-center text-[11px] font-semibold text-slate-700 hover:border-blue-300 peer-checked:border-blue-600 peer-checked:bg-blue-50 peer-checked:text-blue-800 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-700">
                        <option.icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {option.label}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
          </div>

          <div className="space-y-2.5 border-t border-indigo-100 pt-4">
            <p className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 text-xs text-slate-600" aria-live="polite">
              Thành tiền <strong className="text-xl font-extrabold tabular-nums text-slate-900">{numberFormat.format(selected.price)} VNĐ</strong>
            </p>
            <button type="button" onClick={reviewing ? confirmDemo : () => setReviewing(true)} className={primaryButton}>
              {reviewing ? 'Xác nhận nạp thử' : 'Tiếp tục thanh toán'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            {reviewing && <button type="button" onClick={() => setReviewing(false)} className="w-full rounded-lg py-1.5 text-xs font-semibold text-blue-800 hover:bg-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">Quay lại</button>}
          </div>
        </section>
      </div>
    </Modal>
  );
}
