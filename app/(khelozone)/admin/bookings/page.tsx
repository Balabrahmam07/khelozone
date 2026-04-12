'use client';

import { useState } from 'react';
import { Eye, Mail, Send } from 'lucide-react';
import DashboardCard from '@/app/components/dashboard/DashboardCard';
import { adminBookingsSeed, formatCurrency } from '@/lib/platform-data';

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState(adminBookingsSeed);
  const [message, setMessage] = useState('Operational tools are ready.');

  return (
    <div className="space-y-8 pb-10">
      <section className="rounded-[36px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-600 dark:text-teal-300">Admin bookings</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">A clearer operational surface for booking interventions and billing actions.</h1>
      </section>

      <div className="rounded-2xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-medium text-teal-800 dark:border-teal-500/20 dark:bg-teal-500/10 dark:text-teal-300">
        {message}
      </div>

      <div className="grid gap-6">
        {bookings.map((booking) => (
          <DashboardCard key={booking.id} className="p-6">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{booking.id}</h2>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${booking.status === 'completed' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300' : booking.status === 'pending' ? 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300' : 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300'}`}>{booking.status}</span>
                </div>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{booking.userName} · {booking.sport} · {booking.date} · {booking.time}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{booking.court} · {booking.players} players</p>
              </div>
              <div className="flex flex-col items-start gap-3 xl:items-end">
                <p className="text-xl font-semibold text-slate-900 dark:text-white">{formatCurrency(booking.amount)}</p>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => setMessage(`Viewing ${booking.id} for ${booking.userName}.`)} className="rounded-2xl border border-slate-200 p-3 text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"><Eye className="h-4 w-4" /></button>
                  <button onClick={() => setMessage(`Billing receipt queued to ${booking.email}.`)} className="rounded-2xl border border-sky-200 p-3 text-sky-700 transition hover:bg-sky-50 dark:border-sky-500/20 dark:text-sky-300 dark:hover:bg-sky-500/10"><Mail className="h-4 w-4" /></button>
                  <button onClick={() => setBookings((current) => current.map((item) => item.id === booking.id ? { ...item, status: 'completed' } : item))} className="rounded-2xl border border-emerald-200 p-3 text-emerald-700 transition hover:bg-emerald-50 dark:border-emerald-500/20 dark:text-emerald-300 dark:hover:bg-emerald-500/10"><Send className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          </DashboardCard>
        ))}
      </div>
    </div>
  );
}
