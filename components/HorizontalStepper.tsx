'use client';

import { CheckIcon, ShieldIcon, CodeIcon } from 'lucide-react';

export default function HorizontalStepper() {
  const steps = [
    { id: 1, title: 'Card Details', status: 'completed', label: 'Completed' },
    { id: 2, title: 'Form Review', status: 'completed', label: 'Completed' },
    { id: 3, title: 'Authenticate OTP', status: 'current', label: 'In Progress' },
    { id: 4, title: 'Create Code', status: 'pending', label: 'Pending' },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            <div className="flex flex-col items-center flex-1">
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center ${
                  step.status === 'completed'
                    ? 'bg-green-500'
                    : step.status === 'current'
                    ? 'bg-indigo-600'
                    : 'bg-gray-300'
                }`}
              >
                {step.status === 'completed' ? (
                  <CheckIcon className="w-7 h-7 text-white" />
                ) : step.status === 'current' ? (
                  <ShieldIcon className="w-7 h-7 text-white" />
                ) : (
                  <CodeIcon className="w-7 h-7 text-gray-500" />
                )}
              </div>

              {/* Text */}
              <div className="mt-3 text-center">
                <p className="text-xs text-gray-500 uppercase tracking-wide">STEP {step.id}</p>
                <h3 className="text-sm font-semibold text-gray-800">{step.title}</h3>
                <span
                  className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-medium ${
                    step.status === 'completed'
                      ? 'bg-green-100 text-green-700'
                      : step.status === 'current'
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={`h-0.5 w-full -mt-12 ${
                  step.status === 'completed' ? 'bg-green-500' : 'bg-gray-300'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
