import React from 'react'
import {heroAvatars} from '@/lib/data'

const WelcomeSection = () => {
  return (
    <section className='relative text-center py-20 px-5 overflow-hidden bg-white'>

        {/* Radial glow */}
        <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[380px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(22,163,74,0.09), transparent 70%)",
        }}
        />


        {/* Headline  */}
        <h1 className='animate-fadeup [animate-delay:100ms] text-[clamp(32px,5.5vw,68px)] font-black leading-[1.06] text-gray-950 mb-5'>
            Book Your <span className='text-purple-500'>Game.</span>
            <br />
            Play More. <span className='text-purple-500'>Stress Less.</span>
        </h1>

        {/* Subtext  */}
        <p className='animate-fadeUp [animation-delay:200ms] text-[clamp(14px,1.5vw,18px)] text-gray-500 max-w-xl mx-auto mb-8 leading-relaxed'>
            KheloZone connects players with the best sports courts and academies near them — instantly.
        Badminton, Cricket, Football, Tennis and more. Find a court, book a slot, show up and play.
        </p>

        {/* Avatar row  */}
        <div className="animate-fadeup [animation-delay-300ms] flex items-center justify-center gap-3 mb-8 flex-wrap">
            <div className="flex">
                {heroAvatars.map((av, i) => (
                <div
                    key={i}
                    className="w-9 h-9 rounded-full border-[2.5px] border-white flex-shrink-0 -ml-2 first:ml-0 overflow-hidden"
                    style={{ background: av.bg, color: av.fg }}
                >
                    <img
                    src={av.img}
                    alt={av.initials}
                    className="w-full h-full object-cover rounded-full"
                    />
                </div>
                ))}
                 {/* Player count */}
                    <p className="animate-fadeUp [animation-delay:300ms] text-sm text-gray-500 mb-8 m-1.5">
                        <strong className="text-gray-900 font-black">10,000+</strong> happy players &amp; academies
                    </p>
            </div>
        </div>

        {/* Player count
        <p className="animate-fadeUp [animation-delay:300ms] text-sm text-gray-500 mb-8">
            <strong className="text-gray-900 font-black">10,000+</strong> happy players &amp; academies
        </p> */}

        {/* buttons  */}
        <div className="animate-fadeUp [animation-ddelay:400ms] flex items-center justify-center gap-3 flex-wrap">
            <button className='inline-flex items-center gap-2 bg-green-600 text-white font-black text-sm px-7 py-3.5 rounded-[18px] hover:bg-green-700 hover:scale-[1.03] transition-all shadow-[0_8px_24px_rgba(22,163,74,0.25)]'>
                Register as Player
            </button>
            <button className="inline-flex items-center gap-2 bg-white text-gray-800 font-black text-sm px-7 py-3.5 rounded-[18px] border-2 border-gray-200 hover:border-green-600 hover:scale-[1.03] transition-all">
                Register Academy
            </button>
        </div>
    </section>
  )
}

export default WelcomeSection
