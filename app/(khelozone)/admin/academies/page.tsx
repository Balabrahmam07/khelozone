'use client';
/* eslint-disable @next/next/no-img-element */

import { useState } from 'react';
import { Pencil, Plus, Trash2, X, AlertCircle, CheckCircle2 } from 'lucide-react';
import DashboardCard from '@/app/components/dashboard/DashboardCard';
import { academyShowcase, AcademyShowcase } from '@/lib/platform-data';

interface CourtDetails {
  id: string;
  sport: string;
  dimensions: string;
  capacity: number;
  price: number;
}

interface LocalAcademy extends AcademyShowcase {
  courtsList: CourtDetails[];
}

const AVAILABLE_SPORTS = [
  { name: 'Cricket', icon: '🏏' },
  { name: 'Football', icon: '⚽' },
  { name: 'Tennis', icon: '🎾' },
  { name: 'Basketball', icon: '🏀' },
  { name: 'Badminton', icon: '🏸' },
  { name: 'Swimming', icon: '🏊' },
  { name: 'Volleyball', icon: '🏐' },
  { name: 'Table Tennis', icon: '🏓' },
  { name: 'Hockey', icon: '🏑' },
];

const initialAcademies: LocalAcademy[] = academyShowcase.map(a => ({
  ...a,
  courtsList: a.sports.map((sport, i) => ({
    id: `crt-${a.id}-${i}`,
    sport,
    dimensions: 'Standard',
    capacity: 10,
    price: 500
  }))
}));

export default function AdminAcademiesPage() {
  const [academies, setAcademies] = useState<LocalAcademy[]>(initialAcademies);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    summary: '',
    rating: 4.5,
    sports: [] as string[],
    courtsList: [] as CourtDetails[],
  });

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddClick = () => {
    setEditingId(null);
    setFormData({ 
      name: '', 
      location: '', 
      summary: '', 
      rating: 4.5,
      sports: [], 
      courtsList: [] 
    });
    setIsModalOpen(true);
  };

  const handleEditClick = (academy: LocalAcademy) => {
    setEditingId(String(academy.id));
    setFormData({
      name: academy.name,
      location: academy.location,
      summary: academy.summary,
      rating: academy.rating,
      sports: [...academy.sports],
      courtsList: [...academy.courtsList],
    });
    setIsModalOpen(true);
  };

  const toggleSport = (sportName: string) => {
    setFormData(prev => {
      const isSelected = prev.sports.includes(sportName);
      let newSports;
      let newCourts = prev.courtsList;

      if (isSelected) {
        newSports = prev.sports.filter(s => s !== sportName);
        // Automatically remove courts of the deselected sport
        newCourts = prev.courtsList.filter(c => c.sport !== sportName);
      } else {
        newSports = [...prev.sports, sportName];
      }

      return { ...prev, sports: newSports, courtsList: newCourts };
    });
  };

  const handleAddCourt = () => {
    setFormData(prev => ({
      ...prev,
      courtsList: [
        ...prev.courtsList,
        {
          id: `crt-new-${Date.now()}-${Math.random()}`,
          sport: prev.sports[0] || '', // default to first selected sport
          dimensions: '',
          capacity: 0,
          price: 0,
        }
      ]
    }));
  };

  const handleRemoveCourt = (id: string) => {
    setFormData(prev => ({
      ...prev,
      courtsList: prev.courtsList.filter(c => c.id !== id)
    }));
  };

  const updateCourt = (index: number, field: keyof CourtDetails, value: string | number) => {
    setFormData(prev => {
      const newCourts = [...prev.courtsList];
      newCourts[index] = { ...newCourts[index], [field]: value };
      return { ...prev, courtsList: newCourts };
    });
  };

  const handleSave = () => {
    if (!formData.name || !formData.location || formData.sports.length === 0) {
      showToast('Please fill all mandatory fields including at least one sport.', 'error');
      return;
    }

    const invalidCourts = formData.courtsList.some(c => !c.sport || c.price <= 0 || c.capacity <= 0);
    if (invalidCourts) {
      showToast('Please ensure all courts have a valid sport, capacity, and price.', 'error');
      return;
    }

    if (editingId) {
      setAcademies((current) =>
        current.map((a) =>
          String(a.id) === editingId
            ? {
                ...a,
                name: formData.name,
                location: formData.location,
                summary: formData.summary,
                rating: formData.rating,
                totalCourts: formData.courtsList.length,
                sports: formData.sports,
                courtsList: formData.courtsList,
              }
            : a
        )
      );
      showToast('Academy updated successfully!');
    } else {
      setAcademies((current) => [
        {
          id: `AC-${Date.now()}`,
          name: formData.name,
          location: formData.location,
          summary: formData.summary || 'New academy added.',
          rating: formData.rating,
          totalCourts: formData.courtsList.length,
          sports: formData.sports,
          courtsList: formData.courtsList,
          members: 0,
          image: current[0]?.image || '', // Fallback image
        },
        ...current,
      ]);
      showToast('Academy created successfully!');
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8 pb-10">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-[36px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950 lg:p-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-600 dark:text-teal-300">Admin academies</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Academy Management</h1>
        </div>
        <button onClick={handleAddClick} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-teal-500 px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-teal-600 hover:shadow-lg dark:hover:bg-teal-400">
          <Plus className="h-5 w-5" />
          Add Academy
        </button>
      </section>

      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {academies.map((academy) => (
          <DashboardCard key={academy.id} className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md">
            <img src={academy.image} alt={academy.name} className="h-52 w-full object-cover" />
            <div className="flex flex-col flex-1 p-6">
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-white line-clamp-1">{academy.name}</h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 line-clamp-1">{academy.location}</p>
              <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 line-clamp-2">{academy.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {academy.sports.map((sport) => <span key={sport} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-900 dark:text-slate-300">{sport}</span>)}
              </div>
              <div className="mt-4 border-t border-slate-100 dark:border-slate-800 pt-4">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Courts Summary</p>
                <div className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                  <span className="font-bold text-teal-600 dark:text-teal-400">{academy.courtsList.length}</span> Total Courts configured
                </div>
              </div>
              <div className="mt-auto pt-6 flex gap-3">
                <button onClick={() => handleEditClick(academy)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
                  <Pencil className="h-4 w-4" />
                  Edit
                </button>
                <button onClick={() => setAcademies((current) => current.filter((entry) => entry.id !== academy.id))} className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-rose-200 px-4 py-3 text-sm font-semibold text-rose-700 dark:border-rose-500/20 dark:text-rose-300">
                  <Trash2 className="h-4 w-4" />
                  Delete
                </button>
              </div>
            </div>
          </DashboardCard>
        ))}
      </div>

      {/* Modal for Add / Edit Academy */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm transition-opacity">
          <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto animate-fadeup rounded-[36px] bg-white p-6 shadow-2xl dark:bg-slate-900 sm:p-8 custom-scrollbar">
            <div className="sticky top-0 z-10 flex items-center justify-between mb-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm py-2">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                {editingId ? 'Update Academy' : 'Create New Academy'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="space-y-8">
              {/* 1. Basic Info */}
              <section>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">1. Basic Information</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">Academy Name *</label>
                    <input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-teal-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:focus:bg-slate-900" placeholder="e.g. Elite Sports Academy" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">Location *</label>
                    <input value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-teal-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:focus:bg-slate-900" placeholder="e.g. Hitech City, Hyderabad" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">Rating</label>
                    <input type="number" min="1" max="5" step="0.1" value={formData.rating} onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) || 0 })} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-teal-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:focus:bg-slate-900" />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">Description</label>
                  <textarea value={formData.summary} onChange={(e) => setFormData({ ...formData, summary: e.target.value })} className="w-full min-h-[80px] resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-teal-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:focus:bg-slate-900" placeholder="Brief description of the academy..." />
                </div>
              </section>

              {/* 2. Select Sports */}
              <section>
                <div className="mb-4 flex flex-wrap items-end justify-between border-b border-slate-100 dark:border-slate-800 pb-2 gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">2. Select Sports *</h3>
                    <p className="text-xs text-slate-500 mt-1">Select at least one sport to add courts.</p>
                  </div>
                  <span className="text-xs font-bold text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-900/30 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800">
                    Selected: {formData.sports.length > 0 ? formData.sports.join(', ') : 'None'}
                  </span>
                </div>
                
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {AVAILABLE_SPORTS.map(sport => {
                    const isSelected = formData.sports.includes(sport.name);
                    return (
                      <button 
                        key={sport.name}
                        type="button"
                        onClick={() => toggleSport(sport.name)}
                        className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all hover:-translate-y-1 ${isSelected ? 'border-teal-500 bg-teal-50 dark:bg-teal-500/10 shadow-[0_0_15px_rgba(20,184,166,0.2)]' : 'border-slate-100 bg-white hover:border-teal-300 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-teal-700'}`}
                      >
                        <div className="text-3xl mb-2">{sport.icon}</div>
                        <div className={`text-xs font-bold ${isSelected ? 'text-teal-700 dark:text-teal-300' : 'text-slate-600 dark:text-slate-400'}`}>{sport.name}</div>
                      </button>
                    )
                  })}
                </div>
              </section>

              {/* 3. Courts Section */}
              <section>
                <div className="mb-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">3. Courts Configuration</h3>
                  <button 
                    type="button"
                    onClick={handleAddCourt} 
                    disabled={formData.sports.length === 0}
                    className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Court
                  </button>
                </div>

                {formData.sports.length === 0 && (
                  <div className="rounded-2xl bg-amber-50 p-4 flex items-center gap-3 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <p className="text-sm font-medium">Please select at least one sport above before adding courts.</p>
                  </div>
                )}

                <div className="space-y-4">
                  {formData.courtsList.map((court, index) => (
                    <div key={court.id} className="relative rounded-[24px] border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/50">
                      <button 
                        type="button"
                        onClick={() => handleRemoveCourt(court.id)}
                        className="absolute right-4 top-4 rounded-full p-1.5 text-rose-500 hover:bg-rose-100 transition dark:hover:bg-rose-500/20"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      
                      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pr-8">
                <div>
                          <label className="mb-1.5 block text-xs font-semibold text-slate-500 uppercase tracking-wider">Sport</label>
                          <select 
                            value={court.sport} 
                            onChange={(e) => updateCourt(index, 'sport', e.target.value)}
                            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-950"
                          >
                            <option value="" disabled>Select Sport</option>
                            {formData.sports.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                </div>
                <div>
                          <label className="mb-1.5 block text-xs font-semibold text-slate-500 uppercase tracking-wider">Dimensions</label>
                          <input 
                            value={court.dimensions} 
                            onChange={(e) => updateCourt(index, 'dimensions', e.target.value)}
                            placeholder="e.g. 50m x 30m"
                            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-950"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-slate-500 uppercase tracking-wider">Capacity</label>
                          <input 
                            type="number"
                            value={court.capacity || ''} 
                            onChange={(e) => updateCourt(index, 'capacity', parseInt(e.target.value) || 0)}
                            placeholder="Players"
                            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-950"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-slate-500 uppercase tracking-wider">Price / Hr (Rs)</label>
                          <input 
                            type="number"
                            value={court.price || ''} 
                            onChange={(e) => updateCourt(index, 'price', parseInt(e.target.value) || 0)}
                            placeholder="Amount"
                            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-950"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="sticky bottom-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm mt-8 pt-4 pb-2 border-t border-slate-100 dark:border-slate-800 flex gap-3">
              <button onClick={() => setIsModalOpen(false)} className="flex-1 rounded-full border border-slate-200 px-4 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">Cancel</button>
              <button onClick={handleSave} className="flex-1 rounded-full bg-teal-500 px-4 py-3.5 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-teal-600 hover:shadow-lg">
                {editingId ? 'Update Academy' : 'Create Academy'}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl px-5 py-4 shadow-xl animate-fadeup ${toast.type === 'success' ? 'bg-teal-500 text-white' : 'bg-rose-500 text-white'}`}>
          {toast.type === 'success' ? <CheckCircle2 className="h-5 w-5" /> : <AlertCircle className="h-5 w-5" />}
          <span className="text-sm font-bold">{toast.message}</span>
        </div>
      )}
    </div>
  );
}
