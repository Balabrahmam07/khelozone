'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Filter, MapPin, Search } from 'lucide-react';

interface PlayerDiscoverySectionProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onFilterClick: () => void;
}

export default function PlayerDiscoverySection({
  searchQuery,
  onSearchChange,
  onFilterClick,
}: PlayerDiscoverySectionProps) {
  const router = useRouter();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      router.push(searchQuery ? `/near-me?query=${encodeURIComponent(searchQuery)}` : "/near-me");
    }
  };

  return (
    <section className="relative overflow-hidden rounded-[36px] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-8 text-slate-900 dark:text-white shadow-xl dark:shadow-[0_30px_90px_-40px_rgba(15,23,42,0.9)] sm:px-8 lg:px-10">
      {/* Light Mode Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(20,184,166,0.08),_transparent_35%),linear-gradient(135deg,#f8fafc,#f1f5f9_55%,#e2e8f0)] dark:hidden" />
      {/* Dark Mode Background */}
      <div className="absolute inset-0 hidden dark:block bg-[radial-gradient(circle_at_top_left,_rgba(20,184,166,0.18),_transparent_35%),linear-gradient(135deg,#082f49,#0f172a_55%,#111827)]" />

      <div className="relative z-10">
        <h1 className="mx-auto max-w-3xl text-center text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          Book your sport court in 60 seconds
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-slate-600 dark:text-slate-300 sm:text-base md:text-lg">
          Badminton · Cricket · Football · Pickleball · and 15 more sports across Hyderabad
        </p>

        <div className="mx-auto mt-8 grid max-w-4xl gap-3 rounded-full bg-slate-200/50 dark:bg-white/12 p-2 backdrop-blur sm:grid-cols-[1fr_auto_auto]">
          <label className="flex items-center gap-3 rounded-full bg-white px-4 py-3 text-slate-900 shadow-sm border border-slate-200 dark:border-transparent">
            <Search className="h-5 w-5 text-slate-400 flex-shrink-0" />
            <input
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search courts, sports, or localities"
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </label>
          <button
            onClick={onFilterClick}
            aria-label="Open filters"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white dark:bg-slate-700 px-4 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-50 dark:text-white dark:hover:bg-slate-600 shadow-md border border-slate-200 dark:border-transparent"
          >
            <Filter className="h-5 w-5" />
          </button>
          <Link
            href={searchQuery ? `/near-me?query=${encodeURIComponent(searchQuery)}` : "/near-me"}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-700 shadow-md"
          >
            <MapPin className="h-4 w-4" />
            Find Slots
          </Link>
        </div>
      </div>
    </section>
  );
}
