import React from 'react'
import Image from 'next/image';
import {Court} from '@/lib/data';
const CountCard = ({court} : {court:Court}) => {
    const { name, sport, dist, rating, price, slots, tag, tagColor, img } = court;
    const lowSlots = slots <= 2;
    return (
        <div className='flex-shrink-0 w-[268px] bg-white border-gray-200 rounded-[20px] overflow-hidden cursor-pointer transition-all hover:border-green-600 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(22,163,74,0.12)] scroll-snap-align-start group'>
              {/* Image  */}
              <div className="relative w-full h-[152px] bg-green-50">
                <Image
                    src={img}
                    alt={name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="268px"
                />

                {tag && (
                    <span
                        className="absolute top-2.5 left-2.5 text-[10px] font-bold text-white px-2.5 py-1 rounded-full"
                        style={{ background: tagColor }}
                    >
                        {tag}
                    </span>
                )}


                <span className="absolute top-2.5 right-2.5 text-[10px] font-bold text-white bg-black/50 px-2.5 py-1 rounded-full">
                    ⭐ {rating}
                 </span>

              </div>

              {/* body  */}

              <div className="p-3.5">
                        <div className="text-[13px] font-black text-gray-900 leading-snug mb-1">{name}</div>
                        <div className="text-[11px] text-gray-400 mb-2.5">
                            {sport} · Hyderabad · {dist}
                        </div>
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-base font-black text-green-600">{price}</span>
                            <span className={`text-[11px] ${lowSlots ? "font-bold text-red-600" : "font-semibold text-gray-400"}`}>
                                {slots} slots left
                            </span>
                        </div>
                        <button className="block w-full py-2.5 bg-black text-white text-xs font-black rounded-xl hover:bg-green-700 transition-colors">
                            Book Now
                        </button>
              </div>
        </div>
    )
}

export default CountCard
