import React, { useState, useEffect } from 'react';
import { Zap, ShieldCheck, Clock, Sparkles } from 'lucide-react';

const FIVE_HOURS_MS = 5 * 60 * 60 * 1000;
const STORAGE_KEY = 'cryptoclaim_cycle_end_timestamp';

const getOrInitCycleEndTime = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const now = Date.now();
    if (stored) {
      const endTime = parseInt(stored, 10);
      if (!isNaN(endTime) && endTime > now) {
        return endTime;
      }
    }
    const newEndTime = now + FIVE_HOURS_MS;
    localStorage.setItem(STORAGE_KEY, String(newEndTime));
    return newEndTime;
  } catch (e) {
    return Date.now() + FIVE_HOURS_MS;
  }
};

const calculateTimeRemaining = (targetEndTime) => {
  const diff = targetEndTime - Date.now();
  if (diff <= 0) {
    const newTarget = Date.now() + FIVE_HOURS_MS;
    try {
      localStorage.setItem(STORAGE_KEY, String(newTarget));
    } catch (e) {}
    return { hours: 4, minutes: 59, seconds: 59, targetEndTime: newTarget };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { hours, minutes, seconds, targetEndTime };
};

export const Navbar = ({ currentStep }) => {
  const [timeLeft, setTimeLeft] = useState(() => {
    const target = getOrInitCycleEndTime();
    return calculateTimeRemaining(target);
  });

  useEffect(() => {
    let target = getOrInitCycleEndTime();

    const timer = setInterval(() => {
      const remaining = calculateTimeRemaining(target);
      if (remaining.targetEndTime !== target) {
        target = remaining.targetEndTime;
      }
      setTimeLeft(remaining);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTwoDigits = (num) => String(num).padStart(2, '0');

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-[#0a0d14]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-2 sm:gap-3">
          <img 
            src="/logo.jpg" 
            alt="Cryptoclaim Logo" 
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl object-cover border border-[#00FF7F]/40 shadow-md shadow-[#00FF7F]/20 flex-shrink-0" 
          />
          <div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-white uppercase">
                Crypto<span className="text-[#00FF7F]">claim</span>
              </span>
              <span className="px-1.5 py-0.5 text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider bg-[#00FF7F]/10 text-[#00FF7F] border border-[#00FF7F]/30 rounded-md sm:rounded-full">
                V3.4
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans hidden sm:block">
              Free Instant Multi-Asset Distribution
            </p>
          </div>
        </div>

        {/* Middle Pool Stats (Desktop Only) */}
        <div className="hidden md:flex items-center gap-6 bg-slate-900/60 border border-slate-800/80 rounded-full px-5 py-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-slate-400">Pool Reserve:</span>
            <span className="text-xs font-mono font-bold text-white">$142,850 USDT</span>
          </div>
          <div className="h-3 w-[1px] bg-slate-800" />
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#00FF7F]" />
            <span className="text-xs text-slate-400">Payout Speed:</span>
            <span className="text-xs font-semibold text-[#00FF7F]">Instant</span>
          </div>
        </div>

        {/* Right Ultra-Professional Cycle Reset Timer Badge */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="flex items-center gap-2 bg-[#0f1522] border border-[#00FF7F]/30 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl shadow-lg shadow-[#00FF7F]/5">
            <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00FF7F] animate-pulse flex-shrink-0" />
            <div className="text-right">
              <div className="text-[9px] sm:text-[10px] uppercase font-mono font-extrabold text-slate-400 leading-none mb-0.5">
                CYCLE RESET
              </div>
              <div className="text-[11px] sm:text-xs font-mono font-black text-[#00FF7F] tracking-wider leading-none">
                {formatTwoDigits(timeLeft.hours)}:{formatTwoDigits(timeLeft.minutes)}:{formatTwoDigits(timeLeft.seconds)}
              </div>
            </div>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
