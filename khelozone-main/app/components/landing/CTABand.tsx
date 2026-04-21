import React from 'react'

const CTABand = () => {
  return (
    <section className='bg-purple-400 py-[72px] px-5 text-center'>
        <h2 className='text-[clamp(24px,3.5vw,40px)] font-black text-white mb-3'>
            Ready to Play?
        </h2>
        <p className='text-[15px] text-green-100 mb-8 max-w-lg mx-auto leading-relaxed'>
            Join 10,000+ players already booking courts on KheloZone, or list your academy and grow
        your bookings overnight.
        </p>
        <div className="flex items-center justify-center gap-3.5 flex-wrap">
            <button className="inline-flex items-center gap-2 bg-white text-green-700 font-black text-sm px-7 py-3.5 rounded-[18px] hover:bg-green-50 hover:scale-[1.03] transition-all">
                Register as Player
            </button>
            <button className="inline-flex items-center gap-2 bg-transparent text-white font-black text-sm px-7 py-3.5 rounded-[18px] border-[2.5px] border-green-300 hover:bg-green-700 hover:scale-[1.03] transition-all">
                Register Academy
            </button>
        </div>

    </section>
  )
}

export default CTABand
