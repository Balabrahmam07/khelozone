'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CalendarDays, Clock3, RotateCcw, Ticket, XCircle } from 'lucide-react';
import DashboardCard from '@/app/components/dashboard/DashboardCard';
import { formatCurrency } from '@/lib/platform-data';

const initialBookings = [
  { id: 'BK001', court: 'Elite Badminton Arena', sport: 'Badminton', date: '15 Apr 2026', time: '10:00 AM - 11:00 AM', amount: 400, status: 'confirmed' },
  { id: 'BK002', court: 'CourtKing Tennis', sport: 'Tennis', date: '16 Apr 2026', time: '3:00 PM - 4:00 PM', amount: 450, status: 'upcoming' },
  { id: 'BK003', court: 'Goal Masters Arena', sport: 'Football', date: '17 Apr 2026', time: '8:00 PM - 9:00 PM', amount: 1000, status: 'completed' },
];

export default function BookingsPage() {
  const [bookings, setBookings] = useState(initialBookings);

  return (
    <div className="space-y-8 pb-10">
      <section className="rounded-[36px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950 lg:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-600 dark:text-teal-300">My bookings</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">A cleaner booking history with clearer next actions.</h1>
      </section>

      <div className="grid gap-6">
        {bookings.map((booking) => (
          <DashboardCard key={booking.id} className="p-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">{booking.court}</h2>
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-500/10 dark:text-teal-300">{booking.status}</span>
                </div>
                <div className="flex flex-wrap gap-3 text-sm text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 dark:bg-slate-900"><Ticket className="h-4 w-4" />{booking.sport}</span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 dark:bg-slate-900"><CalendarDays className="h-4 w-4" />{booking.date}</span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 dark:bg-slate-900"><Clock3 className="h-4 w-4" />{booking.time}</span>
                </div>
              </div>

              <div className="flex flex-col items-start gap-3 lg:items-end">
                <p className="text-2xl font-semibold text-slate-900 dark:text-white">{formatCurrency(booking.amount)}</p>
                <div className="flex flex-wrap gap-3">
                  <Link href={`/booking?court=${encodeURIComponent(booking.court)}&slots=${encodeURIComponent(booking.time)}&slotCount=1&totalPrice=${booking.amount}`} className="inline-flex items-center justify-center rounded-full bg-teal-500 px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-400 hover:shadow-[0_0_20px_rgba(20,184,166,0.4)] dark:bg-teal-600 dark:hover:bg-teal-500">
                    Rebook
                  </Link>
                  {booking.status !== 'completed' ? (
                    <button onClick={() => setBookings((current) => current.filter((item) => item.id !== booking.id))} className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-6 py-3 text-sm font-bold text-rose-700 transition hover:bg-rose-50 dark:border-rose-500/20 dark:text-rose-300 dark:hover:bg-rose-500/10">
                      <XCircle className="h-4 w-4" />
                      Cancel
                    </button>
                  ) : (
                    <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900">
                      <RotateCcw className="h-4 w-4" />
                      View receipt
                    </button>
                  )}
                </div>
              </div>
            </div>
          </DashboardCard>
        ))}
      </div>
    </div>
  );
}
