import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Star, Users } from 'lucide-react';
import { academyShowcase } from '@/lib/platform-data';

export default function AcademiesPage() {
  return (
    <div className="space-y-8 pb-10">
      <section className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-teal-600 dark:text-teal-300">Academies</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">Discover top sports academies near you.</h1>
      </section>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {academyShowcase.map((academy) => (
          <Link key={academy.id} href={`/near-me?query=${encodeURIComponent(academy.name)}`} className="group relative overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-950">
            <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
              <Image 
                src={academy.image} 
                alt={academy.name} 
                fill 
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              />
              <div className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-900 shadow-sm backdrop-blur-md dark:bg-slate-900/90 dark:text-white">
                <div className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-current text-amber-500" />
                  {academy.rating.toFixed(1)}
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{academy.name}</h2>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                <MapPin className="h-4 w-4" />
                {academy.location}
              </p>
              
              <div className="mt-4 flex flex-wrap gap-2">
                {academy.sports.map((sport) => (
                  <span key={sport} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {sport}
                  </span>
                ))}
              </div>
              
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                  <Users className="h-4 w-4" />
                  {academy.members} members
                </div>
                <span className="text-sm font-bold text-teal-600 dark:text-teal-400">
                  View Courts →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}