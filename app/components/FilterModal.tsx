'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Sliders, X, DollarSign, Star } from 'lucide-react';

const areas = ['All areas', 'Hitech City', 'Gachibowli', 'Madhapur', 'Jubilee Hills', 'Kondapur'];

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FilterModal({ isOpen, onClose }: FilterModalProps) {
  const router = useRouter();
  const [selectedArea, setSelectedArea] = useState('All areas');
  const [priceRange, setPriceRange] = useState(1000);
  const [rating, setRating] = useState(4.2);

  const handleFindSlots = () => {
    const params = new URLSearchParams();
    if (selectedArea !== 'All areas') {
      params.append('area', selectedArea);
    }
    params.append('price', priceRange.toString());
    params.append('rating', rating.toString());
    
    const url = `/near-me?${params.toString()}`;
    router.push(url);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/50 backdrop-blur-sm sm:items-center sm:justify-center">
      <div className="w-full rounded-t-3xl bg-white p-6 shadow-2xl dark:bg-slate-900 sm:max-w-2xl sm:rounded-3xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-teal-100 p-2 dark:bg-teal-900">
              <Sliders className="h-5 w-5 text-teal-600 dark:text-teal-300" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Filter Venues</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Find slots that match your preferences</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="h-5 w-5 text-slate-600 dark:text-slate-300" />
          </button>
        </div>

        {/* Filters */}
        <div className="space-y-6">
          {/* Area Selection */}
          <div>
            <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <MapPin className="h-4 w-4 text-teal-600" />
              Select Area
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {areas.map((area) => (
                <button
                  key={area}
                  onClick={() => setSelectedArea(area)}
                  className={`rounded-full border-2 px-4 py-2 text-sm font-bold transition shadow-sm ${
                    selectedArea === area
                      ? 'border-teal-500 bg-teal-500 text-white dark:border-teal-400 dark:bg-teal-600 dark:text-white'
                      : 'border-slate-300 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:hover:border-slate-500 dark:hover:bg-slate-700'
                  }`}
                  title={area === 'All areas' ? 'Show venues from all areas' : `Show venues in ${area}`}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <label className="mb-3 flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white">
              <span className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-teal-600" />
                Price Range
              </span>
              <span className="rounded-full bg-teal-100 px-3 py-1 text-sm font-semibold text-teal-700 dark:bg-teal-900/30 dark:text-teal-300">
                Up to Rs {priceRange}/hr
              </span>
            </label>
            <input
              type="range"
              min="200"
              max="1200"
              step="50"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full"
            />
            <div className="mt-2 flex justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Rs 200</span>
              <span>Rs 1200</span>
            </div>
          </div>

          {/* Rating Filter */}
          <div>
            <label className="mb-3 flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white">
              <span className="flex items-center gap-2">
                <Star className="h-4 w-4 text-teal-600" />
                Minimum Rating
              </span>
              <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300">
                {rating.toFixed(1)} ★
              </span>
            </label>
            <input
              type="range"
              min="3.5"
              max="5"
              step="0.1"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="w-full"
            />
            <div className="mt-2 flex justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>3.5 ★</span>
              <span>5.0 ★</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-full bg-slate-200 px-6 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-300 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600 shadow-md"
          >
            Cancel
          </button>
          <button
            onClick={handleFindSlots}
            className="flex-1 rounded-full bg-teal-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-700 shadow-md"
          >
            Find Slots
          </button>
        </div>
      </div>
    </div>
  );
}
