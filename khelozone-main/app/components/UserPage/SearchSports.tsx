import React from 'react';

const SearchSports = () => {
  return (
    <section className="w-full rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 py-16 px-4 flex flex-col items-center justify-center font-sans">
      
      {/* Header Text */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          Book Your Sport Court in 60 Seconds
        </h1>
        <p className="text-green-100/90 text-sm md:text-base font-medium">
          Badminton · Cricket · Football · Pickleball · and 15 more sports across Hyderabad
        </p>
      </div>
      
        {/* Search Bar Container - Glassmorphism */}
        <div className="w-full max-w-4xl flex flex-col md:flex-row bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-white/20 group">
        
        {/* Search Input */}
        <div className="flex-grow flex items-center bg-transparent hover:bg-white/30 transition-all duration-300 focus-within:bg-white/50 relative">
            <div className="pl-6 text-gray-500 group-focus-within:text-green-600 transition-all duration-300">
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
            </div>
            <input 
            type="text" 
            placeholder="Search sport or venue..." 
            className="w-full px-4 py-4 text-gray-700 bg-transparent focus:outline-none placeholder-gray-400 hover:placeholder-gray-500 transition-colors"
            />
        </div>
        
        {/* Vertical Divider */}
        <div className="hidden md:block w-px bg-gray-200 group-hover:bg-green-300 transition-all duration-300"></div>
        
        {/* Location Dropdown */}
        <div className="flex items-center bg-transparent hover:bg-white/30 transition-all duration-300 border-t md:border-t-0 border-gray-200 relative">
            <select className="w-full md:w-auto pl-6 pr-10 py-4 text-gray-600 bg-transparent focus:outline-none cursor-pointer appearance-none hover:text-green-600 transition-colors">
            <option>Near me</option>
            <option>Gachibowli</option>
            <option>Jubilee Hills</option>
            <option>Kukatpally</option>
            </select>
            <div className="absolute right-4 pointer-events-none text-gray-400 group-hover:text-green-500 transition-all duration-300">
            <svg className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
            </svg>
            </div>
        </div>
        
        {/* Submit Button with Ripple Effect */}
        <button className="
            relative
            bg-gradient-to-r from-green-500 to-emerald-600
            hover:from-green-600 hover:to-emerald-700
            active:scale-95
            text-white font-semibold px-8 py-4 
            transition-all duration-300 
            focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2
            overflow-hidden
            group/btn
        ">
            <span className="relative z-10 flex items-center gap-2">
            Find Slots
            <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
            </svg>
            </span>
            {/* Ripple effect background */}
            <div className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-20 transition-opacity"></div>
        </button>

        </div>
      
    </section>
  );
}

export default SearchSports;