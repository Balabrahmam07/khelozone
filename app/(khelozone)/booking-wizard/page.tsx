'use client';

import { useState, useMemo, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronRight, ChevronLeft, Check, Clock, MapPin, CalendarDays, ShieldCheck, User, Mail, Phone, Zap, Ticket } from 'lucide-react';

export const dynamic = 'force-dynamic';

interface BookingData {
  courtName: string;
  date: string;
  time: string;
  lane: string;
  name: string;
  email: string;
  phone: string;
  price: number;
}

const laneFeatures: Record<string, string[]> = {
  'Court 1 (Premium)': ['Premium synthetic surface', 'LED floodlights', 'Live scoring screen'],
  'Court 2 (Standard)': ['Standard synthetic surface', 'LED floodlights', 'Referee stand'],
  'Court 3 (Indoor)': ['Wooden flooring', 'Indoor AC', 'Viewing gallery'],
  'Practice Net A': ['Bowling machine', 'Turf pitch', 'Covered nets'],
  'Practice Net B': ['Cement pitch', 'Open air'],
  'Pool Lane 1': ['Fast lane', 'Olympic standard', 'Starting block'],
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

  const [bookingData, setBookingData] = useState<BookingData>({
    courtName,
    date: '',
    time: prefillTime.split(' - ')[0] || '',
    lane: '',
    name: '',
    email: '',
    phone: '',
    price: priceValue,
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

  const generateTimeSlots = () => {
    const bookedSlots = ['1:00 PM', '4:00 PM', '7:00 PM']; 
    const slots = [];
    for (let hour = 8; hour <= 21; hour++) {
      const time = hour > 12 ? `${hour - 12}:00 PM` : hour === 12 ? '12:00 PM' : `${hour}:00 AM`;
      const status = bookedSlots.includes(time) ? 'Booked' : 'Available';
      slots.push({ id: time, time, price: `Rs ${bookingData.price}/hr`, status });
    }
    return slots;
  };

  const timeSlots = useMemo(() => generateTimeSlots(), [bookingData.price]);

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
    if (!bookingData.date || !bookingData.time) return alert('Please select date and time');
    if (step === 1) {
      setStep(2);
      return;
    }
    if (!bookingData.lane) return alert('Please select a lane');
    if (step === 2) {
      setStep(3);
      return;
    }
    if (!bookingData.name || !bookingData.email || !bookingData.phone) return alert('Please fill in all details');

    setLoading(true);
    try {
      const response = await fetch('/api/send-booking-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          booking_details: {
            booking_id: `BK${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
            court_name: bookingData.courtName,
            date: bookingData.date,
            time: bookingData.time,
            lanes: bookingData.lane,
            user_name: bookingData.name,
            user_email: bookingData.email,
            phone_number: bookingData.phone,
            total_price: bookingData.price,
          },
          send_email: true,
          send_whatsapp: true
        }),
      });

      if (!response.ok) {
        throw new Error(`API returned status: ${response.status}`);
      }

      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        setNotificationSent(data.success);
      } else {
        setNotificationSent(false);
      }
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
                <p className="flex justify-between border-b border-slate-200/50 dark:border-slate-700/50 pb-2"><span>Time:</span> <span className="font-bold">{bookingData.time}</span></p>
                <p className="flex justify-between border-b border-slate-200/50 dark:border-slate-700/50 pb-2"><span>Lane:</span> <span className="font-bold">{bookingData.lane}</span></p>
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
              <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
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
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {timeSlots.map((slot) => (
                  <button key={slot.id} onClick={() => slot.status === 'Available' && setBookingData({ ...bookingData, time: slot.id })} disabled={slot.status !== 'Available'} className={`relative overflow-hidden rounded-2xl border p-4 text-center transition-all duration-300 ${bookingData.time === slot.id ? 'border-teal-500 bg-teal-500 shadow-[0_0_20px_rgba(20,184,166,0.4)] text-white hover:-translate-y-1' : slot.status === 'Available' ? 'border-white/50 bg-white/40 text-slate-700 hover:bg-white/80 hover:border-teal-400 hover:-translate-y-1 dark:border-white/5 dark:bg-slate-800/40 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:border-teal-400' : 'border-white/10 bg-slate-100/30 text-slate-400 opacity-60 cursor-not-allowed dark:bg-slate-900/30 dark:text-slate-600'}`}>
                    <div className="font-bold">{slot.time}</div>
                    <div className="text-xs mt-1 opacity-70">{slot.price}</div>
                    <div className={`text-xs mt-2 font-semibold ${slot.status === 'Booked' ? 'text-rose-500 line-through' : bookingData.time === slot.id ? 'text-teal-100' : 'text-teal-600 dark:text-teal-400'}`}>
                      {slot.status === 'Booked' ? '✗ Full' : '✓ Available'}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="rounded-[32px] border border-white/40 bg-white/60 p-6 sm:p-8 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/60 animate-fadeup transition-all" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
            <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white"><MapPin className="h-5 w-5 text-teal-500" /><h3 className="font-bold text-lg">Select Specific Court / Lane</h3></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {Object.keys(laneFeatures).map((lane) => (
                <button key={lane} onClick={() => setBookingData({ ...bookingData, lane })} className={`relative overflow-hidden p-5 rounded-2xl text-left transition-all duration-300 hover:-translate-y-1 border ${bookingData.lane === lane ? 'border-teal-500 bg-teal-50/80 shadow-[0_0_20px_rgba(20,184,166,0.2)] dark:bg-teal-500/10' : 'border-white/50 bg-white/40 hover:bg-white/80 hover:border-teal-400 dark:border-white/5 dark:bg-slate-800/40 dark:hover:bg-slate-800/80 dark:hover:border-teal-400'}`}>
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-slate-900 dark:text-white text-lg">{lane}</div>
                    {bookingData.lane === lane && <ShieldCheck className="h-5 w-5 text-teal-500" />}
                  </div>
                  <div className="text-sm text-teal-600 dark:text-teal-400 mt-1 font-medium flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" /> Available Now
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-3 space-y-1.5">
                    {laneFeatures[lane as keyof typeof laneFeatures]?.map((feature) => (
                      <div key={feature}>✓ {feature}</div>
                    ))}
                  </div>
                </button>
              ))}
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
                  <span className="font-bold text-slate-900 dark:text-white">{bookingData.time}</span>
                </div>
                <div className="flex justify-between">
                  <span>Lane:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{bookingData.lane}</span>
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
