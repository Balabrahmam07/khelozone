'use client';

import { useMemo, useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Navigation, Search, Save } from 'lucide-react';
import VenueCard from '@/app/components/platform/VenueCard';
import { sportCatalog, venueCatalog } from '@/lib/platform-data';

function NearMeContent() {
  const searchParams = useSearchParams();
  
  // Initialize with URL params or defaults
  const [area, setArea] = useState(() => {
    const param = searchParams.get('area');
    return param || 'All areas';
  });
  const [sport, setSport] = useState(() => {
    const param = searchParams.get('sport');
    return param || 'All sports';
  });
  const [price, setPrice] = useState(() => {
    const param = searchParams.get('price');
    return param ? Number(param) : 1000;
  });
  const [rating, setRating] = useState(() => {
    const param = searchParams.get('rating');
    return param ? Number(param) : 4.2;
  });
  const [locationReady, setLocationReady] = useState(false);
  const [query, setQuery] = useState(() => {
    const param = searchParams.get('query');
    return param || '';
  });
  const [highlightedVenueId, setHighlightedVenueId] = useState<string | null>(null);
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    const highlightId = searchParams.get('highlight');
    if (highlightId) {
      setHighlightedVenueId(highlightId);
      setTimeout(() => {
        const element = document.getElementById(`venue-${highlightId}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  }, [searchParams]);

  const handleSavePreferences = () => {
    const preferences = { area, sport, price, rating };
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
    setSaveMessage('Preferences saved!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const filtered = useMemo(() => {
    // Artificially map academies to venues so "View Courts" search from Academies page works seamlessly
    const academyNames = ['Elite Sports Academy', 'Champions Sports Hub', 'Pro Training Center', 'Youth Sports Complex', 'Performance Academy', 'Metropolitan Sports Club'];
    const venuesWithAcademies = venueCatalog.map((venue, i) => ({
      ...venue,
      academy: academyNames[i % academyNames.length]
    }));

    return venuesWithAcademies
      .filter((venue) => area === 'All areas' || venue.area === area)
      .filter((venue) => sport === 'All sports' || venue.sport === sport)
      .filter((venue) => venue.rating >= rating && venue.price <= price)
      .filter((venue) => !query || `${venue.name} ${venue.sport} ${venue.location} ${venue.academy}`.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => {
        if (a.distanceKm !== b.distanceKm) {
          return a.distanceKm - b.distanceKm; // Closest first
        }
        if (a.rating !== b.rating) {
          return b.rating - a.rating; // Highest rating first if distances match
        }
        return a.price - b.price; // Lowest price first if distances and ratings match
      });
  }, [area, price, query, rating, sport]);

  return (
    <div className="space-y-8 pb-10">
      <section className="grid gap-6 rounded-[36px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950 lg:grid-cols-[1.15fr_0.85fr] lg:p-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-600 dark:text-teal-300">Near me</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">Find playable slots around your current area.</h1>
          <p className="mt-4 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            This page mirrors the near-me discovery experience and keeps filters for place, rating, and cost so players can go straight from search to booking.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => setLocationReady(true)} className="inline-flex items-center gap-2 rounded-full bg-teal-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-700 shadow-md">
              <Navigation className="h-4 w-4" />
              Use my location
            </button>
            <button onClick={handleSavePreferences} className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-700 shadow-md">
              <Save className="h-4 w-4" />
              Save Preferences
            </button>
            {saveMessage && (
              <div className="rounded-full bg-emerald-100 px-4 py-3 text-sm font-semibold text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300">
                ✓ {saveMessage}
              </div>
            )}
            <div className="rounded-full border border-slate-300 bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white">
              {locationReady ? `Location synced: ${area}, Hyderabad` : 'Using saved preferred area'}
            </div>
          </div>
        </div>

        <div className="rounded-[32px] bg-slate-50 p-5 dark:bg-slate-900">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-950">
            <Search className="h-4 w-4 text-slate-400" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a venue nearby" className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" />
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">Place</span>
              <select value={area} onChange={(event) => setArea(event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-950">
                {['All areas', 'Hitech City', 'Gachibowli', 'Madhapur', 'Jubilee Hills', 'Kondapur'].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">Sport</span>
              <select value={sport} onChange={(event) => setSport(event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-950">
                <option>All sports</option>
                {sportCatalog.map((item) => <option key={item.id}>{item.name}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">Minimum rating</span>
              <select value={rating} onChange={(event) => setRating(Number(event.target.value))} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-950">
                {[4.2, 4.4, 4.6, 4.8].map((item) => <option key={item} value={item}>{item.toFixed(1)} and above</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">Max cost</span>
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-950">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 dark:text-slate-400">Per hour</span>
                  <span className="font-semibold text-slate-900 dark:text-white">Rs {price}</span>
                </div>
                <input type="range" min="250" max="1000" step="50" value={price} onChange={(event) => setPrice(Number(event.target.value))} className="mt-3 w-full accent-teal-500" />
              </div>
            </label>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((venue) => <VenueCard key={venue.id} venue={venue} isHighlighted={highlightedVenueId === venue.id} />)}
      </section>
    </div>
  );
}

export default function NearMePage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-500 dark:text-slate-400">Loading venues...</div>}>
      <NearMeContent />
    </Suspense>
  );
}
