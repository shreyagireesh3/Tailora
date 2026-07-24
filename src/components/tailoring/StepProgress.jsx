import React from 'react';
import { Check } from 'lucide-react';

export default function StepProgress({ currentStep, maxReachedStep, onStepClick }) {
  const steps = [
    { num: 1, label: 'Base Resume' },
    { num: 2, label: 'Target Job' },
    { num: 3, label: 'Match Analysis' },
    { num: 4, label: 'Truth Check' },
    { num: 5, label: 'Tailored Results' },
  ];

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs mb-6">
      <div className="relative flex items-center justify-between">
        
        {/* Connector Line behind steps */}
        <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-1 bg-slate-100 -z-0">
          <div 
            className="h-full electric-gradient-bg transition-all duration-500 rounded-full"
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
          />
        </div>

        {steps.map((st) => {
          const isCompleted = st.num < currentStep;
          const isCurrent = st.num === currentStep;
          const isClickable = st.num <= maxReachedStep;

          return (
            <div
              key={st.num}
              onClick={() => isClickable && onStepClick(st.num)}
              className={`relative z-10 flex flex-col items-center gap-2 group ${
                isClickable ? 'cursor-pointer' : 'cursor-not-allowed opacity-60'
              }`}
            >
              <div 
                className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                  isCurrent
                    ? 'electric-gradient-bg text-white shadow-md shadow-blue-500/30 ring-4 ring-blue-100 scale-110'
                    : isCompleted
                    ? 'bg-emerald-500 text-white shadow-xs'
                    : 'bg-white border-2 border-slate-300 text-slate-400'
                }`}
              >
                {isCompleted ? <Check className="w-5 h-5 stroke-[3]" /> : st.num}
              </div>

              <span className={`text-[11px] font-bold tracking-tight text-center hidden md:block ${
                isCurrent
                  ? 'text-blue-600 font-extrabold'
                  : isCompleted
                  ? 'text-emerald-700'
                  : 'text-slate-400'
              }`}>
                {st.label}
              </span>
            </div>
          );
        })}

      </div>
    </div>
  );
}
