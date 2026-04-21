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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Bookings</h1>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/30 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-200">User</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-200">Court</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-200">Date & Time</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-200">Amount</th>
               </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr 
                  key={booking.id} 
                  className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <User size={18} className="text-gray-400 dark:text-gray-500" />
                      <span className="text-gray-900 dark:text-gray-100">{booking.user}</span>
                    </div>
                   </td>
                  <td className="px-6 py-4 text-gray-900 dark:text-gray-100">{booking.court}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Calendar size={18} className="text-gray-400 dark:text-gray-500" />
                      <span className="text-gray-900 dark:text-gray-100">
                        {booking.date} {booking.time}
                      </span>
                    </div>
                   </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 font-semibold text-green-600 dark:text-green-400">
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
    </div>
  );
};

export default BookingsPage;