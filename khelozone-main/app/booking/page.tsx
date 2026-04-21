// app/booking/page.tsx
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense } from 'react';

function BookingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // Get parameters from URL (handle both cases)
  const courtName = searchParams.get('court');
  const slotsParam = searchParams.get('slots');
  const slotCountParam = searchParams.get('slotCount');
  const pricePerSlot = searchParams.get('pricePerHour');
  
  // ✅ Fix: Try both 'totalPrice' and 'totalprice' (case insensitive)
  let totalPriceParam = searchParams.get('totalPrice');
  if (!totalPriceParam) {
    totalPriceParam = searchParams.get('totalprice'); // Try lowercase
  }
  if (!totalPriceParam) {
    totalPriceParam = searchParams.get('total'); // Try shorter version
  }
  
  // Parse multiple slots
  const selectedSlots = slotsParam ? slotsParam.split(',') : [];
  const name = courtName || 'Unknown';
  const slotCount = parseInt(slotCountParam || '0');
  const perSlotPrice = pricePerSlot || '₹0/hr';
  
  // ✅ Fix: Parse total price with fallback calculation
  let totalPrice = parseInt(totalPriceParam || '0');
  
  // If totalPrice is 0 but we have pricePerSlot and slotCount, calculate it
  if (totalPrice === 0 && perSlotPrice !== '₹0/hr' && slotCount > 0) {
    const extractNumericPrice = (priceString: string) => {
      const match = priceString.match(/₹(\d+)/);
      return match ? parseInt(match[1]) : 0;
    };
    const pricePerHour = extractNumericPrice(perSlotPrice);
    totalPrice = pricePerHour * slotCount;
  }
  
  // Calculate GST from total price
  const gst = Math.round(totalPrice * 0.18);
  const finalTotal = totalPrice + gst;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 text-green-600 hover:text-green-700"
        >
          ← Back to Courts
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6">
            <h1 className="text-2xl font-bold text-white">Confirm Your Booking</h1>
            <p className="text-white/90 mt-1">Review your slot details below</p>
          </div>
          
          <div className="p-6 space-y-6">
            {/* Venue Details */}
            <div className="space-y-4">
              <div className="border-b pb-3">
                <p className="text-sm text-gray-500">Venue</p>
                <p className="text-lg font-semibold text-gray-900">
                  {decodeURIComponent(name)}
                </p>
              </div>
              
              {/* Multiple Slots Display */}
              <div className="border-b pb-3">
                <p className="text-sm text-gray-500">Selected Time Slots</p>
                <div className="mt-2 space-y-1">
                  {selectedSlots.map((slot, index) => (
                    <p key={index} className="text-md font-semibold text-green-600">
                      {decodeURIComponent(slot)}
                    </p>
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Total Duration: {slotCount} hour(s)
                </p>
              </div>
              
              <div className="border-b pb-3">
                <p className="text-sm text-gray-500">Price Per Hour</p>
                <p className="text-lg font-semibold text-gray-900">
                  {decodeURIComponent(perSlotPrice)}
                </p>
              </div>
              
              <div className="border-b pb-3">
                <p className="text-sm text-gray-500">Date</p>
                <p className="text-lg font-semibold text-gray-900">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>

            {/* Price Summary */}
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Booking Amount ({slotCount} hour(s))</span>
                <span className="font-semibold">₹{totalPrice}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">GST (18%)</span>
                <span className="font-semibold">₹{gst}</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-900">Total Amount</span>
                  <span className="text-xl font-bold text-green-600">₹{finalTotal}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={() => router.back()}
                className="flex-1 py-3 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert(`Booking Confirmed for ${decodeURIComponent(name)}!\nSlots: ${selectedSlots.join(', ')}\nTotal Amount: ₹${finalTotal}`);
                }}
                className="flex-1 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700"
              >
                Confirm Booking (₹{finalTotal})
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <BookingContent />
    </Suspense>
  );
}