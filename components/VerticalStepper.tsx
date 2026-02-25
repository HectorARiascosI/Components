'use client';

import { CheckIcon, CreditCardIcon, DollarSignIcon } from 'lucide-react';

export default function VerticalStepper() {
  const steps = [
    { id: 1, title: 'Basic Details', status: 'completed' },
    { id: 2, title: 'Company Details', status: 'completed' },
    { id: 3, title: 'Subscription plan', status: 'current' },
    { id: 4, title: 'Payment details', status: 'pending' },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-8 left-8 w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
        <CreditCardIcon className="w-6 h-6 text-white" />
      </div>

      <div className="mt-20 space-y-6">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-start gap-4">
            {/* Icon */}
            <div className="flex flex-col items-center">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  step.status === 'completed'
                    ? 'bg-green-500'
                    : step.status === 'current'
                    ? 'bg-indigo-600'
                    : 'bg-gray-300'
                }`}
              >
                {step.status === 'completed' ? (
                  <CheckIcon className="w-6 h-6 text-white" />
                ) : step.status === 'current' ? (
                  <CreditCardIcon className="w-6 h-6 text-white" />
                ) : (
                  <DollarSignIcon className="w-6 h-6 text-gray-500" />
                )}
              </div>
              {index < steps.length - 1 && (
                <div className="w-0.5 h-16 bg-gray-300 mt-2" />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 pt-2">
              <p className="text-xs text-gray-500 uppercase tracking-wide">STEP {step.id}</p>
              <h3 className="text-lg font-semibold text-gray-800">{step.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Help Button */}
      <div className="mt-12 flex items-center gap-3 text-gray-600 cursor-pointer hover:text-gray-800">
        <div className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center">
          <span className="text-lg font-semibold">?</span>
        </div>
        <div>
          <p className="text-sm text-gray-500">Having troubles?</p>
          <p className="text-sm font-semibold">Contact us</p>
        </div>
      </div>
    </div>
  );
}
