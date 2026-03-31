import React from 'react'
import Image from 'next/image';
import {sports} from '@/lib/data';

const SportsCard = ({name,img} : {name:string; img:string}) => {
  return (
    <div className='flex-shrink-0-w-[155px] bg-white border border-gray-200 rounded-[18px] overflow-hidden cursor-pointer hover:border-green-600 transition-colors'>
        <div className="relative w-[155px] h-[88px] bg-green-50">
            <Image
            src={img}
            alt={name}
            fill
            className="object-cover"
            sizes="155px"
            />
        </div>

        <div className="px-3 py-2">
            <span className='text-[11px] font-bold text-gray-800'>{name}</span>
        </div>
      
    </div>
  )
}

export default function SportsMarquee() {
    const row1 = [...sports, ...sports, ...sports];
    const row2 = [...[...sports].reverse(), ...[...sports].reverse(), ...[...sports].reverse()];
    return (
        <section id="sports" className='bg-green-50 py-12 overflow-hidden' >
            <div className="text-center mb-9 px-5">
                <p className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                    Supported Sports
                </p>
                <h2 className="text-[clamp(22px,3vw,32px)] font-black text-gray-900">
                    Every Sport. Every Court. One Platform.
                </h2>
            </div>


            {/* Row 1 - scrolls left  */}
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
                        <SportsCard name={''} key={`r1-${i}`} {...s} />
                    ))}
                </div>

            </div>



            {/* Row 2 - scrolls right  */}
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
                        <SportsCard name={''} key={`r1-${i}`} {...s} />
                    ))}
                </div>

            </div>


        </section>
    )



}
