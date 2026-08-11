import React from 'react';
import { CRYPTO_ASSETS } from '../data/cryptoData';
import { Sparkles, ArrowRight, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const Step1AssetSelection = ({ selectedCrypto, onSelectCrypto, onNextStep }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header Eyecatcher */}
      <div className="text-center space-y-2 sm:space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-0.5 sm:py-1 rounded-full bg-[#00FF7F]/10 border border-[#00FF7F]/30 text-[#00FF7F] text-[11px] sm:text-xs font-semibold uppercase tracking-wider mb-0.5">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          <span>Instant Payout Faucet • Cycle Active</span>
        </div>
        
        <h1 className="text-xl sm:text-4xl font-display font-extrabold text-white tracking-tight leading-tight">
          Claim <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF7F] via-emerald-300 to-teal-400 font-black">$30 FREE</span> Crypto Every 5 Hours
        </h1>
        
        <p className="text-slate-400 text-xs sm:text-sm max-w-lg mx-auto font-sans">
          Select your preferred cryptocurrency asset below to initiate your instant zero-fee transfer protocol.
        </p>
      </div>

      {/* 2x2 Grid of 4 Interactive Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 gap-2.5 sm:gap-4 pt-1">
        {CRYPTO_ASSETS.map((crypto) => {
          const isSelected = selectedCrypto?.id === crypto.id;

          return (
            <div
              key={crypto.id}
              onClick={() => {
                onSelectCrypto(crypto);
                // Instant 1-click auto-advance to Step 2!
                setTimeout(() => {
                  onNextStep();
                }, 150);
              }}
              className={`relative group rounded-2xl p-2.5 sm:p-6 cursor-pointer transition-all duration-300 glass-panel ${
                isSelected
                  ? 'border-2 border-[#00FF7F] bg-[#16222f] shadow-xl shadow-[#00FF7F]/20 scale-[1.02]'
                  : 'glass-panel-hover border-slate-800/80 hover:border-[#00FF7F]/50 hover:scale-[1.01]'
              }`}
            >
              {/* Top-Right Badge "$30 FREE" in glowing luminous green text */}
              <div className="absolute top-1.5 right-1.5 sm:top-3.5 sm:right-3.5">
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-xs font-mono font-bold text-[#00FF7F] bg-[#00FF7F]/10 border border-[#00FF7F]/40 neon-glow-green-sm">
                  $30 FREE
                </span>
              </div>

              {/* Card Main Body */}
              <div className="flex flex-col items-center text-center space-y-1.5 sm:space-y-3 pt-1">
                
                {/* Centered Logo with Ambient Glow */}
                <div 
                  className="relative w-10 h-10 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl p-1.5 sm:p-3 flex items-center justify-center transition-transform group-hover:scale-110 duration-300"
                  style={{ backgroundColor: crypto.bgGlow }}
                >
                  <img
                    src={crypto.logoUrl}
                    alt={crypto.name}
                    className="w-7 h-7 sm:w-12 sm:h-12 object-contain drop-shadow-md"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://cryptologos.cc/logos/bitcoin-btc-logo.png';
                    }}
                  />
                </div>

                {/* Crypto Name & Symbol */}
                <div>
                  <h3 className="text-sm sm:text-xl font-display font-bold text-white group-hover:text-[#00FF7F] transition-colors">
                    {crypto.name}
                  </h3>
                  <span className="text-[10px] sm:text-xs font-mono text-slate-400 uppercase tracking-widest">
                    {crypto.symbol}
                  </span>
                </div>

                {/* Equivalent Approx Value */}
                <div className="w-full pt-1.5 border-t border-slate-800/80 flex items-center justify-between text-[11px] sm:text-xs">
                  <span className="font-mono font-bold text-[#00FF7F] text-[10px] sm:text-xs">
                    {crypto.approxValue}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-semibold text-emerald-400 group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                    Select ➔
                  </span>
                </div>

              </div>

              {/* Selection Checkmark Overlay */}
              {isSelected && (
                <div className="absolute bottom-3 right-3 text-[#00FF7F]">
                  <CheckCircle2 className="w-5 h-5 fill-[#00FF7F]/20" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Instant 1-Click Selection Prompt */}
      <div className="pt-2 text-center">
        <p className="text-xs text-slate-400 flex items-center justify-center gap-1.5 font-medium">
          <Sparkles className="w-4 h-4 text-[#00FF7F] animate-pulse" />
          <span>Click any crypto card above to instantly project to Network Selection</span>
        </p>
      </div>
    </motion.div>
  );
};

export default Step1AssetSelection;
