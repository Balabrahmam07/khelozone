'use client';

import React from 'react';
import { TrendingUp, DollarSign, Wallet } from 'lucide-react';

const EarningsPage = () => {
  const earnings = [
    { month: 'January', amount: '₹28,500', bookings: 57 },
    { month: 'February', amount: '₹32,100', bookings: 64 },
    { month: 'March', amount: '₹35,800', bookings: 71 },
    { month: 'April', amount: '₹42,300', bookings: 85 },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Earnings</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Earnings</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">₹1,38,700</p>
            </div>
            <DollarSign className="text-green-600" size={40} />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">This Month</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">₹42,300</p>
            </div>
            <Wallet className="text-blue-600" size={40} />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Growth</p>
              <p className="text-3xl font-bold text-purple-600 mt-2">+18.5%</p>
            </div>
            <TrendingUp className="text-purple-600" size={40} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Month</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Amount</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Bookings</th>
            </tr>
          </thead>
          <tbody>
            {earnings.map((earning, index) => (
              <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{earning.month}</td>
                <td className="px-6 py-4 font-bold text-green-600">{earning.amount}</td>
                <td className="px-6 py-4 text-gray-900">{earning.bookings}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EarningsPage;
