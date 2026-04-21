import { features } from '@/lib/data'
// import { Icon } from 'lucide-react';
import React from 'react'

const FeaturesSection = () => {
  return (
    <section>
        {/* Header  */}
        <div className="text-center mb-9">
            <p className='text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-2'>
                Features
            </p>

            <h2 className='text-[clamp(22px,3vw,32px)] font-black text-gray-900'>
                Everything You Need to Play
            </h2>

        </div>

        {/* Grid  */}

        {/* <div className="grid grid-cols-[repeat(auto-fit, minmax(230px,1fr))] gap-4 max-w-6xl mx-auto"> */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-4 max-w-6xl mx-auto p-2.5">

            {
                features.map((f)=>{
                    const Icon = f.icon;
                    return(
                    <div
                    key={f.title} 
                    className="bg-white border-[1.5px] border-gray-200 rounded-[20px] p-6 transition-all hover:border-green-600 hover:-translate-y-0.5 cursor-default"
                    >
                        <div className="mb-2.5">
                            <Icon className="w-7 h-7 text-green-600" />
                        </div>
                        <div className="text-sm font-black text-gray-900 mb-1.5">{f.title}</div>
                        <div className="text-xs text-gray-500 leading-relaxed">{f.desc}</div>
                    </div>
                )})
            }
        </div>
    </section>
  )
}

export default FeaturesSection;
