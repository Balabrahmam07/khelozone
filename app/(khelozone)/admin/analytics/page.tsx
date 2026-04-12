'use client';

import DashboardCard from '@/app/components/dashboard/DashboardCard';
import StatCard from '@/app/components/dashboard/StatCard';
import { adminSummaryCards } from '@/lib/platform-data';

export default function AdminAnalyticsPage() {
  const monthly = [
    { month: 'Jan', bookings: 320, revenue: 'Rs 1,28,000', users: 240 },
    { month: 'Feb', bookings: 420, revenue: 'Rs 1,68,000', users: 320 },
    { month: 'Mar', bookings: 520, revenue: 'Rs 2,08,000', users: 380 },
    { month: 'Apr', bookings: 610, revenue: 'Rs 2,44,000', users: 448 },
  ];

  return (
    <div className="space-y-8 pb-10">
      <section className="rounded-[36px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-600 dark:text-teal-300">Analytics</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">Executive-style platform analytics without placeholder chart blocks.</h1>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {adminSummaryCards.map((card) => <StatCard key={card.label} {...card} />)}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <DashboardCard className="p-6">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Monthly performance</h2>
          <div className="mt-5 space-y-4">
            {monthly.map((row) => (
              <div key={row.month} className="rounded-[24px] bg-slate-50 p-4 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-slate-900 dark:text-white">{row.month}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{row.revenue}</p>
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white px-4 py-3 dark:bg-slate-950">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Bookings</p>
                    <p className="mt-1 font-semibold text-slate-900 dark:text-white">{row.bookings}</p>
                  </div>
                  <div className="rounded-2xl bg-white px-4 py-3 dark:bg-slate-950">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Active users</p>
                    <p className="mt-1 font-semibold text-slate-900 dark:text-white">{row.users}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard className="p-6">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Insight summaries</h2>
          <div className="mt-5 space-y-4">
            {[
              ['Demand peak', 'Badminton and football continue to dominate weekend demand.'],
              ['High-value segment', 'Premium tennis and football venues are driving GMV growth.'],
              ['Retention signal', 'Repeat player bookings rose 14% versus last month.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[24px] border border-slate-200 p-5 dark:border-slate-800">
                <p className="font-semibold text-slate-900 dark:text-white">{title}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{text}</p>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>
    </div>
  );
}
