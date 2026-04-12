'use client';

import React, { useState } from 'react';
import { Clock, Plus, Trash2, AlertCircle } from 'lucide-react';

interface Slot {
  id: number;
  time: string;
  sport: string;
  capacity: number;
  booked: number;
}

const SlotsPage = () => {
  const [slots, setSlots] = useState<Slot[]>([
    { id: 1, time: '08:00 - 09:30', sport: 'Cricket', capacity: 12, booked: 8 },
    { id: 2, time: '10:00 - 11:30', sport: 'Badminton', capacity: 6, booked: 4 },
    { id: 3, time: '14:00 - 15:30', sport: 'Football', capacity: 15, booked: 12 },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [newSlot, setNewSlot] = useState({ time: '', sport: '', capacity: '', booked: '' });

  const handleAddSlot = () => {
    if (!newSlot.time || !newSlot.sport || !newSlot.capacity) {
      setNotification('Please fill all fields!');
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    const slot: Slot = {
      id: Date.now(),
      time: newSlot.time,
      sport: newSlot.sport,
      capacity: parseInt(newSlot.capacity),
      booked: parseInt(newSlot.booked) || 0,
    };
    
    setSlots([...slots, slot]);
    setNewSlot({ time: '', sport: '', capacity: '', booked: '' });
    setShowForm(false);
    setNotification('✓ Slot added successfully!');
    setTimeout(() => setNotification(null), 3000);
  };

  const handleDeleteSlot = (id: number) => {
    setSlots(slots.filter(s => s.id !== id));
    setNotification('✓ Slot deleted successfully!');
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Slot Manager</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
        >
          <Plus size={20} />
          Add Slot
        </button>
      </div>

      {notification && (
        <div className="mb-6 p-4 bg-blue-100 text-blue-800 rounded-lg flex items-center gap-2">
          <AlertCircle size={20} />
          {notification}
        </div>
      )}

      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 border-2 border-blue-200">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Add New Slot</h2>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Time (e.g., 08:00 - 09:30)"
              value={newSlot.time}
              onChange={(e) => setNewSlot({ ...newSlot, time: e.target.value })}
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
            />
            <input
              type="text"
              placeholder="Sport Type"
              value={newSlot.sport}
              onChange={(e) => setNewSlot({ ...newSlot, sport: e.target.value })}
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="number"
                placeholder="Capacity"
                value={newSlot.capacity}
                onChange={(e) => setNewSlot({ ...newSlot, capacity: e.target.value })}
                className="border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
              />
              <input
                type="number"
                placeholder="Already Booked"
                value={newSlot.booked}
                onChange={(e) => setNewSlot({ ...newSlot, booked: e.target.value })}
                className="border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleAddSlot}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Add Slot
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="flex-1 bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {slots.map((slot) => (
          <div key={slot.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-center">
              <div className="flex-1">
                <div className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-2">
                  <Clock size={24} />
                  {slot.time}
                </div>
                <p className="text-gray-600">{slot.sport}</p>
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="flex gap-6">
                    <span className="text-sm text-gray-600">Capacity: {slot.capacity}</span>
                    <span className="text-sm text-green-600 font-semibold">Booked: {slot.booked}/{slot.capacity}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all"
                      style={{ width: `${(slot.booked / slot.capacity) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleDeleteSlot(slot.id)}
                className="text-red-600 hover:text-red-800 font-medium p-2 hover:bg-red-50 rounded"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SlotsPage;
