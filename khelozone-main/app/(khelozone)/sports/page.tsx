/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { sportCatalog, venueCatalog } from '@/lib/platform-data';

export default function SportsPage() {
  const marquee = [...sportCatalog, ...sportCatalog, ...sportCatalog];

  return (
    <div className="space-y-10 pb-10">
      <section className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-teal-600 dark:text-teal-300">Sports</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">Every sport, presented with the same energy as the homepage.</h1>
      </section>

      <section className="space-y-4 overflow-hidden">
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max gap-4 animate-marqueeLeft">
            {marquee.map((sport, index) => (
              <Link key={`${sport.id}-${index}`} href={`/near-me?sport=${encodeURIComponent(sport.name)}`} className="w-52 overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-950">
                <div className="h-36">
                  <img src={sport.image} alt={sport.name} className="h-full w-full object-cover" />
                </div>
                <div className="p-4">
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">{sport.name}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{sport.venues} venues ready to book</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {sportCatalog.map((sport) => {
          const venues = venueCatalog.filter((venue) => venue.sport === sport.name);
          return (
            <article key={sport.id} className="rounded-[32px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
              <div className="overflow-hidden rounded-[24px]">
                <img src={sport.image} alt={sport.name} className="h-48 w-full object-cover" />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">{sport.name}</h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Professional venues, coaching ecosystems, and instant booking.</p>
                </div>
                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-500/10 dark:text-teal-300">{venues.length} courts</span>
              </div>
              <div className="mt-5 space-y-3">
                {venues.map((venue) => (
                  <Link key={venue.id} href={`/near-me?query=${encodeURIComponent(venue.name)}&sport=${encodeURIComponent(sport.name)}&area=All%20areas`} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm transition hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800">
                    <span className="font-medium text-slate-900 dark:text-white">{venue.name}</span>
                    <span className="text-slate-500 dark:text-slate-400">Rs {venue.price}/hr</span>
                  </Link>
                ))}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
