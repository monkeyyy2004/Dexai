import { useId, useState } from 'react';
import type { PointerEvent } from 'react';
import { TrendingUp } from 'lucide-react';
import { dashboardAnalytics } from '../../mock/dashboardAnalytics';

type DailyActivity = { day: string; published: number; aiCreated: number };

const dayMilliseconds = 86_400_000;
const dayFormat = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit' });
const number = new Intl.NumberFormat('vi-VN');
const percent = new Intl.NumberFormat('en', { style: 'percent', maximumFractionDigits: 1 });
const glassCard = 'min-w-0 rounded-[28px] border border-white bg-white/[0.85] p-4 shadow-[0_12px_36px_-12px_rgba(37,99,235,0.08)] backdrop-blur-xl sm:p-6';
const series = [
  { key: 'published', label: 'Bài đã xuất bản', color: '#2979FF' },
  { key: 'aiCreated', label: 'Bài AI khởi tạo mới', color: '#7C3AED' },
] as const;

// Limit each tangent to adjacent slopes so the curve cannot overshoot daily values.
function smoothPath(values: number[]) {
  const slopes = values.slice(1).map((value, index) => value - values[index]);
  const tangents = values.map((_, index) => {
    const left = slopes[index - 1] ?? slopes[index];
    const right = slopes[index] ?? left;
    return left * right > 0 ? 2 * left * right / (left + right) : 0;
  });
  return values.slice(1).reduce((path, value, index) => (
    `${path} C ${index + 1 / 3},${values[index] + tangents[index] / 3} ${index + 2 / 3},${value - tangents[index + 1] / 3} ${index + 1},${value}`
  ), `M 0,${values[0]}`);
}

function GrowthChart({ history, hasData }: { history: DailyActivity[]; hasData: boolean }) {
  const gradientId = useId();
  const [period, setPeriod] = useState<7 | 30>(7);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const days = history.slice(-period);
  const previousWeek = history.slice(-14, -7).reduce((total, day) => total + day.published, 0);
  const currentWeek = history.slice(-7).reduce((total, day) => total + day.published, 0);
  const growth = previousWeek > 0 ? (currentWeek - previousWeek) / previousWeek : null;
  const step = Math.max(5, Math.ceil(Math.max(...days.flatMap(day => [day.published, day.aiCreated])) / 20) * 5);
  const max = step * 4;
  const lastIndex = days.length - 1;
  const y = (value: number) => 100 - value / max * 100;
  const active = activeIndex === null ? undefined : days[activeIndex];
  const position = (activeIndex ?? 0) / lastIndex * 100;
  const tickIndexes = [0, Math.round(lastIndex / 3), Math.round(lastIndex * 2 / 3), lastIndex];
  const selectPoint = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const index = Math.round((event.clientX - rect.left) / rect.width * lastIndex);
    setActiveIndex(Math.max(0, Math.min(lastIndex, index)));
  };

  return (
    <section className={`${glassCard} lg:col-span-7`} aria-labelledby="dashboard-growth-title">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="dashboard-growth-title" className="text-base font-bold text-slate-900">Tăng trưởng nội dung &amp; Xuất bản</h2>
          {growth !== null && (
            <p className={`mt-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${growth >= 0 ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}`}>
              <TrendingUp className={`h-3 w-3 ${growth < 0 ? '-scale-y-100' : ''}`} aria-hidden="true" />
              {growth > 0 ? '+' : ''}{percent.format(growth)} so với tuần trước
            </p>
          )}
        </div>
        <div role="group" aria-label="Khoảng thời gian biểu đồ" className="inline-flex rounded-full border border-slate-200/70 bg-slate-100/75 p-1">
          {([7, 30] as const).map(value => (
            <button key={value} type="button" aria-pressed={period === value} onClick={() => { setPeriod(value); setActiveIndex(null); }}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 ${period === value ? 'bg-white text-blue-800 shadow-sm' : 'text-slate-600 hover:text-blue-800'}`}>
              {value} ngày
            </button>
          ))}
        </div>
      </header>

      {hasData ? (
        <div className="mt-4 grid h-[220px] grid-cols-[2rem_minmax(0,1fr)] grid-rows-[minmax(0,1fr)_1.5rem] pr-2">
          <div className="relative text-right text-[11px] tabular-nums text-slate-500" aria-hidden="true">
            {[max, step * 3, step * 2, step, 0].map(value => (
              <span key={value} className="absolute right-2 -translate-y-1/2" style={{ top: `${y(value)}%` }}>{number.format(value)}</span>
            ))}
          </div>
          <div
            className="relative touch-pan-y rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
            tabIndex={0}
            role="group"
            aria-label="Số bài theo ngày. Dùng phím mũi tên trái và phải để xem từng ngày."
            onPointerMove={event => { if (event.pointerType !== 'touch') selectPoint(event); }}
            onPointerDown={selectPoint}
            onPointerLeave={event => { if (event.pointerType !== 'touch') setActiveIndex(null); }}
            onFocus={() => setActiveIndex(index => index ?? lastIndex)}
            onBlur={() => setActiveIndex(null)}
            onKeyDown={event => {
              if (event.key === 'Escape') { setActiveIndex(null); return; }
              if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
              event.preventDefault();
              const offset = event.key === 'ArrowLeft' ? -1 : 1;
              setActiveIndex(index => Math.max(0, Math.min(lastIndex, (index ?? lastIndex) + offset)));
            }}
          >
            <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${lastIndex} 100`} preserveAspectRatio="none">
              <defs>
                <linearGradient id={gradientId} x1="0" x2="0.15" y1="0" y2="1">
                  <stop offset="0%" stopColor="#2979FF" stopOpacity={0.24} />
                  <stop offset="100%" stopColor="#5B57D9" stopOpacity={0} />
                </linearGradient>
              </defs>
              {Array.from({ length: 5 }, (_, index) => index * 25).map(tick => (
                <line key={tick} x1={0} x2={lastIndex} y1={tick} y2={tick} stroke="#F1F5F9" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
              ))}
              {series.map(({ key, color }) => {
                const path = smoothPath(days.map(day => y(day[key])));
                return (
                  <g key={key}>
                    {key === 'published' && <path d={`${path} L ${lastIndex},100 L 0,100 Z`} fill={`url(#${gradientId})`} />}
                    <path d={path} fill="none" stroke={color} strokeWidth={key === 'published' ? 2.5 : 1.5}
                      strokeDasharray={key === 'aiCreated' ? '4 4' : undefined} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  </g>
                );
              })}
            </svg>
            {active && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute inset-y-0 border-l border-dashed border-blue-300" style={{ left: `${position}%` }} />
                {series.map(({ key, color }) => (
                  <span key={key} className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_8px_rgba(41,121,255,0.45)]"
                    style={{ backgroundColor: color, left: `${position}%`, top: `${y(active[key])}%` }} />
                ))}
                <div className="absolute top-2 z-10 w-44 max-w-full rounded-2xl border border-white bg-white/90 px-3 py-2 text-xs shadow-[0_10px_28px_rgba(37,99,235,0.15)] backdrop-blur-xl"
                  style={{ left: `clamp(0px, calc(${position}% + ${position > 50 ? '-11.5rem' : '0.5rem'}), max(0px, 100% - 11rem))` }}>
                  <p className="font-semibold text-slate-900">{active.day}</p>
                  <dl className="mt-1.5 space-y-1">
                    {series.map(({ key, label, color }) => (
                      <div key={key} className="flex items-center justify-between gap-3">
                        <dt className="flex items-center gap-1.5 text-slate-600"><span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />{label}</dt>
                        <dd className="font-bold tabular-nums text-slate-900">{number.format(active[key])}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            )}
            <span aria-live="polite" className="sr-only">
              {active && `${active.day}. Bài đã xuất bản ${active.published}. Bài AI khởi tạo mới ${active.aiCreated}.`}
            </span>
          </div>
          <div className="relative col-start-2 mt-2 text-[11px] tabular-nums text-slate-500" aria-hidden="true">
            {tickIndexes.map(index => (
              <span key={index} className={`absolute whitespace-nowrap ${index === 0 ? '' : index === lastIndex ? '-translate-x-full' : '-translate-x-1/2'}`}
                style={{ left: `${index / lastIndex * 100}%` }}>{days[index].day}</span>
            ))}
          </div>
        </div>
      ) : (
        <p className="mt-4 grid h-[220px] place-items-center rounded-2xl bg-slate-50/80 text-sm text-slate-600">Chưa có dữ liệu xuất bản cho dự án này.</p>
      )}

      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-3 text-xs font-medium text-slate-600">
        {series.map(({ key, color, label }) => (
          <li key={key} className="flex items-center gap-2">
            <span className={`w-4 border-t-2 ${key === 'aiCreated' ? 'border-dashed' : ''}`} style={{ borderColor: color }} aria-hidden="true" />{label}
          </li>
        ))}
      </ul>
    </section>
  );
}

function donutSector(start: number, sweep: number) {
  const outer = 78;
  const inner = 58;
  const padding = Math.min(4, sweep / 3) / 2;
  const from = start + padding;
  const to = start + sweep - padding;
  const corner = Math.min(8, (to - from) * Math.PI / 180 * inner / 3);
  const outerInset = corner / outer * 180 / Math.PI;
  const innerInset = corner / inner * 180 / Math.PI;
  const point = (radius: number, angle: number) => {
    const radians = angle * Math.PI / 180;
    return `${88 + Math.cos(radians) * radius},${88 + Math.sin(radians) * radius}`;
  };
  const arc = to - from > 180 ? 1 : 0;
  return [
    `M ${point(outer, from + outerInset)} A ${outer},${outer} 0 ${arc} 1 ${point(outer, to - outerInset)}`,
    `Q ${point(outer, to)} ${point(outer - corner, to)} L ${point(inner + corner, to)}`,
    `Q ${point(inner, to)} ${point(inner, to - innerInset)} A ${inner},${inner} 0 ${arc} 0 ${point(inner, from + innerInset)}`,
    `Q ${point(inner, from)} ${point(inner + corner, from)} L ${point(outer - corner, from)}`,
    `Q ${point(outer, from)} ${point(outer, from + outerInset)} Z`,
  ].join(' ');
}

function PublicationDonut({ project, published, pending, failed }: { project: string; published: number; pending: number; failed: number }) {
  const gradientId = useId();
  const total = published + pending + failed;
  const statuses = [
    { label: 'Đã đăng', count: published, color: '#2979FF', fill: `url(#${gradientId})` },
    { label: 'Đang chờ lịch', count: pending, color: '#38BDF8', fill: '#38BDF8' },
    { label: 'Lỗi đăng bài', count: failed, color: '#F59E0B', fill: '#F59E0B' },
  ];

  return (
    <section className={`${glassCard} flex flex-col justify-between lg:col-span-5`} aria-labelledby="dashboard-donut-title">
      <header>
        <h2 id="dashboard-donut-title" className="text-base font-bold text-slate-900">Tỷ lệ xuất bản thành công</h2>
        <p className="mt-1 text-xs text-slate-600">{project ? `Tổng hợp các kênh của ${project}` : 'Tổng hợp trên tất cả kênh kết nối'}</p>
      </header>
      <div className="relative mx-auto my-2 grid h-44 w-44 place-items-center">
        <svg viewBox="0 0 176 176" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#2979FF" />
              <stop offset="100%" stopColor="#5B57D9" />
            </linearGradient>
          </defs>
          {total === 0 && <circle cx="88" cy="88" r="68" stroke="#E2E8F0" strokeWidth="20" fill="none" />}
          {statuses.map(({ label, count, fill }, index) => {
            if (!count) return null;
            if (count === total) return <circle key={label} cx="88" cy="88" r="68" stroke={fill} strokeWidth="20" fill="none" />;
            const preceding = statuses.slice(0, index).reduce((sum, status) => sum + status.count, 0);
            return <path key={label} d={donutSector(preceding / total * 360 - 90, count / total * 360)} fill={fill} />;
          })}
        </svg>
        <div className="relative text-center">
          <p className="text-2xl font-extrabold tabular-nums text-slate-900">{total ? percent.format(published / total) : '—'}</p>
          <p className="text-[11px] text-slate-600">Tỷ lệ đạt chuẩn</p>
        </div>
      </div>
      <dl className="divide-y divide-slate-100 border-t border-slate-100">
        {statuses.map(({ label, count, color }) => (
          <div key={label} className="grid grid-cols-[minmax(0,1fr)_auto_3.5rem] items-center gap-3 py-2 text-xs">
            <dt className="flex items-center gap-2 font-medium text-slate-700"><span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />{label}</dt>
            <dd className="font-semibold tabular-nums text-slate-900">{number.format(count)}</dd>
            <dd className="text-right tabular-nums text-slate-500">{total ? percent.format(count / total) : '—'}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function DashboardAnalytics({ project, published, pending, now }: { project: string; published: number; pending: number; now: number }) {
  const snapshots = Object.entries(dashboardAnalytics)
    .filter(([name]) => !project || name === project)
    .map(([, snapshot]) => snapshot);
  const history = Array.from({ length: 30 }, (_, index) => ({
    day: dayFormat.format(now - (29 - index) * dayMilliseconds),
    published: snapshots.reduce((sum, snapshot) => sum + snapshot.published[index], 0),
    aiCreated: snapshots.reduce((sum, snapshot) => sum + snapshot.aiCreated[index], 0),
  }));
  const failed = snapshots.reduce((sum, snapshot) => sum + snapshot.failed, 0);
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <GrowthChart history={history} hasData={snapshots.length > 0} />
      <PublicationDonut project={project} published={published} pending={pending} failed={failed} />
    </div>
  );
}
