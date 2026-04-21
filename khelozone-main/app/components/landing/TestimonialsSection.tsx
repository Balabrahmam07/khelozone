import React from 'react'
import { testimonials } from '@/lib/data'

const TestimonialsSection = () => {
  return (
    <section className='bg-white py-16 px-5'>
        {/* Header  */}
        <div className="text-center mb-9">
            <p className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                Testimonials
            </p>
            <h2 className='text-[clamp(22px,3vw,32px) font-black text-gray-900'>
                Loved by Players &amp; Academies

            </h2>
        </div>

        {/* Masonry-style columns  */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 max-w-6xl mx-auto">
            {
                testimonials.map((t)=>(
                    <div
                    key={t.name} 
                    className="break-inside-avoid bg-white border-[1.5px] border-gray-200 rounded-[20px] p-5 mb-4 flex flex-col gap-3.5"
                    >
                        {/* Stars  */}
                        <div className="text-yellow-400 text-sm tracking-widest">★★★★★</div>

                        {/* Quote  */}
                        <div className="text-sm text-gray-600 leading-relaxed">&ldquo;{t.text}&rdquo;</div>

                        {/* Author  */}
                        <div className="flex items-center gap-3 border-t border-gray-100 pt-3.5">
                            <div
                                className="w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-black flex-shrink-0"
                                style={{ background: t.bg, color: t.fg }}
                            >
                                    {t.initials}
                            </div>

                            <div>
                                <div className="text-sm font-black text-gray-900">{t.name}</div>
                                <div className="text-xs text-gray-400">{t.role}</div>
                            </div> 

                        </div>

                    </div>
                ))
            }
        </div>

    </section>
  )
}

export default TestimonialsSection
