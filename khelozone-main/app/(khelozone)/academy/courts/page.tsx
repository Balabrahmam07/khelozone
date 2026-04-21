'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Plus, Trash2, Save, Ruler, Users, Banknote, 
  Activity, CheckCircle2, LayoutGrid, ChevronDown, Search, X
} from 'lucide-react';

const DEFAULT_SPORTS = [
  { id: 'cricket',    name: 'Cricket',    icon: '🏏' },
  { id: 'badminton',  name: 'Badminton',  icon: '🏸' },
  { id: 'football',   name: 'Football',   icon: '⚽' },
  { id: 'tennis',     name: 'Tennis',     icon: '🎾' },
  { id: 'pickleball', name: 'Pickleball', icon: '🏓' },
  { id: 'basketball', name: 'Basketball', icon: '🏀' },
];

const EMOJI_OPTIONS = [
  '🏏', '🏑', '⚽', '🏸', '🎾', '🏓', '🏀', '🏐', '🏹', '🥊', '🤼', '🏋️', '🧘', '🎯',
  '🏊', '🚴', '🏃', '🤸', '⛳', '🥋', '🎱', '🏎️', '🏄', '🧗', '🤾', '🏉', '⛸️', '🎿',
  '🛹', '🥌', '🥍', '🥏', '🎳', '🎲', '♟️', '🎮', '🥅', '🏅', '🏆'
];

interface Sport { id: string; name: string; icon: string; }
interface Court { id: number; name: string; sportId: string; dimensions: string; capacity: number; price: number; }

const INITIAL_COURTS: Court[] = [
  { id: 1, name: 'Premium Turf A',  sportId: 'cricket',   dimensions: '20m x 30m', capacity: 12, price: 800  },
  { id: 2, name: 'Practice Net B',  sportId: 'cricket',   dimensions: '10m x 20m', capacity: 6,  price: 400  },
  { id: 3, name: 'Wooden Court 1',  sportId: 'badminton', dimensions: '13m x 6m',  capacity: 4,  price: 350  },
  { id: 4, name: '5v5 Arena',       sportId: 'football',  dimensions: '40m x 30m', capacity: 10, price: 1200 },
];

/* ── Dropdown ── */
const SportDropdown = ({
  sports, selected, onSelect, onCreateNew,
}: {
  sports: Sport[]; selected: string | null;
  onSelect: (id: string) => void; onCreateNew: () => void;
}) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const ref = useRef<HTMLDivElement>(null);
  const selectedSport = sports.find(s => s.id === selected);
  const filtered = sports.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) { setOpen(false); setSearch(''); }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative w-56">
      <button
        onClick={() => { setOpen(o => !o); setSearch(''); }}
        className={`w-full flex items-center justify-between gap-2 rounded-2xl border-2 px-4 py-2.5 transition-all duration-200 text-left ${
          open
            ? 'border-teal-500 bg-white shadow-[0_0_0_4px_rgba(20,184,166,0.12)] dark:bg-slate-950'
            : 'border-slate-200 bg-white hover:border-teal-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-950'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          {selectedSport ? (
            <>
              <span className="text-base shrink-0">{selectedSport.icon}</span>
              <span className="font-semibold text-sm text-slate-900 dark:text-white truncate">{selectedSport.name}</span>
            </>
          ) : (
            <>
              <Search className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <span className="text-sm font-medium text-slate-400 truncate">Select or search…</span>
            </>
          )}
        </div>
        <ChevronDown className={`h-4 w-4 text-slate-400 shrink-0 transition-transform duration-200 ${open ? 'rotate-180 text-teal-500' : ''}`} />
      </button>

      {open && (
        <div className="absolute z-50 mt-2 w-60 rounded-2xl border border-slate-200 bg-white shadow-[0_16px_48px_-12px_rgba(0,0,0,0.18)] dark:border-slate-800 dark:bg-slate-950 overflow-hidden animate-dropdown">
          <div className="p-2.5 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 dark:bg-slate-900 px-3 py-2">
              <Search className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <input
                autoFocus
                type="text"
                placeholder="Search sports…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-transparent text-xs font-medium text-slate-700 dark:text-slate-200 placeholder:text-slate-400 outline-none"
              />
              {search && (
                <button onClick={() => setSearch('')}>
                  <X className="h-3 w-3 text-slate-400 hover:text-slate-600" />
                </button>
              )}
            </div>
          </div>

          <div className="max-h-52 overflow-y-auto py-1">
            {filtered.length > 0 ? filtered.map(sport => (
              <button
                key={sport.id}
                onClick={() => { onSelect(sport.id); setOpen(false); setSearch(''); }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                  selected === sport.id
                    ? 'bg-teal-50 dark:bg-teal-500/10'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-900'
                }`}
              >
                <span className="text-base w-6 text-center">{sport.icon}</span>
                <span className={`text-sm font-semibold flex-1 ${selected === sport.id ? 'text-teal-700 dark:text-teal-400' : 'text-slate-800 dark:text-slate-200'}`}>
                  {sport.name}
                </span>
                {selected === sport.id && <span className="h-2 w-2 rounded-full bg-teal-500 shrink-0" />}
              </button>
            )) : (
              <div className="px-4 py-5 text-center text-xs text-slate-400">No sports found for "{search}"</div>
            )}
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 p-2">
            <button
              onClick={() => { onCreateNew(); setOpen(false); setSearch(''); }}
              className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-teal-50 dark:hover:bg-teal-500/10 group"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500 text-white shadow-sm group-hover:scale-105 transition-transform shrink-0">
                <Plus className="h-3.5 w-3.5" />
              </span>
              <div>
                <div className="text-xs font-bold text-teal-600 dark:text-teal-400">Create New Sport</div>
                <div className="text-[10px] text-slate-400">Add a custom category</div>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* ── Create Sport Modal (with auto-fill on icon select) ── */
const CreateSportModal = ({ onClose, onCreate }: { onClose: () => void; onCreate: (s: Sport) => void; }) => {
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('🏅');

  // Map emoji to suggested sport name
  const getSuggestedSportName = (emoji: string): string => {
    const sportNameMap: Record<string, string> = {
      '🏏': 'Cricket',
      '🏑': 'Field Hockey',
      '⚽': 'Football',
      '🏸': 'Badminton',
      '🎾': 'Tennis',
      '🏓': 'Table Tennis',
      '🏀': 'Basketball',
      '🏐': 'Volleyball',
      '🏹': 'Archery',
      '🥊': 'Boxing',
      '🤼': 'Wrestling',
      '🏋️': 'Weightlifting',
      '🧘': 'Yoga',
      '🎯': 'Shooting',
      '🏊': 'Swimming',
      '🚴': 'Cycling',
      '🏃': 'Running',
      '🤸': 'Gymnastics',
      '⛳': 'Golf',
      '🥋': 'Martial Arts',
      '🎱': 'Billiards',
      '🏎️': 'Motorsports',
      '🏄': 'Surfing',
      '🧗': 'Rock Climbing',
      '🤾': 'Handball',
      '🏉': 'Rugby',
      '⛸️': 'Ice Skating',
      '🎿': 'Skiing',
      '🛹': 'Skateboarding',
      '🥌': 'Curling',
      '🥍': 'Lacrosse',
      '🥏': 'Ultimate',
      '🎳': 'Bowling',
      '🎲': 'Dice Games',
      '♟️': 'Chess',
      '🎮': 'Esports',
      '🥅': 'Goal Net',
      '🏅': 'Medal',
      '🏆': 'Trophy',
    };
    return sportNameMap[emoji] || '';
  };

  const handleIconSelect = (selectedIcon: string) => {
    setIcon(selectedIcon);
    const suggestedName = getSuggestedSportName(selectedIcon);
    if (suggestedName) {
      setName(suggestedName);
    }
  };

  const handleCreate = () => {
    if (!name.trim()) return;
    onCreate({ id: name.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now(), name: name.trim(), icon });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fadein">
      <div className="w-full max-w-md rounded-[32px] border border-slate-200 bg-white shadow-[0_32px_80px_-20px_rgba(0,0,0,0.3)] dark:border-slate-800 dark:bg-slate-950 overflow-hidden animate-slideup">
        <div className="px-8 pt-8 pb-6 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-500 mb-1.5">New Category</p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Create Sport</h3>
          </div>
          <button onClick={onClose} className="rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <X className="h-5 w-5 text-slate-400" />
          </button>
        </div>
        <div className="px-8 py-6 space-y-5">
          <div>
            <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">Choose Icon</label>
            <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto p-1">
              {EMOJI_OPTIONS.map(e => (
                <button 
                  key={e} 
                  onClick={() => handleIconSelect(e)}
                  className={`h-10 w-10 rounded-xl text-lg transition-all flex items-center justify-center ${
                    icon === e 
                      ? 'bg-teal-500 shadow-md scale-110 ring-2 ring-teal-300 dark:ring-teal-700' 
                      : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700'
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">Sport Name</label>
            <div className="flex items-center gap-3 rounded-2xl border-2 border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-teal-500 focus-within:bg-white dark:border-slate-800 dark:bg-slate-900 dark:focus-within:border-teal-500 transition-all">
              <span className="text-xl">{icon}</span>
              <input 
                autoFocus 
                type="text" 
                placeholder="e.g. Volleyball" 
                value={name}
                onChange={e => setName(e.target.value)} 
                onKeyDown={e => e.key === 'Enter' && handleCreate()}
                className="flex-1 bg-transparent text-sm font-medium text-slate-800 dark:text-white placeholder:text-slate-400 outline-none" 
              />
              {name && (
                <button onClick={() => setName('')} className="text-slate-400 hover:text-slate-600">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <p className="mt-2 text-xs text-slate-400">
              💡 Tip: Select an icon above to auto-fill the sport name, or type your own!
            </p>
          </div>
        </div>
        <div className="px-8 pb-8 flex justify-end gap-3">
          <button onClick={onClose} className="rounded-full border border-slate-200 px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors">
            Cancel
          </button>
          <button 
            onClick={handleCreate} 
            disabled={!name.trim()}
            className="inline-flex items-center gap-2 rounded-full bg-teal-500 px-6 py-3 text-sm font-bold text-white shadow-md hover:-translate-y-0.5 hover:bg-teal-400 hover:shadow-lg disabled:opacity-40 disabled:cursor-not-allowed disabled:translate-y-0 transition-all"
          >
            <Plus className="h-4 w-4" /> Create Sport
          </button>
        </div>
      </div>
    </div>
  );
};

/* ── Main Page ── */
const CourtsPage = () => {
  const [sports, setSports] = useState<Sport[]>(DEFAULT_SPORTS);
  const [selectedSport, setSelectedSport] = useState<string | null>(null);
  const [courts, setCourts] = useState<Court[]>(INITIAL_COURTS);
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [showCreateSport, setShowCreateSport] = useState(false);
  const [formData, setFormData] = useState<Partial<Court>>({});
  const [toast, setToast] = useState<string | null>(null);

  const filteredCourts = useMemo(() => courts.filter(c => c.sportId === selectedSport), [courts, selectedSport]);

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  useEffect(() => { setSelectedCourt(null); setIsAdding(false); }, [selectedSport]);

  useEffect(() => {
    if (isAdding) setFormData({ name: '', dimensions: 'Standard', capacity: 10, price: 500, sportId: selectedSport || '' });
    else if (selectedCourt) setFormData(selectedCourt);
  }, [isAdding, selectedCourt, selectedSport]);

  const handleSave = () => {
    if (!formData.name || !formData.capacity || !formData.price) { showToast('Please fill in all required fields'); return; }
    if (isAdding) {
      const newCourt = { ...formData, id: Date.now() } as Court;
      setCourts([...courts, newCourt]); setIsAdding(false); setSelectedCourt(newCourt);
      showToast('Court added successfully!');
    } else {
      setCourts(courts.map(c => c.id === formData.id ? formData as Court : c));
      setSelectedCourt(formData as Court); showToast('Court updated successfully!');
    }
  };

  const handleDelete = () => {
    if (!selectedCourt) return;
    setCourts(courts.filter(c => c.id !== selectedCourt.id)); setSelectedCourt(null);
    showToast('Court deleted successfully!');
  };

  const handleCreateSport = (sport: Sport) => {
    setSports(prev => [...prev, sport]); setSelectedSport(sport.id);
    showToast(`"${sport.name}" sport category created!`);
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Hero */}
      <section className="overflow-hidden rounded-[36px] border border-slate-200 bg-[radial-gradient(circle_at_top_right,_rgba(20,184,166,0.15),_transparent_35%),linear-gradient(135deg,#0f172a,#1e293b_55%,#022c22)] px-6 py-8 text-white shadow-[0_30px_90px_-40px_rgba(15,23,42,0.9)] lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-400">Facilities</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Courts Configuration.</h1>
        <p className="mt-4 max-w-2xl text-sm text-slate-300">Select a sport to configure its physical courts. Define dimensions, capacities, and pricing in a unified block layout.</p>
      </section>

      {/* Step 1: Select Sport */}
      <div className="space-y-5 animate-fadeup">
        <div className="flex flex-wrap items-center gap-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-500 text-sm font-black text-white shadow-md">1</span>
            Select Sport Category
          </h2>

          <SportDropdown
            sports={sports}
            selected={selectedSport}
            onSelect={setSelectedSport}
            onCreateNew={() => setShowCreateSport(true)}
          />

          {selectedSport && (
            <button
              onClick={() => setSelectedSport(null)}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 transition-colors"
            >
              <X className="h-3 w-3" /> Clear
            </button>
          )}
        </div>

        {/* Sport Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {sports.slice(0, 6).map(sport => (
            <button
              key={sport.id}
              onClick={() => setSelectedSport(sport.id === selectedSport ? null : sport.id)}
              className={`relative p-5 rounded-[24px] border-2 transition-all duration-300 flex flex-col items-center justify-center gap-3 group ${
                selectedSport === sport.id
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-500/10 shadow-[0_0_20px_rgba(20,184,166,0.2)] scale-[1.02]'
                  : 'border-slate-200 bg-white hover:border-teal-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-950 dark:hover:border-teal-600'
              }`}
            >
              {selectedSport === sport.id && (
                <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-teal-500 shadow-[0_0_6px_rgba(20,184,166,0.7)]" />
              )}
              <span className="text-4xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">{sport.icon}</span>
              <span className={`font-bold text-sm ${selectedSport === sport.id ? 'text-teal-700 dark:text-teal-400' : 'text-slate-900 dark:text-white'}`}>
                {sport.name}
              </span>
            </button>
          ))}
        </div>

        {sports.length > 6 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {sports.slice(6).map(sport => (
              <button
                key={sport.id}
                onClick={() => setSelectedSport(sport.id === selectedSport ? null : sport.id)}
                className={`relative p-5 rounded-[24px] border-2 transition-all duration-300 flex flex-col items-center justify-center gap-3 group ${
                  selectedSport === sport.id
                    ? 'border-teal-500 bg-teal-50 dark:bg-teal-500/10 shadow-[0_0_20px_rgba(20,184,166,0.2)] scale-[1.02]'
                    : 'border-slate-200 bg-white hover:border-teal-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-950 dark:hover:border-teal-600'
                }`}
              >
                {selectedSport === sport.id && (
                  <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-teal-500 shadow-[0_0_6px_rgba(20,184,166,0.7)]" />
                )}
                <span className="text-4xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">{sport.icon}</span>
                <span className={`font-bold text-sm ${selectedSport === sport.id ? 'text-teal-700 dark:text-teal-400' : 'text-slate-900 dark:text-white'}`}>
                  {sport.name}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Step 2: Court Blocks */}
      {selectedSport && (
        <div className="space-y-5 animate-fadeup" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-500 text-sm font-black text-white shadow-md">2</span>
            Select Court to Manage
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredCourts.map(court => (
              <button key={court.id} onClick={() => { setSelectedCourt(court); setIsAdding(false); }}
                className={`relative flex flex-col items-start p-5 rounded-[24px] border-2 transition-all duration-300 text-left group overflow-hidden ${
                  selectedCourt?.id === court.id && !isAdding
                    ? 'border-teal-500 bg-teal-50 dark:bg-teal-500/10 shadow-[0_0_20px_rgba(20,184,166,0.2)] scale-[1.02]'
                    : 'border-slate-200 bg-white hover:border-teal-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-950 dark:hover:border-teal-600 hover:-translate-y-1'
                }`}>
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
            <button onClick={() => { setIsAdding(true); setSelectedCourt(null); }}
              className={`relative flex flex-col items-center justify-center p-5 rounded-[24px] border-2 border-dashed transition-all duration-300 ${
                isAdding
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-500/10 shadow-[0_0_20px_rgba(20,184,166,0.2)] scale-[1.02]'
                  : 'border-slate-300 bg-slate-50 hover:border-teal-400 hover:bg-white dark:border-slate-700 dark:bg-slate-900 dark:hover:border-teal-500 hover:-translate-y-1'
              }`}>
              <div className={`h-10 w-10 rounded-full flex items-center justify-center mb-3 transition-colors ${isAdding ? 'bg-teal-500 text-white shadow-md' : 'bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}`}>
                <Plus className="h-5 w-5" />
              </div>
              <span className={`font-bold ${isAdding ? 'text-teal-700 dark:text-teal-300' : 'text-slate-600 dark:text-slate-400'}`}>Add New Court</span>
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Editor */}
      {(selectedCourt || isAdding) && (
        <div className="space-y-5 animate-fadeup" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-500 text-sm font-black text-white shadow-md">3</span>
              {isAdding ? 'Configure New Court' : 'Edit Court Details'}
            </h2>
            {selectedCourt && !isAdding && (
              <button onClick={handleDelete}
                className="flex items-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-sm font-bold text-rose-600 transition-colors hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500/20">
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
                  <input type="text" placeholder="e.g. Premium Turf A" value={formData.name || ''}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-medium outline-none transition focus:border-teal-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:focus:border-teal-500 dark:focus:bg-slate-950" />
                </div>
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    <Ruler className="h-4 w-4 text-teal-500" /> Dimensions
                  </label>
                  <input type="text" placeholder="e.g. 20m x 30m" value={formData.dimensions || ''}
                    onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-medium outline-none transition focus:border-teal-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:focus:border-teal-500 dark:focus:bg-slate-950" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    <Users className="h-4 w-4 text-teal-500" /> Max Capacity
                  </label>
                  <input type="number" placeholder="Number of players" value={formData.capacity || ''}
                    onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) || 0 })}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-medium outline-none transition focus:border-teal-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:focus:border-teal-500 dark:focus:bg-slate-950" />
                </div>
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    <Banknote className="h-4 w-4 text-teal-500" /> Base Price (per hour)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">₹</span>
                    <input type="number" placeholder="Amount" value={formData.price || ''}
                      onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 pl-8 pr-4 py-3.5 text-sm font-medium outline-none transition focus:border-teal-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:focus:border-teal-500 dark:focus:bg-slate-950" />
                  </div>
                </div>
              </div>
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
                <button onClick={() => { setIsAdding(false); setSelectedCourt(null); setFormData({}); }}
                  className="rounded-full border border-slate-200 px-6 py-3 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
                  Cancel
                </button>
                <button onClick={handleSave}
                  className="inline-flex items-center gap-2 rounded-full bg-teal-500 px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-teal-400 hover:shadow-lg dark:hover:bg-teal-600">
                  <Save className="h-4 w-4" />
                  {isAdding ? 'Create Court' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {showCreateSport && (
        <CreateSportModal onClose={() => setShowCreateSport(false)} onCreate={handleCreateSport} />
      )}

      {/* Toast */}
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
        @keyframes fadein { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideup {
          from { opacity: 0; transform: translateY(32px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes dropdown {
          from { opacity: 0; transform: translateY(-6px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fadeup { animation: fadeup 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fadein { animation: fadein 0.2s ease forwards; }
        .animate-slideup { animation: slideup 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-dropdown { animation: dropdown 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}} />
    </div>
  );
};

export default CourtsPage;