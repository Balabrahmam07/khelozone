'use client';
/* eslint-disable @next/next/no-img-element */

import { useState } from 'react';
import { CalendarDays, MapPin, Trophy, Users } from 'lucide-react';
import { formatCurrency, tournamentCatalog } from '@/lib/platform-data';

export default function TournamentsPage() {
  const [joined, setJoined] = useState<string[]>([]);

  return (
    <div className="space-y-8 pb-10">
      <section className="rounded-[36px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950 lg:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-600 dark:text-teal-300">Tournaments</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">Local competition, upgraded with a cleaner tournament experience.</h1>
        <p className="mt-4 max-w-3xl text-sm text-slate-600 dark:text-slate-300">Designed to feel like a real sports platform with clear event metadata, prize information, and mobile-friendly registration actions.</p>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        {tournamentCatalog.map((tournament) => {
          const isJoined = joined.includes(tournament.id);
          return (
            <article key={tournament.id} className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
              <img src={tournament.image} alt={tournament.name} className="h-64 w-full object-cover" />
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-teal-600 dark:text-teal-300">{tournament.sport}</p>
                    <h2 className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">{tournament.name}</h2>
                  </div>
                  <div className="rounded-2xl bg-amber-50 p-3 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
                    <Trophy className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-900">
                    <p className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"><CalendarDays className="h-4 w-4" />Date</p>
                    <p className="mt-1 font-semibold text-slate-900 dark:text-white">{tournament.date}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-900">
                    <p className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"><MapPin className="h-4 w-4" />Venue</p>
                    <p className="mt-1 font-semibold text-slate-900 dark:text-white">{tournament.venue}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-900">
                    <p className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"><Users className="h-4 w-4" />Format</p>
                    <p className="mt-1 font-semibold text-slate-900 dark:text-white">{tournament.format}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-900">
                    <p className="text-sm text-slate-500 dark:text-slate-400">Prize pool</p>
                    <p className="mt-1 font-semibold text-slate-900 dark:text-white">{formatCurrency(tournament.prizePool)}</p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-[24px] bg-slate-950 px-5 py-4 text-white dark:bg-slate-900">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-white/60">Entry fee</p>
                    <p className="mt-1 text-lg font-semibold">{formatCurrency(tournament.fee)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setJoined((current) => isJoined ? current : [...current, tournament.id])}
                    className={`rounded-2xl px-5 py-3 text-sm font-semibold transition ${isJoined ? 'bg-white/10 text-white/70' : 'bg-teal-400 text-slate-950 hover:bg-teal-300'}`}
                  >
                    {isJoined ? 'Registered' : 'Join tournament'}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
