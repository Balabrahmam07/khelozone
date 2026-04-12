'use client';

import React from 'react';
import { Calendar, User, DollarSign } from 'lucide-react';

const BookingsPage = () => {
  const bookings = [
    { id: 1, user: 'Aditya Kumar', court: 'Court A', date: '2026-04-15', time: '10:00 AM', amount: '₹500' },
    { id: 2, user: 'Priya Nair', court: 'Court B', date: '2026-04-16', time: '3:00 PM', amount: '₹350' },
    { id: 3, user: 'Rahul Mehta', court: 'Court C', date: '2026-04-17', time: '6:00 PM', amount: '₹800' },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Bookings</h1>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">User</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Court</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Date & Time</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Amount</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <User size={18} className="text-gray-400" />
                    {booking.user}
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-900">{booking.court}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Calendar size={18} className="text-gray-400" />
                    {booking.date} {booking.time}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 font-semibold text-green-600">
                    <DollarSign size={18} />
                    {booking.amount}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookingsPage;
