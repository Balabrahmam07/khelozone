'use client';

import Link from 'next/link';
import { CheckCircle2, Clock3 } from 'lucide-react';
import DashboardCard from '@/app/components/dashboard/DashboardCard';
import StatCard from '@/app/components/dashboard/StatCard';
import { adminApprovalsSeed, adminBookingsSeed, adminQuickLinks, adminSummaryCards, formatCurrency } from '@/lib/platform-data';

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8 pb-10">
      <section className="overflow-hidden rounded-[36px] border border-slate-200 bg-[radial-gradient(circle_at_top_right,_rgba(45,212,191,0.18),_transparent_28%),linear-gradient(135deg,#0f172a,#111827_55%,#022c22)] px-6 py-8 text-white shadow-[0_30px_90px_-40px_rgba(15,23,42,0.9)] lg:px-8">
        <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/60">Admin dashboard</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">Platform operations, now the default admin landing page.</h1>
            <p className="mt-4 max-w-2xl text-sm text-white/72">This route now serves as the professional admin default and replaces the older court-table dashboard style.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { label: 'Pending approvals', value: String(adminApprovalsSeed.length), hint: 'Need review today' },
              { label: 'Bookings today', value: String(adminBookingsSeed.length), hint: 'Including live interventions' },
            ].map((item) => (
              <div key={item.label} className="rounded-[28px] border border-white/10 bg-white/8 p-5 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">{item.label}</p>
                <p className="mt-2 text-3xl font-semibold">{item.value}</p>
                <p className="mt-1 text-sm text-white/70">{item.hint}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {adminSummaryCards.map((card) => <StatCard key={card.label} {...card} />)}
      </div>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <DashboardCard className="overflow-hidden">
          <div className="border-b border-slate-200 px-6 py-5 dark:border-slate-800">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Booking attention queue</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Fast actions for the latest high-signal operational activity.</p>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {adminBookingsSeed.map((booking) => (
              <div key={booking.id} className="flex flex-col gap-4 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">{booking.userName}</p>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${booking.status === 'completed' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300' : booking.status === 'pending' ? 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300' : 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300'}`}>{booking.status}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{booking.sport} at {booking.court} on {booking.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-base font-semibold text-slate-900 dark:text-white">{formatCurrency(booking.amount)}</span>
                  <Link href="/admin/bookings" className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900">Open</Link>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>

        <div className="space-y-6">
          <DashboardCard className="p-6">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Approval spotlight</h2>
            <div className="mt-4 space-y-3">
              {adminApprovalsSeed.map((approval) => (
                <div key={approval.id} className="rounded-[24px] bg-slate-50 p-4 dark:bg-slate-900">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{approval.name}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{approval.location}</p>
                    </div>
                    <Clock3 className="h-4 w-4 text-amber-500" />
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button className="flex-1 rounded-2xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">Approve</button>
                    <button className="flex-1 rounded-2xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-slate-950">Review</button>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>

          <DashboardCard className="p-6">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Workspace links</h2>
            <div className="mt-4 grid gap-3">
              {adminQuickLinks.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-[24px] border border-slate-200 px-4 py-4 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-slate-100 p-3 dark:bg-slate-900"><item.icon className="h-5 w-5 text-slate-700 dark:text-slate-200" /></div>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{item.title}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{item.text}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </DashboardCard>
        </div>
      </section>
    </div>
  );
}
