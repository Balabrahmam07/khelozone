'use client';

import { useState, useMemo, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronRight, ChevronLeft, Check, Clock, MapPin, CalendarDays, ShieldCheck, User, Mail, Phone, Zap, Ticket } from 'lucide-react';

interface BookingData {
  courtName: string;
  date: string;
  times: string[];
  lanes: string[];
  name: string;
  email: string;
  phone: string;
  price: number;
}

const laneFeatures: Record<string, { features: string[], price: number }> = {
  'Court 1 (Premium)': { features: ['Premium synthetic surface', 'LED floodlights', 'Live scoring screen'], price: 800 },
  'Court 2 (Standard)': { features: ['Standard synthetic surface', 'LED floodlights', 'Referee stand'], price: 500 },
  'Court 3 (Indoor)': { features: ['Wooden flooring', 'Indoor AC', 'Viewing gallery'], price: 600 },
  'Practice Net A': { features: ['Bowling machine', 'Turf pitch', 'Covered nets'], price: 300 },
  'Practice Net B': { features: ['Cement pitch', 'Open air'], price: 200 },
  'Pool Lane 1': { features: ['Fast lane', 'Olympic standard', 'Starting block'], price: 400 },
};

function BookingWizardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [notificationSent, setNotificationSent] = useState(false);

  // Dynamically reading court details directly from the URL to map universally to any court clicked
  const courtName = searchParams.get('court') || 'Premium Sports Venue';
  const totalPrice = searchParams.get('totalPrice') || '500';
  const prefillTime = searchParams.get('slots') || '';
  const priceValue = parseInt(totalPrice.replace(/[^\d]/g, '')) || 500;
  const basePricePerHour = parseInt(searchParams.get('pricePerHour')?.replace(/[^\d]/g, '') || '500');
  const initialTimes = prefillTime ? prefillTime.split(',').map(t => t.split(' - ')[0].trim()).filter(Boolean) : [];

  const calculatePrice = (selectedTimes: string[], selectedLanes: string[]) => {
    const numTimes = Math.max(1, selectedTimes.length);
    if (selectedLanes.length === 0) return numTimes * basePricePerHour;
    const lanesTotal = selectedLanes.reduce((sum, lane) => sum + (laneFeatures[lane]?.price || basePricePerHour), 0);
    return numTimes * lanesTotal;
  };

  const [bookingData, setBookingData] = useState<BookingData>({
    courtName,
    date: '',
    times: initialTimes,
    lanes: [],
    name: '',
    email: '',
    phone: '',
    price: calculatePrice(initialTimes, []),
  });

  const generateDates = () => {
    const dates = [];
    for (let i = 0; i < 14; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      dates.push({
        id: date.toISOString().split('T')[0],
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNum: date.getDate(),
        monthName: date.toLocaleDateString('en-US', { month: 'short' }),
      });
    }
    return dates;
  };

  const dates = useMemo(() => generateDates(), []);

  const generateTimeSlots = (selectedDate: string) => {
    const slots = [];
    const now = new Date();
    // Use local date string to avoid UTC timezone issues if possible, but keep consistent with date IDs
    const todayStr = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().split('T')[0];
    const isToday = !selectedDate || selectedDate === todayStr || selectedDate === now.toISOString().split('T')[0];
    const currentHour = now.getHours();

    for (let hour = 8; hour <= 21; hour++) {
      if (isToday && hour <= currentHour) continue; // Hide past and current hours

      const time = hour > 12 ? `${hour - 12}:00 PM` : hour === 12 ? '12:00 PM' : `${hour}:00 AM`;
      
      const allLanes = Object.keys(laneFeatures);
      const bookedLanes: string[] = [];
      
      if (hour === 13 || hour === 19) {
        bookedLanes.push(...allLanes); // fully booked
      } else if (hour % 3 === 0) {
        bookedLanes.push(allLanes[0], allLanes[2]); // Court 1 and 3 booked
      } else if (hour % 2 === 0) {
        bookedLanes.push(allLanes[1]); // Court 2 booked
      }
      
      const availableCourts = allLanes.length - bookedLanes.length;
      const status = availableCourts === 0 ? 'Booked' : 'Available';
      
      slots.push({ id: time, time, price: `Rs ${basePricePerHour}/hr`, status, availableCourts, bookedLanes });
    }
    return slots;
  };

  const timeSlots = useMemo(() => generateTimeSlots(bookingData.date), [basePricePerHour, bookingData.date]);

  const renderStepIndicator = () => (
    <div className="relative flex items-center justify-center gap-4 sm:gap-8 mb-12 z-20">
      {[1, 2, 3].map((num) => (
        <div key={num} className="flex items-center gap-2 sm:gap-4">
          <div className={`flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full font-bold text-sm shadow-lg transition-all duration-500 backdrop-blur-md ${step >= num ? 'bg-teal-500 text-white ring-4 ring-teal-500/30' : 'bg-white/40 text-slate-500 dark:bg-slate-800/40 dark:text-slate-400'}`}>
            {step > num ? <Check size={24} /> : num}
          </div>
          <div className="hidden sm:block text-center">
            <p className={`text-xs font-bold uppercase tracking-wider ${step >= num ? 'text-teal-600 dark:text-teal-400' : 'text-slate-500 dark:text-slate-400'}`}>
              {num === 1 ? 'Date & Time' : num === 2 ? 'Lane / Court' : 'Details'}
            </p>
          </div>
          {num < 3 && (
            <div className={`h-1 w-8 sm:w-16 rounded-full mx-1 transition-all duration-500 ${step > num ? 'bg-teal-500 shadow-[0_0_10px_rgba(20,184,166,0.6)]' : 'bg-slate-200/50 dark:bg-slate-700/50'}`} />
          )}
        </div>
      ))}
    </div>
  );

  const handleConfirmBooking = async () => {
    if (!bookingData.date || bookingData.times.length === 0) return alert('Please select date and time');
    if (step === 1) {
      setStep(2);
      return;
    }
    if (bookingData.lanes.length === 0) return alert('Please select at least one court/lane');
    if (step === 2) {
      setStep(3);
      return;
    }
    if (!bookingData.name || !bookingData.email || !bookingData.phone) return alert('Please fill in all details');

    setLoading(true);
    try {
      // Since the application uses a Static HTML Export for GitHub Pages,
      // API routes are not supported. Simulating a successful booking locally.
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setNotificationSent(true);
      setStep(4);
    } catch (error) {
      console.error('Error:', error);
      setStep(4);
    }
    setLoading(false);
  };

  if (step === 4) {
    return (
      <div className="min-h-screen relative flex flex-col pt-20 pb-12 selection:bg-teal-500/30">
        <div className="fixed inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1554068865-24cecd4e34b8?q=80&w=2070')] bg-cover bg-center" />
        <div className="fixed inset-0 -z-10 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-2xl" />

        <div className="max-w-2xl mx-auto px-4 w-full relative z-10">
          {renderStepIndicator()}
          <div className="rounded-[36px] border border-white/40 bg-white/60 p-8 sm:p-12 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/60 text-center space-y-8 animate-fadeup transition-all">
            <div className="flex justify-center animate-bounce">
              <div className="w-24 h-24 bg-gradient-to-tr from-emerald-400 to-teal-500 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.4)]">
                <Check size={48} className="text-white" />
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500 mb-3">Booking Confirmed!</h2>
              <p className="text-slate-600 dark:text-slate-300 text-lg">You&apos;re all set to play at <span className="font-bold text-slate-900 dark:text-white">{bookingData.courtName}</span>.</p>
            </div>

            <div className="rounded-[24px] border border-teal-200/50 bg-teal-50/50 p-6 backdrop-blur-md dark:border-teal-500/20 dark:bg-teal-500/10 text-left space-y-4">
              <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2"><Ticket className="h-5 w-5 text-teal-500" /> Booking Details</div>
              <div className="text-sm space-y-3 text-slate-700 dark:text-slate-300">
                <p className="flex justify-between border-b border-slate-200/50 dark:border-slate-700/50 pb-2"><span>Date:</span> <span className="font-bold">{new Date(bookingData.date).toLocaleDateString()}</span></p>
                <p className="flex justify-between border-b border-slate-200/50 dark:border-slate-700/50 pb-2"><span>Time:</span> <span className="font-bold">{bookingData.times.join(', ')}</span></p>
                <p className="flex justify-between border-b border-slate-200/50 dark:border-slate-700/50 pb-2"><span>Lane(s):</span> <span className="font-bold">{bookingData.lanes.join(', ')}</span></p>
                <p className="flex justify-between pt-1 text-lg font-black text-teal-600 dark:text-teal-400"><span>Total Paid:</span> <span>Rs {bookingData.price}</span></p>
              </div>
            </div>

            {notificationSent && (
              <div className="rounded-2xl bg-emerald-500/10 p-4 flex items-center gap-3 text-sm font-semibold text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                <Check size={20} /> Confirmation sent to {bookingData.email}
              </div>
            )}

            <button onClick={() => router.push('/explore')} className="w-full px-6 py-4 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-2xl font-bold shadow-[0_10px_30px_-10px_rgba(20,184,166,0.5)] hover:shadow-[0_10px_30px_-10px_rgba(20,184,166,0.7)] hover:-translate-y-1 transition-all duration-300">
              Explore More Venues
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative flex flex-col pt-20 pb-12 selection:bg-teal-500/30">
      {/* Glassmorphism Background Layer */}
      <div className="fixed inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1554068865-24cecd4e34b8?q=80&w=2070')] bg-cover bg-center" />
      <div className="fixed inset-0 -z-10 bg-slate-100/80 dark:bg-slate-950/80 backdrop-blur-2xl" />

      <div className="max-w-4xl mx-auto px-4 w-full relative z-10">
        {renderStepIndicator()}

        <div className="rounded-[28px] border border-white/40 bg-white/50 p-6 mb-8 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/50 flex flex-wrap items-center justify-between gap-4 animate-fadeup transition-all">
          <div>
            <p className="text-xs font-bold tracking-widest text-teal-600 dark:text-teal-400 uppercase mb-1">Reserving court at</p>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">{bookingData.courtName}</h1>
          </div>
          <div className="rounded-full bg-teal-500/10 px-4 py-2 text-sm font-bold text-teal-700 dark:text-teal-300 border border-teal-500/20 backdrop-blur-md">
            {bookingData.price ? `Rs ${bookingData.price}/hr` : 'Dynamic Pricing'}
          </div>
        </div>

        {step === 1 && (
          <div className="rounded-[32px] border border-white/40 bg-white/60 p-6 sm:p-8 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/60 space-y-8 animate-fadeup transition-all" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
            <div>
              <div className="flex items-center gap-2 mb-5 text-slate-900 dark:text-white"><CalendarDays className="h-5 w-5 text-teal-500" /><h3 className="font-bold text-lg">Select Date</h3></div>
              <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide p-2" style={{ scrollbarWidth: 'none' }}>
                {dates.map((date) => (
                  <button key={date.id} onClick={() => setBookingData({ ...bookingData, date: date.id })} className={`flex-shrink-0 w-20 rounded-2xl border p-4 text-center transition-all duration-300 hover:-translate-y-1 ${bookingData.date === date.id ? 'border-teal-500 bg-teal-500 shadow-[0_0_20px_rgba(20,184,166,0.4)] text-white' : 'border-white/50 bg-white/40 text-slate-700 hover:bg-white/80 hover:border-teal-400 dark:border-white/5 dark:bg-slate-800/40 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:border-teal-400'}`}>
                    <div className="text-xs font-bold opacity-80">{date.dayName}</div>
                    <div className="text-2xl font-black my-1">{date.dayNum}</div>
                    <div className="text-xs font-semibold opacity-80">{date.monthName}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-5 text-slate-900 dark:text-white"><Clock className="h-5 w-5 text-teal-500" /><h3 className="font-bold text-lg">Select Time Slot</h3></div>
              <div className="flex flex-wrap gap-3">
                {timeSlots.map((slot) => {
                  const isSelected = bookingData.times.includes(slot.id);
                  return (
                    <button
                      key={slot.id}
                      onClick={() => {
                        if (slot.status !== 'Available') return;
                        const newTimes = isSelected
                          ? bookingData.times.filter(t => t !== slot.id)
                          : [...bookingData.times, slot.id];
                        setBookingData({ ...bookingData, times: newTimes, price: calculatePrice(newTimes, bookingData.lanes) });
                      }}
                      disabled={slot.status !== 'Available'}
                      className={`relative flex flex-col items-center justify-center min-w-[100px] sm:min-w-[110px] px-3 py-2.5 rounded-xl border transition-all duration-200 ${isSelected ? 'border-green-500 bg-green-500 shadow-lg shadow-green-500/30 scale-105 text-white' : slot.status === 'Available' ? 'border-green-500/30 bg-white/80 text-green-700 hover:border-green-500 hover:bg-green-50 dark:border-green-400/30 dark:bg-slate-900/60 dark:text-green-400 dark:hover:border-green-400 dark:hover:bg-green-900/30' : 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-500'}`}
                    >
                      <div className={`font-bold text-sm tracking-wide ${slot.status === 'Booked' && !isSelected ? 'text-slate-400 dark:text-slate-500' : ''}`}>{slot.time}</div>
                      {slot.status === 'Available' && !isSelected && (
                        <div className="text-[10px] font-semibold text-green-600/70 dark:text-green-400/70 mt-0.5">{slot.availableCourts} Courts</div>
                      )}
                      {isSelected && (
                        <div className="text-[10px] font-semibold text-green-100 mt-0.5">{slot.availableCourts} Courts</div>
                      )}
                      {slot.status === 'Booked' && (
                        <div className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 mt-0.5 line-through">Sold Out</div>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="rounded-[32px] border border-white/40 bg-white/60 p-6 sm:p-8 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/60 animate-fadeup transition-all" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
            <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white"><MapPin className="h-5 w-5 text-teal-500" /><h3 className="font-bold text-lg">Select Specific Court / Lane</h3></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {Object.keys(laneFeatures).map((lane) => {
                const isSelected = bookingData.lanes.includes(lane);
                const selectedSlotObjects = timeSlots.filter(s => bookingData.times.includes(s.id));
                const isDisabled = selectedSlotObjects.some(s => s.bookedLanes.includes(lane));

                return (
                  <button
                    key={lane}
                    onClick={() => {
                      if (isDisabled) return;
                      const newLanes = isSelected ? bookingData.lanes.filter(l => l !== lane) : [...bookingData.lanes, lane];
                      setBookingData({ ...bookingData, lanes: newLanes, price: calculatePrice(bookingData.times, newLanes) });
                    }}
                    className={`relative overflow-hidden p-5 rounded-2xl text-left transition-all duration-300 border ${isSelected ? 'border-teal-500 bg-teal-50/80 shadow-[0_0_20px_rgba(20,184,166,0.2)] dark:bg-teal-500/10' : isDisabled ? 'border-white/10 bg-slate-100/30 text-slate-400 opacity-60 cursor-not-allowed dark:bg-slate-900/30 dark:text-slate-600' : 'border-white/50 bg-white/40 hover:-translate-y-1 hover:bg-white/80 hover:border-teal-400 dark:border-white/5 dark:bg-slate-800/40 dark:hover:bg-slate-800/80 dark:hover:border-teal-400'}`}>
                    <div className="flex items-center justify-between">
                      <div className={`font-bold text-lg ${isDisabled && !isSelected ? 'text-slate-400 dark:text-slate-600' : 'text-slate-900 dark:text-white'}`}>{lane}</div>
                      {isSelected && <ShieldCheck className="h-5 w-5 text-teal-500" />}
                    </div>
                    <div className={`text-sm mt-1 font-medium flex items-center justify-between`}>
                      <div className={`flex items-center gap-1 ${isDisabled && !isSelected ? 'text-slate-400 dark:text-slate-500' : 'text-teal-600 dark:text-teal-400'}`}>
                        <div className={`w-2 h-2 rounded-full ${isDisabled && !isSelected ? 'bg-slate-300 dark:bg-slate-600' : 'bg-teal-500 animate-pulse'}`} />
                        {isDisabled && !isSelected ? 'Unavailable' : 'Available Now'}
                      </div>
                      <span className="font-bold text-slate-700 dark:text-slate-300">Rs {laneFeatures[lane]?.price}/hr</span>
                    </div>
                    <div className={`text-xs mt-3 space-y-1.5 ${isDisabled && !isSelected ? 'text-slate-400 dark:text-slate-600' : 'text-slate-500 dark:text-slate-400'}`}>
                      {laneFeatures[lane]?.features.map((feature) => (
                        <div key={feature}>✓ {feature}</div>
                      ))}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="rounded-[32px] border border-white/40 bg-white/60 p-6 sm:p-8 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/60 space-y-8 animate-fadeup transition-all" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
            <div>
              <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white"><User className="h-5 w-5 text-teal-500" /><h3 className="font-bold text-lg">Player Details</h3></div>
              <div className="grid grid-cols-1 gap-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input type="text" placeholder="Full Name" value={bookingData.name} onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })} className="w-full rounded-2xl border border-white/40 bg-white/50 pl-11 pr-5 py-4 text-slate-900 placeholder-slate-500 backdrop-blur-md transition-all focus:border-teal-500 focus:bg-white/80 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-slate-900/50 dark:text-white dark:placeholder-slate-400 dark:focus:bg-slate-900/80 shadow-sm" />
                </div>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input type="email" placeholder="Email Address" value={bookingData.email} onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })} className="w-full rounded-2xl border border-white/40 bg-white/50 pl-11 pr-5 py-4 text-slate-900 placeholder-slate-500 backdrop-blur-md transition-all focus:border-teal-500 focus:bg-white/80 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-slate-900/50 dark:text-white dark:placeholder-slate-400 dark:focus:bg-slate-900/80 shadow-sm" />
                </div>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input type="tel" placeholder="Phone Number" value={bookingData.phone} onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })} className="w-full rounded-2xl border border-white/40 bg-white/50 pl-11 pr-5 py-4 text-slate-900 placeholder-slate-500 backdrop-blur-md transition-all focus:border-teal-500 focus:bg-white/80 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-white/10 dark:bg-slate-900/50 dark:text-white dark:placeholder-slate-400 dark:focus:bg-slate-900/80 shadow-sm" />
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-teal-200/50 bg-teal-50/50 p-6 backdrop-blur-md dark:border-teal-500/20 dark:bg-teal-500/10 shadow-inner">
              <div className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2"><Zap className="h-4 w-4 text-teal-500" /> Checkout Summary</div>
              <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                <div className="flex justify-between">
                  <span>Court:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{bookingData.courtName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{new Date(bookingData.date).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Time:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{bookingData.times.join(', ')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Lane(s):</span>
                  <span className="font-bold text-slate-900 dark:text-white">{bookingData.lanes.join(', ')}</span>
                </div>
                <div className="border-t border-teal-200 dark:border-teal-800 my-3 pt-3 flex justify-between font-black text-lg">
                  <span>Total:</span>
                  <span className="text-teal-600 dark:text-teal-400">Rs {bookingData.price}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {step < 4 && (
          <div className="flex flex-col-reverse sm:flex-row gap-4 justify-between mt-8 animate-fadeup transition-all" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
            <button onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1} className={`flex-1 sm:flex-none sm:w-1/3 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-bold transition-all duration-300 shadow-md ${step === 1 ? 'bg-white/20 text-slate-400 cursor-not-allowed dark:bg-slate-800/20 dark:text-slate-600 border border-transparent' : 'bg-white/60 text-slate-700 hover:bg-white/90 hover:-translate-y-0.5 border border-white/40 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-800/90 dark:border-white/10 backdrop-blur-md'}`}>
              <ChevronLeft size={20} /> Back
            </button>
            <button onClick={handleConfirmBooking} disabled={loading} className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-2xl font-bold shadow-[0_10px_20px_-10px_rgba(20,184,166,0.5)] hover:shadow-[0_10px_30px_-10px_rgba(20,184,166,0.7)] hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0">
              {loading ? <span className="animate-pulse">Processing Booking...</span> : step === 3 ? 'Confirm & Pay' : 'Next Step'} {!loading && <ChevronRight size={20} />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BookingWizard() {
  return (
    <Suspense fallback={
      <div className="min-h-screen relative flex items-center justify-center">
        <div className="fixed inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1554068865-24cecd4e34b8?q=80&w=2070')] bg-cover bg-center" />
        <div className="fixed inset-0 -z-10 bg-slate-100/80 dark:bg-slate-950/80 backdrop-blur-2xl" />
        <div className="flex flex-col items-center gap-4 animate-pulse">
          <div className="h-12 w-12 rounded-full border-4 border-teal-500 border-t-transparent animate-spin" />
          <p className="text-slate-600 font-bold dark:text-slate-300">Loading Wizard...</p>
        </div>
      </div>
    }>
      <BookingWizardContent />
    </Suspense>
  );
}
