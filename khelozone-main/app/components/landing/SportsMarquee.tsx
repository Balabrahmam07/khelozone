// app/components/landing/SportsMarquee.tsx
'use client';

import React from 'react'
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { sports } from '@/lib/data';

// Update the SportsCard to accept the correct prop names from your data
const SportsCard = ({ n, e, img }: { n: string; e: string; img: string }) => {
  const router = useRouter();

   const handleClick = () => {
    // Navigate to the near-me page with the sport pre-selected as a filter
    router.push(`/near-me?sport=${encodeURIComponent(n)}&area=All%20areas`);
  };

  return (
    <div 
      onClick={handleClick}
      className="flex-shrink-0 w-[155px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[18px] overflow-hidden cursor-pointer hover:border-teal-500 dark:hover:border-teal-500 transition-colors"
    >
      <div className="relative w-[155px] h-[88px] bg-slate-50 dark:bg-slate-900">
        <Image
          src={img}
          alt={n}
          fill
          className="object-cover"
          sizes="155px"
        />
      </div>
      <div className="px-3 py-2">
        <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">{n}</span>
      </div>
    </div>
  );
};

export default function SportsMarquee() {
  const row1 = [...sports, ...sports, ...sports];
  const row2 = [...[...sports].reverse(), ...[...sports].reverse(), ...[...sports].reverse()];

  return (
    <section id="sports" className="bg-transparent py-12 overflow-hidden">
      <div className="text-center mb-9 px-5">
        <p className="text-[11px] font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400 mb-2">
          Supported Sports
        </p>
        <h2 className="text-[clamp(22px,3vw,32px)] font-black text-slate-900 dark:text-white">
          Every Sport. Every Court. One Platform.
        </h2>
      </div>

      <div 
        className="overflow-x-auto mb-2.5 scrollbar-hide"
        style={{
          WebkitMaskImage: "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)",
          maskImage: "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)",
          scrollbarWidth: 'none', 
          msOverflowStyle: 'none',
        }}>
        <div className="flex gap-3 w-max animate-marqueeLeft hover:[animation-play-state:paused]">
          {row1.map((s, i) => (
            <SportsCard key={`r1-${i}`} {...s} />
          ))}
        </div>
      </div>

      <div 
        className="overflow-x-auto mb-2.5 scrollbar-hide"
        style={{
          WebkitMaskImage: "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)",
          maskImage: "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)",
          scrollbarWidth: 'none', 
          msOverflowStyle: 'none',
        }}>
        <div className="flex gap-3 w-max animate-marqueeRight hover:[animation-play-state:paused]">
          {row2.map((s, i) => (
            <SportsCard key={`r2-${i}`} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}