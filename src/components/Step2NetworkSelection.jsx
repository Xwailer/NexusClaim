import React from 'react';
import { ArrowLeft, ArrowRight, Network, Zap, CheckCircle2, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const Step2NetworkSelection = ({
  selectedCrypto,
  selectedNetwork,
  onSelectNetwork,
  onNextStep,
  onPrevStep
}) => {
  if (!selectedCrypto) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header section */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold">
          <img src={selectedCrypto.logoUrl} alt={selectedCrypto.name} className="w-4 h-4" />
          <span>{selectedCrypto.name} ({selectedCrypto.symbol})</span>
        </div>

        {/* Title required: SELECT NETWORK in bold uppercase */}
        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-wider uppercase">
          SELECT NETWORK
        </h2>

        <p className="text-slate-400 text-sm max-w-md mx-auto font-sans">
          Choose the transfer network matching your receiving wallet to avoid cross-chain transaction delays.
        </p>
      </div>

      {/* Dynamic Network Option Buttons */}
      <div className="space-y-3 pt-2">
        {selectedCrypto.networks.map((net) => {
          const isSelected = selectedNetwork === net.name;

          return (
            <div
              key={net.id}
              onClick={() => onSelectNetwork(net.name)}
              className={`group relative rounded-2xl p-5 cursor-pointer transition-all duration-300 flex items-center justify-between glass-panel ${
                isSelected
                  ? 'border-2 border-[#00FF7F] bg-[#16222f] shadow-lg shadow-[#00FF7F]/20 scale-[1.01]'
                  : 'glass-panel-hover border-slate-800'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                  isSelected ? 'bg-[#00FF7F]/20 text-[#00FF7F]' : 'bg-slate-800/80 text-slate-400 group-hover:text-white'
                }`}>
                  <Network className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <h4 className="font-display font-bold text-sm sm:text-base text-white group-hover:text-[#00FF7F] transition-colors">
                      {net.name}
                    </h4>
                    {net.tag && (
                      <span className="px-2 py-0.5 text-[9px] sm:text-[10px] font-mono font-bold uppercase rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex-shrink-0">
                        {net.tag}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-400 font-mono mt-0.5">
                    Est. Gas Fee: <span className="text-[#00FF7F] font-bold">{net.fee}</span> • Instant Transfer
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {isSelected ? (
                  <CheckCircle2 className="w-6 h-6 text-[#00FF7F] fill-[#00FF7F]/20" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-slate-700 group-hover:border-slate-500" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Action CTA & Navigation */}
      <div className="pt-4 space-y-4">
        <button
          disabled={!selectedNetwork}
          onClick={onNextStep}
          className={`w-full py-4 px-8 rounded-xl font-display font-bold text-base tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-3 ${
            selectedNetwork
              ? 'bg-gradient-to-r from-[#00FF7F] to-emerald-500 text-slate-950 shadow-lg shadow-[#00FF7F]/30 hover:shadow-xl hover:shadow-[#00FF7F]/50 hover:scale-[1.01] active:scale-[0.99] cursor-pointer'
              : 'bg-slate-800 text-slate-500 cursor-not-allowed opacity-60'
          }`}
        >
          <span>Continue to Address Input</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* Navigation: Discreet textual button "<- Back" in lower area */}
        <div className="flex justify-center">
          <button
            onClick={onPrevStep}
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors py-2 px-4 rounded-lg hover:bg-slate-800/50 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>&lt;- Back</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Step2NetworkSelection;
