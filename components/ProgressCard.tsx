'use client';

import { CheckIcon, ShieldIcon, ClockIcon } from 'lucide-react';

export default function ProgressCard() {
  return (
    <div className="space-y-6">
      {/* Card Details - Completed */}
      <div className="bg-indigo-600 rounded-3xl shadow-xl p-6 text-white">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
            <CheckIcon className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-bold">Card Details</h3>
              <span className="px-3 py-1 bg-green-400 text-green-900 rounded-full text-xs font-semibold">
                Completed
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <ShieldIcon className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-bold">Form Review</h3>
              <span className="px-3 py-1 bg-indigo-400 text-indigo-900 rounded-full text-xs font-semibold">
                In Progress
              </span>
            </div>
            <p className="text-sm text-indigo-100">
              Application and forms will go through a step by step review process.
            </p>
          </div>
        </div>
      </div>

      {/* Application Review */}
      <div className="bg-white rounded-3xl shadow-xl p-6">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
            <ShieldIcon className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-gray-500 uppercase tracking-wide">STEP 2</p>
            <h3 className="text-xl font-bold text-gray-800">Application Review</h3>
            <p className="text-sm text-gray-600 mt-1">
              Application and forms will go through a step by step review process.
            </p>
          </div>
        </div>

        <div className="bg-indigo-600 rounded-2xl p-4">
          <div className="flex items-center gap-2 text-white mb-2">
            <ClockIcon className="w-4 h-4" />
            <span className="text-xs uppercase tracking-wide">Time Remaining</span>
          </div>
          <p className="text-3xl font-bold text-white mb-3">48 hours</p>
          <div className="w-full bg-indigo-400 rounded-full h-2">
            <div className="bg-white rounded-full h-2" style={{ width: '60%' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
