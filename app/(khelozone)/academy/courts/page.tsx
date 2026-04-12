'use client';

import React, { useState } from 'react';
import { Plus, Trash2, Edit, Ruler, Save, X } from 'lucide-react';

interface Court {
  id: number;
  name: string;
  sport: string;
  dimensions: string;
  capacity: number;
  price: number;
}

const CourtsPage = () => {
  const [courts, setCourts] = useState<Court[]>([
    {
      id: 1,
      name: 'Court A',
      sport: 'Cricket',
      dimensions: '20m x 30m',
      capacity: 12,
      price: 500,
    },
    {
      id: 2,
      name: 'Court B',
      sport: 'Badminton',
      dimensions: '17m x 10m',
      capacity: 6,
      price: 350,
    },
    {
      id: 3,
      name: 'Court C',
      sport: 'Football',
      dimensions: '40m x 30m',
      capacity: 15,
      price: 800,
    },
  ]);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Court | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [newCourt, setNewCourt] = useState({ name: '', sport: '', dimensions: '', capacity: '', price: '' });

  const handleAddCourt = () => {
    if (!newCourt.name || !newCourt.sport) {
      setNotification('Please fill all fields!');
      setTimeout(() => setNotification(null), 3000);
      return;
    }
    const court: Court = {
      id: Date.now(),
      name: newCourt.name,
      sport: newCourt.sport,
      dimensions: newCourt.dimensions,
      capacity: parseInt(newCourt.capacity) || 0,
      price: parseInt(newCourt.price) || 0,
    };
    setCourts([...courts, court]);
    setNewCourt({ name: '', sport: '', dimensions: '', capacity: '', price: '' });
    setShowAddForm(false);
    setNotification('✓ Court added successfully!');
    setTimeout(() => setNotification(null), 3000);
  };

  const handleEditClick = (court: Court) => {
    setEditingId(court.id);
    setEditForm({ ...court });
  };

  const handleSaveEdit = () => {
    if (!editForm) return;
    setCourts(courts.map(c => c.id === editForm.id ? editForm : c));
    setEditingId(null);
    setEditForm(null);
    setNotification('✓ Court updated successfully!');
    setTimeout(() => setNotification(null), 3000);
  };

  const handleDelete = (id: number) => {
    setCourts(courts.filter(c => c.id !== id));
    setNotification('✓ Court deleted successfully!');
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Courts Management</h1>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
        >
          <Plus size={20} />
          Add Court
        </button>
      </div>

      {notification && (
        <div className="mb-6 p-4 bg-blue-100 text-blue-800 rounded-lg">
          {notification}
        </div>
      )}

      {showAddForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 border-2 border-blue-200">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Add New Court</h2>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Court Name"
              value={newCourt.name}
              onChange={(e) => setNewCourt({ ...newCourt, name: e.target.value })}
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
            />
            <input
              type="text"
              placeholder="Sport"
              value={newCourt.sport}
              onChange={(e) => setNewCourt({ ...newCourt, sport: e.target.value })}
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
            />
            <input
              type="text"
              placeholder="Dimensions (e.g., 20m x 30m)"
              value={newCourt.dimensions}
              onChange={(e) => setNewCourt({ ...newCourt, dimensions: e.target.value })}
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="number"
                placeholder="Capacity"
                value={newCourt.capacity}
                onChange={(e) => setNewCourt({ ...newCourt, capacity: e.target.value })}
                className="border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
              />
              <input
                type="number"
                placeholder="Price/Hour"
                value={newCourt.price}
                onChange={(e) => setNewCourt({ ...newCourt, price: e.target.value })}
                className="border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleAddCourt}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Save
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="flex-1 bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courts.map((court) => (
          <div key={court.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            {editingId === court.id && editForm ? (
              <>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full border-2 border-blue-300 rounded px-2 py-1 mb-3 font-bold text-lg"
                />
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editForm.sport}
                    onChange={(e) => setEditForm({ ...editForm, sport: e.target.value })}
                    className="w-full border-2 border-gray-300 rounded px-2 py-1"
                    placeholder="Sport"
                  />
                  <input
                    type="text"
                    value={editForm.dimensions}
                    onChange={(e) => setEditForm({ ...editForm, dimensions: e.target.value })}
                    className="w-full border-2 border-gray-300 rounded px-2 py-1"
                    placeholder="Dimensions"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={editForm.capacity}
                      onChange={(e) => setEditForm({ ...editForm, capacity: parseInt(e.target.value) || 0 })}
                      className="border-2 border-gray-300 rounded px-2 py-1"
                      placeholder="Capacity"
                    />
                    <input
                      type="number"
                      value={editForm.price}
                      onChange={(e) => setEditForm({ ...editForm, price: parseInt(e.target.value) || 0 })}
                      className="border-2 border-gray-300 rounded px-2 py-1"
                      placeholder="Price"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleSaveEdit}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded font-medium flex items-center justify-center gap-2"
                    >
                      <Save size={18} />
                      Save
                    </button>
                    <button
                      onClick={() => {
                        setEditingId(null);
                        setEditForm(null);
                      }}
                      className="flex-1 bg-gray-400 hover:bg-gray-500 text-white px-3 py-2 rounded font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{court.name}</h3>
                    <p className="text-gray-600">{court.sport}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditClick(court)}
                      className="text-blue-600 hover:text-blue-800 font-medium p-2 hover:bg-blue-50 rounded"
                      title="Edit"
                    >
                      <Edit size={20} />
                    </button>
                    <button
                      onClick={() => handleDelete(court.id)}
                      className="text-red-600 hover:text-red-800 font-medium p-2 hover:bg-red-50 rounded"
                      title="Delete"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Ruler size={18} />
                    <span>{court.dimensions}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-600 text-sm">Capacity</p>
                      <p className="text-lg font-bold text-gray-900">{court.capacity} players</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Price/Hour</p>
                      <p className="text-lg font-bold text-green-600">₹{court.price}</p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourtsPage;
