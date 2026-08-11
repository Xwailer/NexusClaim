import React from 'react';
import { Check } from 'lucide-react';

const STEPS = [
  { number: 1, label: 'Asset' },
  { number: 2, label: 'Network' },
  { number: 3, label: 'Address' },
  { number: 4, label: 'Verification' }
];

export const StepProgressBar = ({ currentStep, setStep }) => {
  return (
    <div className="w-full max-w-xl mx-auto mb-8 px-2">
      <div className="flex items-center justify-between relative">
        
        {/* Connector Line Background */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-800 rounded-full z-0" />
        
        {/* Animated Connector Fill */}
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-emerald-500 to-[#00FF7F] rounded-full z-0 transition-all duration-500 ease-out"
          style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
        />

        {STEPS.map((step) => {
          const isCompleted = currentStep > step.number;
          const isCurrent = currentStep === step.number;
          const isClickable = step.number < currentStep;

          return (
            <div 
              key={step.number} 
              className={`flex flex-col items-center relative z-10 ${isClickable ? 'cursor-pointer' : 'cursor-default'}`}
              onClick={() => isClickable && setStep(step.number)}
            >
              <div 
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center font-mono font-bold text-xs sm:text-sm transition-all duration-300 ${
                  isCompleted 
                    ? 'bg-[#00FF7F] text-slate-950 shadow-md shadow-[#00FF7F]/40' 
                    : isCurrent 
                      ? 'bg-[#121826] border-2 border-[#00FF7F] text-[#00FF7F] shadow-lg shadow-[#00FF7F]/30 ring-4 ring-[#00FF7F]/10 scale-110' 
                      : 'bg-[#121826] border border-slate-700 text-slate-500'
                }`}
              >
                {isCompleted ? <Check className="w-4 h-4 sm:w-5 sm:h-5 stroke-[3]" /> : step.number}
              </div>
              <span className={`text-[10px] sm:text-[11px] font-semibold mt-1.5 transition-colors tracking-tight text-center ${
                isCurrent ? 'text-[#00FF7F]' : isCompleted ? 'text-slate-200' : 'text-slate-500'
              }`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepProgressBar;
