import Link from 'next/link';
import {courts} from '@/lib/data';
import CourtCard from './CountCard';

export default function NearMeSection(){
    return (
        <section id="near-me" className='bg-white py-14'>
            {/* Header  */}
            <div className="max-w-full mx-auto px-5 mb-5 flex items-end justify-between flex-wrap gap-2.5">
                <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-green-600 mb-1">
                        Near Me
                    </p>
                    <h2 className="text-[clamp(22px,3vw,32px)] font-black text-gray-900">
                        Courts Near You — Hyderabad
                    </h2>
                    <p className="text-xs text-gray-400 mt-1">Tap any card to book instantly</p>
                </div>
                <Link
                    href="#"
                    className="text-sm font-black text-green-600 hover:underline"
                >
                    See all →
                </Link>
            </div>

            {/* Horixontal scroll strip  */}
            <div className="flex gap-4 overflow-x-auto px-5 pb-4"
            style={{ scrollSnapType: "x mandatory", scrollbarWidth: "none" }}
            >
                {courts.map((court) => (
                    <CourtCard key={court.name} court={court} />
                ))}
            </div>
        </section>
    )
}