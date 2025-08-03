import React from 'react';
import {
  User,
  BookOpen,
  MapPin,
  IdCard,
  Users,
  CreditCard,
  Check,
} from 'lucide-react';

const icons = [
  User,         // Personal Info
  BookOpen,     // Select Course
  MapPin,       // Contact & Address
  IdCard,       // Other Details
  Users,        // Referral
  CreditCard,   // Review & Payment
];

export default function StepProgressBar({ steps, currentStep, onStepClick }) {
  return (
    <nav 
      aria-label="Progress" 
      className="w-full bg-gray-50 mb-8 rounded-2xl mx-auto px-2 sm:px-5 py-4 sm:py-8 select-none shadow-inner border border-gray-200"
    >
      <ol className="flex justify-between items-center relative overflow-x-auto">
        {steps.map((label, idx) => {
          const isCompleted = idx < currentStep;
          const isActive = idx === currentStep;
          const Icon = icons[idx];

          return (
            <li
              key={idx}
              className="flex items-center flex-shrink-0"
              style={{ flex: idx === steps.length - 1 ? 'none' : 1 }}
            >
              <div className="flex flex-col items-center w-12 sm:w-16">
                <button
                  type="button"
                  disabled={!isCompleted}
                  onClick={() => isCompleted && onStepClick(idx)}
                  className={`
                    relative group z-10 flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2
                    transition-transform duration-300
                    ${isCompleted
                      ? 'bg-red-600 border-red-700 text-white hover:scale-110 focus:outline-none focus:ring-2 focus:ring-red-500 cursor-pointer'
                      : isActive
                      ? 'bg-white border-red-600 text-red-600 cursor-default scale-110 shadow-md'
                      : 'bg-white border-gray-300 text-gray-400 cursor-default'}
                  `}
                  aria-current={isActive ? 'step' : undefined}
                  aria-disabled={!isCompleted}
                  aria-label={`Step ${idx + 1}: ${label}${isActive ? ' (current step)' : ''}`}
                >
                  {isCompleted ? <Check size={20} className="sm:w-6 sm:h-6" /> : <Icon size={20} className="sm:w-6 sm:h-6" />}

                  {/* Tooltip (desktop only) */}
                  <span
                    role="tooltip"
                    className="hidden md:block absolute bottom-full mb-2 w-max max-w-xs px-3 py-1 rounded-md bg-gray-800 text-white text-xs font-medium whitespace-nowrap opacity-0 pointer-events-none transition-opacity duration-200
                      group-hover:opacity-100 group-focus:opacity-100"
                    style={{ left: '50%', transform: 'translateX(-50%)' }}
                  >
                    {label}
                  </span>
                </button>

                {/* Title separate from button */}
                <span
                  className={`
                    mt-2 sm:mt-3 text-center text-[10px] sm:text-xs font-semibold
                    ${isActive ? 'text-red-600' : isCompleted ? 'text-gray-800' : 'text-gray-500'}
                  `}
                >
                  {label}
                </span>
              </div>

              {/* connecting line except last */}
              {idx !== steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`flex-1 h-1 mx-1 sm:mx-3 rounded ${
                    isCompleted ? 'bg-red-600' : 'bg-gray-300'
                  }`}
                  style={{ marginTop: '1.75rem' }} // adjust for mobile
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}