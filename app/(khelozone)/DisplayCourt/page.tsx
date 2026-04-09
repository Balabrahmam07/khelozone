// app/display-court/page.tsx
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense, useState } from 'react';
import { courts, swimmingPoolsDetailed, Court } from '@/lib/data';
import Image from 'next/image';

const timeSlots = [
  "6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
  "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM"
];

// Single Card component for ALL sports (including Swimming) with MULTI-SLOT support
function SportCard({ court }: { court: Court }) {
  // ✅ CHANGE 1: Array state instead of single string (allows multiple slots)
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);
  const router = useRouter();

  // ✅ CHANGE 2: Toggle function to add/remove slots
  const toggleSlot = (slot: string) => {
    setSelectedSlots(prev => 
      prev.includes(slot) 
        ? prev.filter(s => s !== slot)  // Remove if already selected
        : [...prev, slot]                // Add if not selected
    );
  };

  // ✅ CHANGE 3: Extract numeric price from string (e.g., "₹350/hr" → 350)
  const extractNumericPrice = (priceString: string) => {
    const match = priceString.match(/₹(\d+)/);
    return match ? parseInt(match[1]) : 0;
  };

  const pricePerSlot = extractNumericPrice(court.price);
  const totalPrice = pricePerSlot * selectedSlots.length;

  const handleBook = () => {
    if (selectedSlots.length === 0) {
      alert('Please select at least one time slot');
      return;
    }
    
      
      router.push(
        `/booking?court=${encodeURIComponent(court.name)}&slots=${encodeURIComponent(selectedSlots.join(','))}&slotCount=${selectedSlots.length}&pricePerHour=${encodeURIComponent(court.price)}&totalPrice=${totalPrice}`
      );
  };

  

  return (
    <div className="group w-full bg-white border border-gray-200 rounded-[20px] overflow-hidden cursor-pointer transition-all hover:border-green-600 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(22,163,74,0.12)]" >
      {/* Image */}
      <div className="relative w-full h-[200px] bg-green-50 overflow-hidden">
        <Image 
          src={court.img} 
          alt={court.name} 
          fill 
          className="object-cover transition-transform duration-300 group-hover:scale-105" 
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
        />
        {court.tag && (
          <span
            className="absolute top-2.5 left-2.5 text-[10px] font-bold text-white px-2.5 py-1 rounded-full z-10"
            style={{ background: court.tagColor }}
          >
            {court.tag}
          </span>
        )}
        <span className="absolute top-2.5 right-2.5 text-[10px] font-bold text-white bg-black/50 px-2.5 py-1 rounded-full z-10">
          ⭐ {court.rating}
        </span>
      </div>

      {/* Body */}
      <div className="p-4">
        <div className="text-[16px] font-black text-gray-900 leading-snug mb-1">{court.name}</div>
        <div className="text-[12px] text-gray-400 mb-2">
          {court.sport} · Hyderabad · {court.dist}
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-lg font-black text-green-600">{court.price}</span>
          <span className={`text-[11px] ${court.slots <= 2 ? "font-bold text-red-600" : "font-semibold text-gray-500"}`}>
            {court.slots} slots left
          </span>
        </div>

        {/* Time Slots - MULTI-SELECT ENABLED */}
        <div className="mb-3">
          <p className="text-[11px] font-semibold text-gray-700 mb-2">
            Select Time Slots:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {timeSlots.slice(0, 6).map((slot) => (
              <button
                key={slot}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSlot(slot);  // ✅ CHANGE 5: Use toggle instead of single select
                }}
                className={`text-[10px] px-2 py-1 rounded border transition-colors ${
                  selectedSlots.includes(slot)  // ✅ CHANGE 6: Check if in array
                    ? 'border-green-500 bg-green-500 text-white font-semibold'
                    : 'border-gray-300 text-gray-600 hover:border-green-400 hover:bg-green-50'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
          
          
        </div>

        {/* Dynamic button text based on selected slots */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleBook();
          }}
          className={`block w-full py-2.5 text-white text-xs font-black rounded-xl transition-colors ${
            selectedSlots.length > 0
              ? 'bg-green-600 hover:bg-green-700'
              : 'bg-black hover:bg-gray-800'
          }`}
        >
          {selectedSlots.length > 0 
            ? `Book ${selectedSlots.length} Slot${selectedSlots.length > 1 ? 's' : ''} (₹${totalPrice})` 
            : 'Select Slots to Book'}
        </button>
      </div>
    </div>
  );
}

function DisplayCourtContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get('name');
  const sportName = name ? decodeURIComponent(name) : '';

  // Convert swimming pool data to Court format
  const getSportData = () => {
    if (sportName === 'Swimming') {
      // Convert swimmingPoolsDetailed to match Court interface
      const convertedPools = swimmingPoolsDetailed.map(pool => ({
        name: pool.name,
        sport: 'Swimming',
        dist: pool.distance,
        rating: pool.rating.toString(),
        price: `₹${pool.pricePerHour}/hr`,
        slots: pool.availableSlots,
        tag: pool.isIndoor ? "Indoor" : "Outdoor",
        tagColor: pool.isIndoor ? "#2563eb" : "#f59e0b",
        img: pool.img
      }));
      return { data: convertedPools, type: 'sport' };
    } else {
      const filteredCourts = courts.filter(court => court.sport === sportName);
      return { data: filteredCourts, type: 'sport' };
    }
  };

  const getBackgroundColor = () => {
    switch(sportName) {
      case 'Cricket':
        return 'bg-gradient-to-br from-green-50 to-emerald-100';
      case 'Football':
        return 'bg-gradient-to-br from-green-50 to-lime-100';
      case 'Basketball':
        return 'bg-gradient-to-br from-orange-50 to-amber-100';
      case 'Tennis':
        return 'bg-gradient-to-br from-yellow-50 to-green-50';
      case 'Swimming':
        return 'bg-gradient-to-br from-blue-50 to-cyan-100';
      case 'Badminton':
        return 'bg-gradient-to-br from-purple-50 to-pink-100';
      case 'Volleyball':
        return 'bg-gradient-to-br from-yellow-50 to-orange-100';
      default:
        return 'bg-gray-50';
    }
  };

  const { data } = getSportData();
  const displayName = sportName === 'Swimming' ? 'Pools' : 'Courts';

  if (!sportName) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-lg text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">No Sport Selected</h1>
          <p className="text-gray-600 mb-4">Please go back and select a sport.</p>
          <button
            onClick={() => window.location.href = '/user'}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className={`relative ${getBackgroundColor()} min-h-screen py-12`}>
      {/* Header */}
      <div className="text-center mb-8 px-4">
        <div className="inline-block bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-8 rounded-lg shadow-lg mb-4">
          <h1 className="font-bold text-4xl">{sportName} {displayName}</h1>
        </div>
        <p className="text-gray-600 text-lg">Find the best {sportName} {displayName.toLowerCase()} near you</p>
        <p className="text-gray-500 text-sm mt-2">
          {data.length} {data.length === 1 ? 'venue' : 'venues'} available
        </p>
      </div>

      {/* Grid System */}
      <div className="container mx-auto px-4">
        {data.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-white p-8 rounded-lg shadow-lg inline-block">
              <p className="text-gray-500 text-lg">No {sportName} {displayName.toLowerCase()} found in your area</p>
              <p className="text-gray-400 text-sm mt-2">Try checking back later for new listings</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((court, index) => (
              <SportCard key={index} court={court} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function DisplayCourt() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <DisplayCourtContent />
    </Suspense>
  );
}