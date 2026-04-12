'use client';

import { useMemo, useState, useRef, useEffect } from 'react';
import VenueCard from '@/app/components/platform/VenueCard';
import { venueCatalog } from '@/lib/platform-data';
import FilterModal from "../../components/FilterModal"
import SearchSports from "../../components/UserPage/SearchSports"
import SportsMarquee from "../../components/landing/SportsMarquee"
import PlayerDiscoverySection from "../../components/landing/PlayerDiscoverySection"

export default function ExplorePage() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Premium JS-driven auto-scroll that respects native trackpad/touch scrolling
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let animationId: number;
    const scroll = () => {
      if (!isPaused) {
        el.scrollLeft += 1;
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  const filteredVenues = useMemo(() => {
    return [...venueCatalog]
      .sort((a, b) => a.distanceKm - b.distanceKm)
      .filter((venue) => {
        return !searchQuery ||
          `${venue.name} ${venue.sport} ${venue.location}`.toLowerCase().includes(searchQuery.toLowerCase());
      })
  }, [searchQuery]);

  return (
    <div className="space-y-10 pb-10">
      <PlayerDiscoverySection
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onFilterClick={() => setIsFilterOpen(true)}
      />

      {/* Animation Sections */}
      {/* <SearchSports /> */}
      <SportsMarquee />

      {/* Venues Grid */}
      <section className="space-y-5 relative">
        <div className="px-2">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-600 dark:text-teal-300">All Sports</p>
          <h2 className="mt-1 text-3xl font-black tracking-tight text-slate-900 dark:text-white">Courts near you</h2>
        </div>

        {/* Premium horizontal swiper with native trackpad scroll and JS auto-slide */}
        <div 
          className="relative -mx-4 w-[calc(100%+2rem)] overflow-hidden sm:-mx-8 sm:w-[calc(100%+4rem)]" 
          style={{ 
            maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)', 
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)' 
          }}
        >
          <div 
            ref={scrollRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            className="flex w-full gap-6 overflow-x-auto px-[5%] py-6 pb-12 scrollbar-hide" 
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {[...filteredVenues, ...filteredVenues, ...filteredVenues, ...filteredVenues, ...filteredVenues, ...filteredVenues, ...filteredVenues, ...filteredVenues].map((venue, i) => (
              <div 
                key={`${venue.id}-${i}`} 
                className="w-[85vw] max-w-[420px] flex-shrink-0 transition-all duration-500 ease-out hover:z-10" 
                style={{ 
                  animation: `slideIn3D 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 50}ms both`,
                  perspective: '1000px'
                }}
              >
                <VenueCard venue={venue} />
              </div>
            ))}
          </div>
        </div>
        
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes slideIn3D {
            0% { opacity: 0; transform: translateX(150px) scale(0.9) rotateY(-10deg); }
            100% { opacity: 1; transform: translateX(0) scale(1) rotateY(0); }
          }
        `}} />
      </section>

      <FilterModal isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
    </div>
  );
}
