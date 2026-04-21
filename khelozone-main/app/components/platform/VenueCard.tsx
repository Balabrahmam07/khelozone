'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, MapPin, Star, TimerReset, Zap } from 'lucide-react';
import type { Venue } from '@/lib/platform-data';
import { buildBookingUrl } from '@/lib/platform-data';

interface VenueCardProps {
  venue: Venue;
  compact?: boolean;
  favorite?: boolean;
  isHighlighted?: boolean;
  onFavoriteToggle?: (id: string) => void;
}

export default function VenueCard({
  venue,
  compact = false,
  favorite = false,
  isHighlighted = false,
  onFavoriteToggle,
}: VenueCardProps) {
  const router = useRouter();
  
  const handleBooking = () => {
    const bookingUrl = `/booking-wizard?court=${encodeURIComponent(venue.name)}&slots=${encodeURIComponent('6:00 PM - 7:00 PM')}&slotCount=1&pricePerHour=${encodeURIComponent(`Rs ${venue.price}/hr`)}&totalPrice=${venue.price}&venueId=${encodeURIComponent(venue.id)}`;
    router.push(bookingUrl);
  };

  return (
    <article id={`venue-${venue.id}`} className={`relative overflow-hidden rounded-[28px] border transition-all duration-500 ease-out backdrop-blur group ${
      isHighlighted
        ? 'border-teal-400 bg-white/95 shadow-[0_0_30px_rgba(20,184,166,0.3)] dark:border-teal-500 dark:bg-slate-800/90 dark:shadow-[0_0_30px_rgba(20,184,166,0.2)] ring-2 ring-teal-400/50 scale-[1.02] -translate-y-2'
        : 'border-white/60 bg-white/90 shadow-sm hover:-translate-y-2 hover:scale-[1.02] hover:border-teal-500/30 hover:shadow-[0_20px_40px_-15px_rgba(20,184,166,0.25)] dark:border-white/10 dark:bg-slate-900/80 dark:hover:border-teal-400/30 dark:hover:shadow-[0_20px_40px_-15px_rgba(20,184,166,0.15)]'
    }`}>
      <div className={`relative overflow-hidden ${compact ? 'h-36' : 'h-52'}`}>
        <Image
          src={venue.img}
          alt={venue.name}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
          sizes={compact ? '400px' : '600px'}
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/20 to-transparent transition-opacity duration-500 group-hover:opacity-80" />
        <div className="absolute inset-0 bg-linear-to-b from-white/30 to-transparent opacity-0 transition-opacity duration-500 mix-blend-overlay group-hover:opacity-100" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full px-3 py-1 text-xs font-semibold text-white shadow-lg" style={{ backgroundColor: venue.tagColor }}>
            {venue.tag}
          </span>
          <span className="rounded-full bg-slate-900/60 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur shadow-sm">
            {venue.sport}
          </span>
        </div>
        {onFavoriteToggle ? (
          <button
            type="button"
            onClick={() => onFavoriteToggle(venue.id)}
            className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-slate-700 shadow-md transition hover:bg-white dark:bg-slate-900/90 dark:text-white"
            aria-label={`Toggle favorite for ${venue.name}`}
          >
            <Heart className={`h-4 w-4 ${favorite ? 'fill-current text-rose-500' : ''}`} />
          </button>
        ) : null}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 transform transition-transform duration-500 group-hover:-translate-y-1">
          <div>
            <h3 className="text-xl font-semibold text-white">{venue.name}</h3>
            <p className="mt-1 text-sm text-white/80">{venue.location}</p>
          </div>
          <div className="rounded-2xl bg-white/10 px-3 py-2 text-right text-white ring-1 ring-white/20 backdrop-blur">
            <div className="flex items-center justify-end gap-1 text-sm font-semibold">
              <Star className="h-4 w-4 fill-current text-amber-300" />
              {venue.rating.toFixed(1)}
            </div>
            <p className="text-xs text-white/75">{venue.slots} slots</p>
          </div>
        </div>
      </div>

      <div className={`space-y-4 ${compact ? 'p-4' : 'p-5'}`}>
        {compact ? (
          <div className="flex flex-wrap items-center justify-between gap-y-2 border-b border-slate-100 pb-3 dark:border-slate-800">
            <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300">
              <MapPin className="h-4 w-4 text-teal-500" />
              {venue.dist}
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              Rs {venue.price}/hr
            </div>
            <div className="flex w-full items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <TimerReset className="h-3.5 w-3.5 text-emerald-500" />
              {venue.slots} slots open
            </div>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-800/70">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Distance</p>
              <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <MapPin className="h-4 w-4 text-teal-500" />
                {venue.dist}
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-800/70">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Price</p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">Rs {venue.price}/hr</p>
            </div>
            <div className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-800/70">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Availability</p>
              <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <TimerReset className="h-4 w-4 text-emerald-500" />
                {venue.slots} open
              </p>
            </div>
          </div>
        )}

        {!compact && (
          <div className="flex flex-wrap gap-2">
            {venue.features.map((feature) => (
              <span key={feature} className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700 dark:bg-teal-500/10 dark:text-teal-300">
                {feature}
              </span>
            ))}
          </div>
        )}

        <button onClick={handleBooking} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-500 px-4 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-400 hover:shadow-[0_0_20px_rgba(20,184,166,0.4)] dark:bg-teal-600 dark:hover:bg-teal-500 shadow-md">
          <Zap className="h-4 w-4" />
          Book now
        </button>
      </div>
    </article>
  );
}
