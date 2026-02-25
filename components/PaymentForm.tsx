'use client';

import { DollarSignIcon, CreditCardIcon, ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';

export default function PaymentForm() {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center">
          <DollarSignIcon className="w-6 h-6 text-white" />
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">STEP 4 / 5</p>
          <h3 className="text-xl font-bold text-gray-800">Payment Details</h3>
        </div>
      </div>

      <div className="w-full h-px bg-gray-200 mb-6" />

      {/* Card Details Section */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">
          Card Details
        </h4>
        <p className="text-gray-800 font-medium mb-4">Alex Parkinson</p>

        <div className="flex items-center gap-2 mb-6">
          <CreditCardIcon className="w-5 h-5 text-indigo-600" />
          <span className="text-gray-800 font-mono">4858 3445</span>
          <span className="text-gray-400">|</span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm text-gray-500 mb-2">Expiry</label>
            <input
              type="text"
              placeholder="MM/YY"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-500 mb-2">CVV</label>
            <input
              type="text"
              placeholder="123"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      </div>

      {/* Billing Address Section */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">
          Billing Address
        </h4>
        <input
          type="text"
          placeholder="Street Address"
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-4"
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="City"
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="text"
            placeholder="State"
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button className="flex-1 px-6 py-3 border border-gray-300 rounded-xl text-gray-700 font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
          <ArrowLeftIcon className="w-4 h-4" />
          Previous
        </button>
        <button className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2">
          Next
          <ArrowRightIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
