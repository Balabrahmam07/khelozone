'use client';

import React, { useState } from 'react';
import { TrendingUp, DollarSign, Wallet, Calendar, Clock, ChevronDown, ChevronUp, Check, X } from 'lucide-react';

const EarningsPage = () => {
  const [expandedDay, setExpandedDay] = useState<string | null>(null);

  // Mock data for daily earnings with time slots - Fixed logic
  const dailyEarnings = [
    {
      date: '2026-04-15',
      day: 'Today',
      totalAmount: '₹5,500',
      totalBookings: 7,
      slots: [
        { time: '06:00 - 07:00', amount: '₹500', isBooked: true, court: 'Turf Cricket' },
        { time: '07:00 - 08:00', amount: '₹500', isBooked: true, court: 'Pickleball – Court A' },
        { time: '08:00 - 09:00', amount: '₹500', isBooked: false, court: 'Pickleball – Court B' },
        { time: '10:00 - 11:00', amount: '₹500', isBooked: true, court: 'Turf Cricket' },
        { time: '15:00 - 16:00', amount: '₹500', isBooked: true, court: 'Pickleball – Court C' },
        { time: '16:00 - 17:00', amount: '₹500', isBooked: true, court: 'Turf Cricket' },
        { time: '17:00 - 18:00', amount: '₹500', isBooked: true, court: 'Pickleball – Court A' },
        { time: '19:00 - 20:00', amount: '₹500', isBooked: false, court: 'Pickleball – Court B' },
        { time: '20:00 - 21:00', amount: '₹500', isBooked: true, court: 'Pickleball – Court A' },
      ]
    },
    {
      date: '2026-04-14',
      day: 'Yesterday',
      totalAmount: '₹4,500',
      totalBookings: 9,
      slots: [
        { time: '07:00 - 08:00', amount: '₹500', isBooked: true, court: 'Pickleball – Court A' },
        { time: '09:00 - 10:00', amount: '₹500', isBooked: true, court: 'Turf Cricket' },
        { time: '11:00 - 12:00', amount: '₹500', isBooked: false, court: 'Pickleball – Court B' },
        { time: '16:00 - 17:00', amount: '₹500', isBooked: true, court: 'Turf Cricket' },
        { time: '18:00 - 19:00', amount: '₹500', isBooked: true, court: 'Pickleball – Court C' },
        { time: '20:00 - 21:00', amount: '₹500', isBooked: true, court: 'Pickleball – Court A' },
      ]
    },
    {
      date: '2026-04-13',
      day: 'Monday',
      totalAmount: '₹6,000',
      totalBookings: 12,
      slots: [
        { time: '06:00 - 07:00', amount: '₹500', isBooked: true, court: 'Turf Cricket' },
        { time: '08:00 - 09:00', amount: '₹500', isBooked: true, court: 'Pickleball – Court B' },
        { time: '10:00 - 11:00', amount: '₹500', isBooked: true, court: 'Turf Cricket' },
        { time: '15:00 - 16:00', amount: '₹500', isBooked: true, court: 'Pickleball – Court A' },
        { time: '17:00 - 18:00', amount: '₹500', isBooked: true, court: 'Pickleball – Court C' },
        { time: '19:00 - 20:00', amount: '₹500', isBooked: true, court: 'Pickleball – Court B' },
        { time: '20:00 - 21:00', amount: '₹500', isBooked: true, court: 'Turf Cricket' },
      ]
    },
    {
      date: '2026-04-12',
      day: 'Sunday',
      totalAmount: '₹7,000',
      totalBookings: 14,
      slots: [
        { time: '06:00 - 07:00', amount: '₹500', isBooked: true, court: 'Turf Cricket' },
        { time: '07:00 - 08:00', amount: '₹500', isBooked: true, court: 'Pickleball – Court A' },
        { time: '08:00 - 09:00', amount: '₹500', isBooked: true, court: 'Pickleball – Court B' },
        { time: '09:00 - 10:00', amount: '₹500', isBooked: true, court: 'Turf Cricket' },
        { time: '10:00 - 11:00', amount: '₹500', isBooked: true, court: 'Pickleball – Court C' },
        { time: '15:00 - 16:00', amount: '₹500', isBooked: false, court: 'Pickleball – Court A' },
        { time: '16:00 - 17:00', amount: '₹500', isBooked: true, court: 'Turf Cricket' },
        { time: '19:00 - 20:00', amount: '₹500', isBooked: false, court: 'Pickleball – Court B' },
      ]
    },
  ];

  const totalEarnings = dailyEarnings.reduce((sum, day) => {
    const amount = parseInt(day.totalAmount.replace('₹', ''));
    return sum + amount;
  }, 0);

  const todayEarnings = dailyEarnings.find(day => day.day === 'Today');
  const thisMonthEarnings = dailyEarnings.reduce((sum, day) => {
    const amount = parseInt(day.totalAmount.replace('₹', ''));
    return sum + amount;
  }, 0);

  const averageDailyEarnings = Math.round(totalEarnings / dailyEarnings.length);
  const growth = ((todayEarnings ? parseInt(todayEarnings.totalAmount.replace('₹', '')) : 0) / averageDailyEarnings * 100 - 100).toFixed(1);

  const toggleDay = (date: string) => {
    setExpandedDay(expandedDay === date ? null : date);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Earnings</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/30 p-6 transition-colors">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Total Earnings</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                ₹{totalEarnings.toLocaleString('en-IN')}
              </p>
            </div>
            
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/30 p-6 transition-colors">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Todays Earnings</p>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">
                {todayEarnings?.totalAmount || '₹0'}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {todayEarnings?.totalBookings || 0} bookings today
              </p>
            </div>
            <Wallet className="text-blue-600 dark:text-blue-400" size={40} />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/30 p-6 transition-colors">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">This Month</p>
              <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mt-2">
                ₹{thisMonthEarnings.toLocaleString('en-IN')}
              </p>
            </div>
            <Calendar className="text-purple-600 dark:text-purple-400" size={40} />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/30 p-6 transition-colors">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">vs Average</p>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">
                {growth}%
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Avg: ₹{averageDailyEarnings.toLocaleString('en-IN')}/day
              </p>
            </div>
            <TrendingUp className="text-green-600 dark:text-green-400" size={40} />
          </div>
        </div>
      </div>

      {/* Daily Earnings Breakdown */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Calendar size={24} />
          Daily Earnings Breakdown
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">Click on any day to view detailed time slot earnings</p>
        
        <div className="space-y-3">
          {dailyEarnings.map((day) => (
            <div key={day.date} className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/30 overflow-hidden transition-all">
              <button
                onClick={() => toggleDay(day.date)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="text-left">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {day.day}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {day.date}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-sm font-medium text-green-600 dark:text-green-400">
                        {day.totalAmount}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {day.totalBookings} bookings
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {day.slots.length} time slots
                  </span>
                  {expandedDay === day.date ? (
                    <ChevronUp size={20} className="text-gray-500 dark:text-gray-400" />
                  ) : (
                    <ChevronDown size={20} className="text-gray-500 dark:text-gray-400" />
                  )}
                </div>
              </button>

              {expandedDay === day.date && (
                <div className="border-t border-gray-200 dark:border-gray-700">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-gray-50 dark:bg-gray-700/50">
                          <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-200">
                            <Clock size={16} className="inline mr-1" /> Time Slot
                          </th>
                          <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-200">Court</th>
                          <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-200">Status</th>
                          <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-200">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {day.slots.map((slot, idx) => (
                          <tr 
                            key={idx}
                            className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
                          >
                            <td className="px-6 py-3 text-sm text-gray-900 dark:text-gray-100">
                              {slot.time}
                            </td>
                            <td className="px-6 py-3 text-sm text-gray-600 dark:text-gray-300">
                              {slot.court}
                            </td>
                            <td className="px-6 py-3 text-sm">
                              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                                slot.isBooked 
                                  ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                                  : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                              }`}>
                                {slot.isBooked ? (
                                  <>
                                    <Check size={12} /> Booked
                                  </>
                                ) : (
                                  <>
                                    <X size={12} /> Available
                                  </>
                                )}
                              </span>
                            </td>
                            <td className="px-6 py-3 text-sm font-semibold text-green-600 dark:text-green-400">
                              {slot.isBooked ? slot.amount : '₹0'}
                            </td>
                          </tr>
                        ))}
                        <tr className="bg-gray-50 dark:bg-gray-700/30">
                          <td colSpan={3} className="px-6 py-3 text-sm font-semibold text-gray-900 dark:text-white text-right">
                            Total:
                          </td>
                          <td className="px-6 py-3 text-sm font-bold text-green-600 dark:text-green-400">
                            {day.totalAmount}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Summary Section */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Summary Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Peak Day</p>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              {dailyEarnings.reduce((max, day) => {
                const amount = parseInt(day.totalAmount.replace('₹', ''));
                const maxAmount = parseInt(max.totalAmount.replace('₹', ''));
                return amount > maxAmount ? day : max;
              }).day}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Average Daily Earnings</p>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              ₹{averageDailyEarnings.toLocaleString('en-IN')}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Bookings (Last 4 days)</p>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              {dailyEarnings.reduce((sum, day) => sum + day.totalBookings, 0)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarningsPage;