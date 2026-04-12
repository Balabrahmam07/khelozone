'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { 
  Plus, Trash2, Save, Ruler, Users, Banknote, 
  Activity, CheckCircle2, Zap, LayoutGrid
} from 'lucide-react';

const SPORTS = [
  { id: 'cricket', name: 'Cricket', icon: '🏏' },
  { id: 'badminton', name: 'Badminton', icon: '🏸' },
  { id: 'football', name: 'Football', icon: '⚽' },
  { id: 'tennis', name: 'Tennis', icon: '🎾' },
  { id: 'pickleball', name: 'Pickleball', icon: '🏓' },
  { id: 'basketball', name: 'Basketball', icon: '🏀' },
];

interface Court {
  id: number;
  name: string;
  sportId: string;
  dimensions: string;
  capacity: number;
  price: number;
}

const INITIAL_COURTS: Court[] = [
  { id: 1, name: 'Premium Turf A', sportId: 'cricket', dimensions: '20m x 30m', capacity: 12, price: 800 },
  { id: 2, name: 'Practice Net B', sportId: 'cricket', dimensions: '10m x 20m', capacity: 6, price: 400 },
  { id: 3, name: 'Wooden Court 1', sportId: 'badminton', dimensions: '13m x 6m', capacity: 4, price: 350 },
  { id: 4, name: '5v5 Arena', sportId: 'football', dimensions: '40m x 30m', capacity: 10, price: 1200 },
];

const CourtsPage = () => {
  const [selectedSport, setSelectedSport] = useState<string | null>(null);
  const [courts, setCourts] = useState<Court[]>(INITIAL_COURTS);
  
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  
  const [formData, setFormData] = useState<Partial<Court>>({});
  const [toast, setToast] = useState<string | null>(null);

  const filteredCourts = useMemo(() => 
    courts.filter(c => c.sportId === selectedSport), 
  [courts, selectedSport]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  // Reset selections when changing sports
  useEffect(() => {
    setSelectedCourt(null);
    setIsAdding(false);
  }, [selectedSport]);

  // Sync form data
  useEffect(() => {
    if (isAdding) {
      setFormData({ name: '', dimensions: 'Standard', capacity: 10, price: 500, sportId: selectedSport || '' });
    } else if (selectedCourt) {
      setFormData(selectedCourt);
    }
  }, [isAdding, selectedCourt, selectedSport]);

  const handleSave = () => {
    if (!formData.name || !formData.capacity || !formData.price) {
      showToast('Please fill in all required fields');
      return;
    }

    if (isAdding) {
      const newCourt = { ...formData, id: Date.now() } as Court;
      setCourts([...courts, newCourt]);
      setIsAdding(false);
      setSelectedCourt(newCourt);
      showToast('Court added successfully!');
    } else {
      setCourts(courts.map(c => c.id === formData.id ? formData as Court : c));
      setSelectedCourt(formData as Court);
      showToast('Court updated successfully!');
    }
  };

  const handleDelete = () => {
    if (!selectedCourt) return;
    setCourts(courts.filter(c => c.id !== selectedCourt.id));
    setSelectedCourt(null);
    showToast('Court deleted successfully!');
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Hero Header */}
      <section className="overflow-hidden rounded-[36px] border border-slate-200 bg-[radial-gradient(circle_at_top_right,_rgba(20,184,166,0.15),_transparent_35%),linear-gradient(135deg,#0f172a,#1e293b_55%,#022c22)] px-6 py-8 text-white shadow-[0_30px_90px_-40px_rgba(15,23,42,0.9)] lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-400">Facilities</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Courts Configuration.</h1>
        <p className="mt-4 max-w-2xl text-sm text-slate-300">Select a sport to configure its physical courts. Define dimensions, capacities, and pricing in a unified block layout.</p>
      </section>

      {/* Step 1: Select Sport */}
      <div className="space-y-5 animate-fadeup">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-500 text-sm font-black text-white shadow-md">1</span>
          Select Sport Category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {SPORTS.map(sport => (
            <button
              key={sport.id}
              onClick={() => setSelectedSport(sport.id)}
              className={`relative p-5 rounded-[24px] border-2 transition-all duration-300 flex flex-col items-center justify-center gap-3 group ${
                selectedSport === sport.id
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-500/10 shadow-[0_0_20px_rgba(20,184,166,0.2)] scale-[1.02]'
                  : 'border-slate-200 bg-white hover:border-teal-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-950 dark:hover:border-teal-600'
              }`}
            >
              <span className="text-4xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">{sport.icon}</span>
              <span className={`font-bold text-sm ${selectedSport === sport.id ? 'text-teal-700 dark:text-teal-400' : 'text-slate-900 dark:text-white'}`}>
                {sport.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Step 2: Select Court Blocks */}
      {selectedSport && (
        <div className="space-y-5 animate-fadeup" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-500 text-sm font-black text-white shadow-md">2</span>
            Select Court to Manage
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredCourts.map(court => (
              <button
                key={court.id}
                onClick={() => { setSelectedCourt(court); setIsAdding(false); }}
                className={`relative flex flex-col items-start p-5 rounded-[24px] border-2 transition-all duration-300 text-left group overflow-hidden ${
                  selectedCourt?.id === court.id && !isAdding
                    ? 'border-teal-500 bg-teal-50 dark:bg-teal-500/10 shadow-[0_0_20px_rgba(20,184,166,0.2)] scale-[1.02]'
                    : 'border-slate-200 bg-white hover:border-teal-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-950 dark:hover:border-teal-600 hover:-translate-y-1'
                }`}
              >
                {selectedCourt?.id === court.id && !isAdding && (
                  <div className="absolute right-0 top-0 h-16 w-16 bg-teal-500/10 dark:bg-teal-500/20 rounded-bl-full -z-10" />
                )}
                <div className="flex w-full items-center justify-between mb-3">
                  <Activity className={`h-5 w-5 ${selectedCourt?.id === court.id && !isAdding ? 'text-teal-500' : 'text-slate-400 group-hover:text-teal-400 transition-colors'}`} />
                  <span className="text-xs font-bold text-slate-400 dark:text-slate-500">{court.dimensions}</span>
                </div>
                <span className={`text-lg font-bold ${selectedCourt?.id === court.id && !isAdding ? 'text-teal-800 dark:text-teal-300' : 'text-slate-900 dark:text-white'}`}>
                  {court.name}
                </span>
                <div className="flex w-full items-center justify-between mt-4 border-t border-slate-100 dark:border-slate-800 pt-3">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5"><Users className="h-3.5 w-3.5"/> {court.capacity}</span>
                  <span className="text-sm font-black text-teal-600 dark:text-teal-400">₹{court.price}/hr</span>
                </div>
              </button>
            ))}
            
            {/* Add New Court Block */}
            <button
              onClick={() => { setIsAdding(true); setSelectedCourt(null); }}
              className={`relative flex flex-col items-center justify-center p-5 rounded-[24px] border-2 border-dashed transition-all duration-300 ${
                isAdding
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-500/10 shadow-[0_0_20px_rgba(20,184,166,0.2)] scale-[1.02]'
                  : 'border-slate-300 bg-slate-50 hover:border-teal-400 hover:bg-white dark:border-slate-700 dark:bg-slate-900 dark:hover:border-teal-500 hover:-translate-y-1'
              }`}
            >
              <div className={`h-10 w-10 rounded-full flex items-center justify-center mb-3 transition-colors ${isAdding ? 'bg-teal-500 text-white shadow-md' : 'bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400 group-hover:bg-teal-100 group-hover:text-teal-600'}`}>
                <Plus className="h-5 w-5" />
              </div>
              <span className={`font-bold ${isAdding ? 'text-teal-700 dark:text-teal-300' : 'text-slate-600 dark:text-slate-400'}`}>Add New Court</span>
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Editor / Creator */}
      {(selectedCourt || isAdding) && (
        <div className="space-y-5 animate-fadeup" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-500 text-sm font-black text-white shadow-md">3</span>
              {isAdding ? 'Configure New Court' : 'Edit Court Details'}
            </h2>
            {selectedCourt && !isAdding && (
              <button
                onClick={handleDelete}
                className="flex items-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-sm font-bold text-rose-600 transition-colors hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500/20"
              >
                <Trash2 className="h-4 w-4" /> Delete Court
              </button>
            )}
          </div>
          
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-950 lg:p-8 relative overflow-hidden">
            {isAdding && <div className="absolute right-0 top-0 h-32 w-32 bg-teal-500/5 dark:bg-teal-500/10 rounded-bl-full pointer-events-none" />}
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    <LayoutGrid className="h-4 w-4 text-teal-500" /> Court Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Premium Turf A"
                    value={formData.name || ''}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-medium outline-none transition focus:border-teal-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:focus:border-teal-500 dark:focus:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    <Ruler className="h-4 w-4 text-teal-500" /> Dimensions
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 20m x 30m"
                    value={formData.dimensions || ''}
                    onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-medium outline-none transition focus:border-teal-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:focus:border-teal-500 dark:focus:bg-slate-950"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    <Users className="h-4 w-4 text-teal-500" /> Max Capacity
                  </label>
                  <input
                    type="number"
                    placeholder="Number of players"
                    value={formData.capacity || ''}
                    onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) || 0 })}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-medium outline-none transition focus:border-teal-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:focus:border-teal-500 dark:focus:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    <Banknote className="h-4 w-4 text-teal-500" /> Base Price (per hour)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">₹</span>
                    <input
                      type="number"
                      placeholder="Amount"
                      value={formData.price || ''}
                      onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 pl-8 pr-4 py-3.5 text-sm font-medium outline-none transition focus:border-teal-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:focus:border-teal-500 dark:focus:bg-slate-950"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
                <button
                  onClick={() => { setIsAdding(false); setSelectedCourt(null); setFormData({}); }}
                  className="rounded-full border border-slate-200 px-6 py-3 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="inline-flex items-center gap-2 rounded-full bg-teal-500 px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-teal-400 hover:shadow-lg dark:hover:bg-teal-600"
                >
                  <Save className="h-4 w-4" />
                  {isAdding ? 'Create Court' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Toast Notification */}
      {toast && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-full bg-slate-900 px-6 py-4 text-white shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] animate-fadeup dark:bg-white dark:text-slate-900 border border-slate-800 dark:border-slate-200">
          <CheckCircle2 className="h-5 w-5 text-teal-400 dark:text-teal-600" />
          <span className="text-sm font-bold">{toast}</span>
        </div>
      )}
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeup {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeup {
          animation: fadeup 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}} />
    </div>
  );
};

export default CourtsPage;
