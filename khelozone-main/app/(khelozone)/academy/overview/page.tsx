'use client';

import DashboardCard from '@/app/components/dashboard/DashboardCard';
import StatCard from '@/app/components/dashboard/StatCard';
import { academyOperationalCards, academyOverviewMetrics } from '@/lib/platform-data';

export default function AcademyOverviewPage() {
  return (
    <div className="space-y-8 pb-10">
      <section className="overflow-hidden rounded-[36px] border border-slate-200 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.14),_transparent_28%),linear-gradient(135deg,#0f172a,#111827_55%,#0f3b36)] px-6 py-8 text-white shadow-[0_30px_90px_-40px_rgba(15,23,42,0.9)] lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/60">Academy overview</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">A stronger, more executive-looking academy home screen.</h1>
        <p className="mt-4 max-w-3xl text-sm text-white/70">Responsive spacing, clearer performance cards, and more polished hierarchy across the academy workspace.</p>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {academyOverviewMetrics.map((card) => <StatCard key={card.label} {...card} />)}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <DashboardCard className="p-6">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Academy profile</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              ['Name', 'Elite Sports Academy'],
              ['Location', 'Hyderabad, Telangana'],
              ['Founded', '2020'],
              ['Sports', 'Cricket, Badminton, Football'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-[24px] bg-slate-50 px-4 py-4 dark:bg-slate-900">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{label}</p>
                <p className="mt-1 font-medium text-slate-900 dark:text-white">{value}</p>
              </div>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard className="p-6">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Operational highlights</h2>
          <div className="mt-5 space-y-4">
            {academyOperationalCards.map((item) => (
              <div key={item.label} className="rounded-[24px] bg-slate-50 p-4 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-white p-3 dark:bg-slate-950"><item.icon className="h-5 w-5 text-teal-600 dark:text-teal-300" /></div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{item.label}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.value}</p>
                    <p className="mt-1 text-xs text-slate-400">{item.hint}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>
    </div>
  );
}
