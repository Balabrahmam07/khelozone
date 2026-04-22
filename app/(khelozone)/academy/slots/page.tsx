'use client';

import React, { useState } from 'react';
import { MapPin, Users, X, Check } from 'lucide-react';
import DashboardCard from '@/app/components/dashboard/DashboardCard';

interface TimeSlot {
  id: number;
  startTime: string;
  endTime: string;
  isBooked: boolean;
  capacity: number;
  bookedCount: number;
}

interface Court {
  id: number;
  name: string;
  sport: string;
  location: string;
  slots: TimeSlot[];
}

const generateSlots = (startId: number): TimeSlot[] => [
  { id: startId, startTime: '06:00', endTime: '07:00', isBooked: false, capacity: 10, bookedCount: 0 },
  { id: startId + 1, startTime: '07:00', endTime: '08:00', isBooked: true, capacity: 10, bookedCount: 10 },
  { id: startId + 2, startTime: '08:00', endTime: '09:00', isBooked: false, capacity: 10, bookedCount: 3 },
  { id: startId + 3, startTime: '09:00', endTime: '10:00', isBooked: false, capacity: 10, bookedCount: 0 },
  { id: startId + 4, startTime: '10:00', endTime: '11:00', isBooked: true, capacity: 10, bookedCount: 10 },
  { id: startId + 5, startTime: '11:00', endTime: '12:00', isBooked: false, capacity: 10, bookedCount: 2 },
  { id: startId + 6, startTime: '15:00', endTime: '16:00', isBooked: false, capacity: 10, bookedCount: 0 },
  { id: startId + 7, startTime: '16:00', endTime: '17:00', isBooked: true, capacity: 10, bookedCount: 10 },
  { id: startId + 8, startTime: '17:00', endTime: '18:00', isBooked: false, capacity: 10, bookedCount: 1 },
  { id: startId + 9, startTime: '18:00', endTime: '19:00', isBooked: false, capacity: 10, bookedCount: 0 },
  { id: startId + 10, startTime: '19:00', endTime: '20:00', isBooked: true, capacity: 10, bookedCount: 10 },
  { id: startId + 11, startTime: '20:00', endTime: '21:00', isBooked: false, capacity: 10, bookedCount: 0 },
];

const INITIAL_COURTS: Court[] = [
  { id: 1, name: 'Turf Cricket', sport: 'Cricket', location: 'AAR Academy, Hyderabad', slots: generateSlots(100) },
  { id: 2, name: 'Pickleball – Court A', sport: 'Pickleball', location: 'AAR Academy, Hyderabad', slots: generateSlots(200) },
  { id: 3, name: 'Pickleball – Court B', sport: 'Pickleball', location: 'AAR Academy, Hyderabad', slots: generateSlots(300) },
  { id: 4, name: 'Pickleball – Court C', sport: 'Pickleball', location: 'AAR Academy, Hyderabad', slots: generateSlots(400) },
];

const SPORT_STYLES: Record<string, { gradient: string; badge: string; border: string }> = {
  Cricket: { gradient: 'from-green-500 to-green-600', badge: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300', border: 'hover:border-green-400 dark:hover:border-green-500' },
  Pickleball: { gradient: 'from-violet-500 to-violet-600', badge: 'bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-300', border: 'hover:border-violet-400 dark:hover:border-violet-500' },
};

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function SlotsPage() {
  const [courts, setCourts] = useState<Court[]>(INITIAL_COURTS);
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(0);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'info' } | null>(null);

  const showToast = (msg: string, type: 'success' | 'info' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const mutateSlot = (courtId: number, slotId: number, patch: Partial<TimeSlot>) => {
    const apply = (c: Court): Court => ({
      ...c,
      slots: c.slots.map(s => s.id !== slotId ? s : { ...s, ...patch }),
    });
    setCourts(prev => prev.map(c => c.id !== courtId ? c : apply(c)));
    setSelectedCourt(prev => prev?.id !== courtId ? prev : apply(prev));
  };

  const handleBook = () => {
    if (!selectedCourt || !selectedSlot) return;
    mutateSlot(selectedCourt.id, selectedSlot.id, { isBooked: true, bookedCount: selectedSlot.capacity });
    showToast('Slot booked successfully!');
    closeModal();
  };

  const handleRemove = () => {
    if (!selectedCourt || !selectedSlot) return;
    mutateSlot(selectedCourt.id, selectedSlot.id, { isBooked: false, bookedCount: 0 });
    showToast('Booking removed.', 'info');
    closeModal();
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedSlot(null);
  };

  const openSlot = (slot: TimeSlot) => {
    setSelectedSlot(slot);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <DashboardCard className="p-6 dark:bg-gray-800/50">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 border-b shadow-sm dark:border-gray-700">
          <div className="max-w-6xl mx-auto px-4 py-5">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">AAR Academy</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Book your court · Hyderabad</p>
          </div>
        </div>

        {/* Toast */}
        <div
          className={[
            'fixed top-4 right-4 z-50 transition-all duration-500 ease-in-out',
            toast ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3 pointer-events-none',
          ].join(' ')}
        >
          {toast && (
            <div className={[
              'flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-medium',
              toast.type === 'success'
                ? 'bg-green-50 dark:bg-green-900/80 border border-green-300 dark:border-green-700 text-green-800 dark:text-green-200'
                : 'bg-blue-50 dark:bg-blue-900/80 border border-blue-300 dark:border-blue-700 text-blue-800 dark:text-blue-200',
            ].join(' ')}>
              <Check size={16} />
              {toast.msg}
            </div>
          )}
        </div>

        <div className="max-w-6xl mx-auto px-4 py-8">

          {!selectedCourt ? (
            /* Court Cards */
            <div>
              <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">Available Courts</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {courts.map(court => {
                  const style = SPORT_STYLES[court.sport] ?? SPORT_STYLES['Cricket'];
                  const free = court.slots.filter(s => !s.isBooked).length;
                  return (
                    <div
                      key={court.id}
                      onClick={() => setSelectedCourt(court)}
                      className={[
                        'bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden',
                        'cursor-pointer transition-all duration-300 hover:shadow-md hover:-translate-y-0.5',
                        style.border,
                      ].join(' ')}
                    >
                      <div className={['h-1.5 bg-gradient-to-r', style.gradient].join(' ')} />
                      <div className="p-5">
                        <span className={['text-xs font-semibold px-2.5 py-1 rounded-full', style.badge].join(' ')}>
                          {court.sport}
                        </span>
                        <h3 className="mt-3 text-base font-bold text-gray-900 dark:text-white leading-snug">{court.name}</h3>
                        <div className="mt-3 space-y-1.5 text-gray-500 dark:text-gray-400 text-xs">
                          <div className="flex items-center gap-1.5"><MapPin size={13} />{court.location}</div>
                          <div className="flex items-center gap-1.5"><Users size={13} />{free} slots free today</div>
                        </div>
                        <button className={['mt-4 w-full text-sm font-semibold py-2 rounded-xl text-white bg-gradient-to-r transition-opacity hover:opacity-90', style.gradient].join(' ')}>
                          View Slots
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          ) : (
            /* Slots View */
            <div className="slot-view-enter">

              <button
                onClick={() => setSelectedCourt(null)}
                className="mb-4 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium flex items-center gap-1 transition-colors"
              >
                ← Back to Courts
              </button>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-5 mb-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{selectedCourt.name}</h2>
                <div className="flex items-center gap-3 mt-2 text-sm text-gray-500 dark:text-gray-400">
                  <span className={['text-xs font-semibold px-2.5 py-1 rounded-full', (SPORT_STYLES[selectedCourt.sport] ?? SPORT_STYLES['Cricket']).badge].join(' ')}>
                    {selectedCourt.sport}
                  </span>
                  <span className="flex items-center gap-1"><MapPin size={13} />{selectedCourt.location}</span>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-5">

                {/* Date tabs */}
                <div className="flex gap-2 overflow-x-auto pb-1 mb-5 scrollbar-hide">
                  {Array.from({ length: 6 }, (_, i) => {
                    const d = new Date();
                    d.setDate(d.getDate() + i);
                    const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : DAY_NAMES[d.getDay()];
                    const active = selectedDate === i;
                    return (
                      <button
                        key={i}
                        onClick={() => setSelectedDate(i)}
                        className={[
                          'flex-shrink-0 px-3 py-2 rounded-xl border-2 text-center min-w-[66px] transition-all duration-200',
                          active
                            ? 'border-green-500 bg-green-50 dark:bg-green-900/30 dark:border-green-400'
                            : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600',
                        ].join(' ')}
                      >
                        <div className={['text-[10px] font-bold uppercase tracking-wider', active ? 'text-green-700 dark:text-green-400' : 'text-gray-400 dark:text-gray-500'].join(' ')}>
                          {label}
                        </div>
                        <div className={['text-xl font-bold leading-tight', active ? 'text-green-900 dark:text-green-300' : 'text-gray-800 dark:text-gray-200'].join(' ')}>
                          {d.getDate()}
                        </div>
                        <div className={['text-[10px]', active ? 'text-green-600 dark:text-green-400' : 'text-gray-400 dark:text-gray-500'].join(' ')}>
                          {MONTH_NAMES[d.getMonth()]}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Legend */}
                <div className="flex gap-5 mb-4 pb-4 border-b border-gray-100 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400 flex-wrap">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-green-400 dark:bg-green-500 inline-block" />Available
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-gray-300 dark:bg-gray-600 inline-block" />Booked
                  </span>
                </div>

                {/* Slots grid */}
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2.5">
                  {selectedCourt.slots.map(slot => (
                    <button
                      key={slot.id}
                      onClick={() => openSlot(slot)}
                      className={[
                        'p-3 rounded-xl border-2 text-center transition-all duration-200 active:scale-95',
                        slot.isBooked
                          ? 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500'
                          : 'bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700 hover:border-green-500 dark:hover:border-green-500 hover:shadow-sm text-green-900 dark:text-green-100',
                      ].join(' ')}
                    >
                      <div className="text-xs font-bold">{slot.startTime}</div>
                      <div className="text-[10px] opacity-70 mt-0.5">{slot.endTime}</div>
                      <div className={['text-[10px] font-semibold mt-1', slot.isBooked ? 'text-gray-400 dark:text-gray-500' : 'text-green-600 dark:text-green-400'].join(' ')}>
                        {slot.isBooked ? 'Booked' : 'Available'}
                      </div>
                    </button>
                  ))}
                </div>

              </div>
            </div>
          )}
        </div>

        {/* Modal */}
        {showModal && selectedSlot && selectedCourt && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/30 dark:bg-black/70 backdrop-blur-sm"
            onClick={closeModal}
          >
            <div
              className="bg-white dark:bg-gray-800 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden modal-enter"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-gray-100 dark:border-gray-700">
                <h3 className="text-base font-bold text-gray-900 dark:text-white">
                  {selectedSlot.isBooked ? 'Manage Booking' : 'Confirm Booking'}
                </h3>
                <button
                  onClick={closeModal}
                  className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-full p-1 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="px-5 py-4">
                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-4 space-y-2 text-sm">
                  <p className="font-semibold text-gray-900 dark:text-white">{selectedCourt.name}</p>
                  <p className="text-gray-500 dark:text-gray-400">{selectedCourt.sport} · {selectedCourt.location}</p>
                  <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                    <span className="text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wide font-medium">Time Slot</span>
                    <p className="font-bold text-gray-900 dark:text-white mt-0.5 text-base">
                      {selectedSlot.startTime} – {selectedSlot.endTime}
                    </p>
                  </div>
                  {selectedSlot.isBooked && (
                    <div className="flex items-start gap-1.5 text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 rounded-lg px-3 py-2 mt-1">
                      Academy can remove this booking if the customer did not arrive.
                    </div>
                  )}
                </div>
              </div>

              <div className="px-5 pb-5 flex gap-2.5">
                {selectedSlot.isBooked ? (
                  <>
                    <button
                      onClick={handleRemove}
                      className="flex-1 bg-red-500 hover:bg-red-600 active:scale-95 text-white font-semibold py-3 rounded-xl text-sm transition-all duration-150"
                    >
                      Remove Booking
                    </button>
                    <button
                      onClick={closeModal}
                      className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 active:scale-95 text-gray-700 dark:text-gray-200 font-semibold py-3 rounded-xl text-sm transition-all duration-150"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={handleBook}
                      className="flex-1 bg-green-500 hover:bg-green-600 active:scale-95 text-white font-semibold py-3 rounded-xl text-sm transition-all duration-150"
                    >
                      Confirm Booking
                    </button>
                    <button
                      onClick={closeModal}
                      className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 active:scale-95 text-gray-700 dark:text-gray-200 font-semibold py-3 rounded-xl text-sm transition-all duration-150"
                    >
                      Cancel
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        <style>{`
        @keyframes modalEnter {
          from { transform: translateY(40px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        @keyframes slotViewEnter {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .modal-enter    { animation: modalEnter    0.25s cubic-bezier(0.34,1.56,0.64,1) both; }
        .slot-view-enter { animation: slotViewEnter 0.2s ease-out both; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
      </DashboardCard>
    </div>
  );
} 