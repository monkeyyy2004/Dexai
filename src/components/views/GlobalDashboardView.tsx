import { useState } from 'react';
import {
  ArrowDownLeft, ArrowLeft, ArrowRight, ArrowUpRight, CalendarClock,
  History,
} from 'lucide-react';
import { SocialBrandIcon } from '../common/SocialBrandIcon';
import { DashboardAnalytics } from '../dashboard/DashboardAnalytics';
import { tokenTransactions } from '../../mock/data';

interface GlobalDashboardViewProps {
  onOpenProjectSchedule: (project: string) => void;
  onOpenUsageHistory: () => void;
}

const channels = ['Facebook', 'Instagram', 'TikTok'] as const;
const projectSnapshots = [
  { name: 'VinFast Grand Park', drafts: 8, ready: 60, soon: 6, later: 8, published: [300, 90, 75], connected: [2, 1, 1], capacity: 5, channel: 'Facebook', title: 'Top 5 tính năng trên mẫu xe điện VF 7 Plus' },
  { name: 'HH M', drafts: 4, ready: 29, soon: 3, later: 4, published: [70, 85, 55], connected: [1, 1, 0], capacity: 3, channel: 'TikTok', title: 'Thử thách nếm thử thức uống mùa lễ hội' },
  { name: 'Vitech Digital', drafts: 6, ready: 35, soon: 3, later: 4, published: [150, 39, 30], connected: [1, 0, 1], capacity: 2, channel: 'Instagram', title: 'Checklist triển khai trợ lý AI' },
] as const;

type Activity = { id: string; title: string; project: string; channel: string; time: number; status: 'pending' | 'published' };
const hour = 3_600_000;
const number = new Intl.NumberFormat('vi-VN');
const dateTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
const focusStyle = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700';

function createSchedule(now: number): Activity[] {
  return projectSnapshots.flatMap((project, projectIndex) => (
    Array.from({ length: project.soon + project.later }, (_, index): Activity => ({
      id: `scheduled-${projectIndex}-${index}`,
      title: index === 0 ? project.title : `Nội dung đã lên lịch #${index + 1}`,
      project: project.name,
      channel: index === 0 ? project.channel : channels[(projectIndex + index) % channels.length],
      time: now + (index < project.soon ? 2 + projectIndex * 2 + index * 2 : 28 + projectIndex * 2 + (index - project.soon) * 4) * hour,
      status: 'pending',
    }))
  )).sort((a, b) => a.time - b.time);
}

function ActivityRows({ items, onOpenProjectSchedule }: { items: Activity[]; onOpenProjectSchedule: (project: string) => void }) {
  if (!items.length) {
    return <p className="rounded-2xl bg-[#F5F8FF]/90 px-4 py-6 text-center text-sm text-slate-600">Dự án này chưa có hoạt động xuất bản.</p>;
  }

  return (
    <ol className="relative space-y-1 before:absolute before:bottom-5 before:left-[4px] before:top-5 before:w-px before:bg-gradient-to-b before:from-blue-200 before:to-indigo-100" aria-label="Timeline xuất bản">
      {items.map((item) => (
        <li key={item.id} className="relative pl-5 before:absolute before:left-0 before:top-[19px] before:h-2.5 before:w-2.5 before:rounded-full before:border-2 before:border-white before:bg-[#2979FF] before:shadow-[0_0_8px_rgba(41,121,255,0.48)]">
          <button type="button" onClick={() => onOpenProjectSchedule(item.project)} className={`flex w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-xl px-2 py-2.5 text-left transition-colors hover:bg-blue-50/80 sm:flex-nowrap ${focusStyle}`}>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-white bg-white/85" title={item.channel}>
              <SocialBrandIcon name={item.channel} size={16} /><span className="sr-only">{item.channel}</span>
            </span>
            <span className="min-w-0 flex-1 basis-[9rem]">
              <span className="block truncate text-sm font-semibold text-slate-900" title={item.title}>{item.title}</span>
              <span className="mt-0.5 block truncate text-[11px] text-slate-600">{item.project}</span>
            </span>
            <span className="flex flex-wrap items-center gap-2 text-[11px] sm:ml-auto sm:justify-end">
              <time dateTime={new Date(item.time).toISOString()} className="whitespace-nowrap font-medium tabular-nums text-slate-600">{dateTime.format(item.time)}</time>
              <span className={`whitespace-nowrap rounded-full px-2 py-0.5 font-semibold ${item.status === 'pending' ? 'bg-blue-100/80 text-blue-900' : 'bg-emerald-50 text-emerald-800'}`}>
                {item.status === 'pending' ? 'Sắp đăng' : 'Đã đăng'}
              </span>
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
}

export function GlobalDashboardView({ onOpenProjectSchedule, onOpenUsageHistory }: GlobalDashboardViewProps) {
  const [showSchedule, setShowSchedule] = useState(false);
  const [now] = useState(Date.now);
  const [schedule] = useState(() => createSchedule(now));

  const sum = (value: (snapshot: (typeof projectSnapshots)[number]) => number) => projectSnapshots.reduce((total, snapshot) => total + value(snapshot), 0);
  const byChannel = (field: 'published' | 'connected') => channels.map((_, index) => sum((snapshot) => snapshot[field][index]));
  const published = byChannel('published');
  const publishedTotal = published.reduce((total, value) => total + value, 0);
  const connected = byChannel('connected');
  const soon = sum((snapshot) => snapshot.soon);
  const later = sum((snapshot) => snapshot.later);
  const drafts = sum((snapshot) => snapshot.drafts);
  const ready = sum((snapshot) => snapshot.ready);
  const metrics = [
    { label: 'Bài viết', total: number.format(drafts + ready), note: `${number.format(drafts)} nháp • ${number.format(ready)} sẵn sàng` },
    { label: 'Đang chờ đăng', total: number.format(soon + later), note: `${number.format(soon)} trong 24h • ${number.format(later)} sau 24h` },
    { label: 'Đã đăng', total: number.format(publishedTotal), channelCounts: published },
    { label: 'Kênh kết nối', total: `${connected.reduce((total, value) => total + value, 0)}/${sum((snapshot) => snapshot.capacity)}`, channelCounts: connected },
  ];

  const latestProject = projectSnapshots[projectSnapshots.length - 1];
  const latestPublished: Activity = {
    id: 'recent-published',
    title: 'Bản tin chuyển đổi số tuần này',
    project: latestProject.name,
    channel: latestProject.channel,
    time: now - hour,
    status: 'published',
  };
  const upcomingHighlights = projectSnapshots.map((snapshot) => schedule.find((item) => item.project === snapshot.name)).filter((item) => item !== undefined).slice(0, 2);
  const recent = [...upcomingHighlights, latestPublished];

  const switchSchedule = (open: boolean) => {
    setShowSchedule(open);
    window.scrollTo(0, 0);
  };

  if (showSchedule) {
    return (
      <div className="space-y-4 font-sans">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div><h1 className="text-2xl font-bold text-slate-900">Lịch xuất bản</h1><p className="mt-1 text-sm text-slate-700">Tất cả dự án · {schedule.length} bài đang chờ đăng</p></div>
          <button type="button" onClick={() => switchSchedule(false)} className={`inline-flex items-center gap-2 rounded-2xl border border-white bg-white/80 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-white ${focusStyle}`}><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Quay lại Tổng quan</button>
        </header>
        <section aria-label="Toàn bộ lịch xuất bản" className="dex-dashboard-glass p-4 sm:p-6"><ActivityRows items={schedule} onOpenProjectSchedule={onOpenProjectSchedule} /></section>
      </div>
    );
  }

  return (
    <div className="space-y-4 font-sans sm:space-y-5">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Tổng quan</h1>
        <p className="mt-1 text-sm text-slate-700">Theo dõi hoạt động và nội dung trên các dự án của bạn.</p>
      </header>

      <dl aria-label="Chỉ số tổng quan" className="dex-dashboard-glass grid grid-cols-2 px-2 py-1.5 lg:grid-cols-4 lg:divide-x lg:divide-slate-200/60 sm:px-3">
        {metrics.map(({ label, total, note, channelCounts }, index) => (
          <div key={label} className={`min-w-0 border-slate-200/60 px-2.5 py-3.5 sm:px-4 ${index < 2 ? 'border-b lg:border-b-0' : ''} ${index % 2 ? 'border-l lg:border-l-0' : ''}`}>
            <dt className="text-xs font-medium text-slate-600">{label}</dt>
            <dd className="mt-1 text-2xl font-extrabold leading-tight tracking-tight tabular-nums text-slate-900">{total}</dd>
            {channelCounts ? (
              <dd className="mt-1.5 flex flex-wrap items-center gap-1 sm:gap-2.5">
                {channels.map((channel, channelIndex) => (
                  <span key={channel} title={channel} className="inline-flex items-center gap-0.5 rounded-full bg-slate-100/80 px-1 py-0.5 text-xs font-semibold tabular-nums text-slate-700 sm:gap-1 sm:px-1.5">
                    <span className="sr-only">{channel} </span>
                    <SocialBrandIcon name={channel} className="h-4 w-4 shrink-0" />
                    {number.format(channelCounts[channelIndex])}
                  </span>
                ))}
              </dd>
            ) : (
              <dd className="mt-1 text-[11px] leading-tight tabular-nums text-slate-600">{note}</dd>
            )}
          </div>
        ))}
      </dl>

      <DashboardAnalytics project="" published={publishedTotal} pending={soon + later} now={now} />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <section className="dex-dashboard-glass flex min-w-0 flex-col p-4 sm:p-6 lg:col-span-7" aria-labelledby="recent-activity-heading">
          <header className="mb-2.5">
            <h2 id="recent-activity-heading" className="flex items-center gap-2 text-base font-bold text-slate-900"><CalendarClock className="h-4 w-4 text-blue-800" aria-hidden="true" /> Dòng chảy hoạt động gần đây</h2>
          </header>
          <div className="flex-1"><ActivityRows items={recent} onOpenProjectSchedule={onOpenProjectSchedule} /></div>
          <button type="button" onClick={() => switchSchedule(true)} className={`mt-2.5 flex w-full items-center justify-between gap-2 rounded-sm border-t border-slate-200/70 pt-2.5 text-xs font-semibold text-blue-800 hover:text-blue-950 ${focusStyle}`}>Xem toàn bộ lịch đăng <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
        </section>

        <section className="dex-dashboard-glass flex min-w-0 flex-col p-4 sm:p-6 lg:col-span-5" aria-labelledby="overview-usage-heading">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="overview-usage-heading" className="flex items-center gap-2 text-base font-bold text-slate-900"><History className="h-4 w-4 text-blue-800" aria-hidden="true" /> Lịch sử sử dụng</h2>
            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-blue-900">Đã dùng: 4.500 Tokens</span>
          </div>
          <ul className="mt-2.5 flex-1 divide-y divide-slate-200/60" aria-label="Ba giao dịch Token gần nhất">
            {tokenTransactions.slice(0, 3).map((transaction) => {
              const isRecharge = transaction.amount > 0;
              const Icon = isRecharge ? ArrowDownLeft : ArrowUpRight;
              return (
                <li key={transaction.id} className="flex items-center gap-2.5 py-2.5">
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${isRecharge ? 'bg-emerald-50 text-emerald-800' : 'bg-indigo-50 text-indigo-800'}`}><Icon className="h-4 w-4" aria-hidden="true" /></span>
                  <div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-slate-900" title={transaction.title}>{transaction.title}</p><p className="mt-0.5 text-[11px] tabular-nums text-slate-600">{transaction.time}</p></div>
                  <span className={`shrink-0 whitespace-nowrap text-xs font-semibold tabular-nums ${isRecharge ? 'text-emerald-800' : 'text-slate-800'}`}>{isRecharge ? '+' : ''}{number.format(transaction.amount)} <span className="text-[10px] font-medium">Tokens</span></span>
                </li>
              );
            })}
          </ul>
          <button type="button" onClick={onOpenUsageHistory} className={`mt-2.5 flex w-full items-center justify-between gap-2 rounded-sm border-t border-slate-200/70 pt-2.5 text-xs font-semibold text-blue-800 hover:text-blue-950 ${focusStyle}`}>Xem tất cả <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
        </section>
      </div>

    </div>
  );
}
