import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Wallet, AlertCircle, CheckCircle, Clipboard } from 'lucide-react';
import { motion } from 'framer-motion';
import { CryptoIcon } from './LiveClaimsSidebar';

export const Step3AddressInput = ({
  selectedCrypto,
  selectedNetwork,
  walletAddress,
  onUpdateAddress,
  onNextStep,
  onPrevStep
}) => {
  const [touched, setTouched] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!selectedCrypto || !selectedNetwork) return null;

  const placeholderText = `Enter your ${selectedNetwork} address`;

  const validateAddress = (val) => {
    if (!val || val.trim().length === 0) {
      return 'Wallet address cannot be empty.';
    }
    if (val.trim().length < 12) {
      return 'Address is too short. Please enter a valid wallet address.';
    }
    return '';
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    onUpdateAddress(val);
    if (touched) {
      setErrorMsg(validateAddress(val));
    }
  };

  const handlePasteDemo = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        onUpdateAddress(text);
        setTouched(true);
        setErrorMsg(validateAddress(text));
        return;
      }
    } catch (err) {
      // Fallback sample address for demo
    }
    const sampleAddrs = {
      Bitcoin: 'bc1q5bb2a9k1m0p8x3v7z9q2w4e6r8t0y2u4i6o8p0',
      Ethereum: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
      Solana: '7XwK2n9mLp4v8x3q1z0w9e8r7t6y5u4i3o2p1a0s',
      Tether: 'T9zXmP8k7v6w5e4r3t2y1u0i9o8p7a6s5d'
    };
    const demoAddr = sampleAddrs[selectedCrypto.name] || '0x71C7656EC7ab88b098defB751B7401B5f6d8976F';
    onUpdateAddress(demoAddr);
    setTouched(true);
    setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    const err = validateAddress(walletAddress);
    if (err) {
      setErrorMsg(err);
      return;
    }
    setErrorMsg('');
    onNextStep();
  };

  const isValid = walletAddress && walletAddress.trim().length >= 12;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header Title required: RECEIVING ADDRESS */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00FF7F]/10 border border-[#00FF7F]/30 text-[#00FF7F] text-xs font-semibold">
          <Wallet className="w-3.5 h-3.5" />
          <span>Payout Destination • {selectedCrypto.symbol}</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-wider uppercase">
          RECEIVING ADDRESS
        </h2>

        <p className="text-slate-400 text-sm max-w-md mx-auto font-sans">
          Enter your <span className="text-white font-semibold">{selectedNetwork}</span> compatible wallet address to receive your instant payout.
        </p>
      </div>

      {/* Summary Badge - Fully Mobile Responsive */}
      <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-slate-800/90 p-1.5 flex items-center justify-center border border-slate-700/60 flex-shrink-0">
            <CryptoIcon symbol={selectedCrypto.symbol} className="w-full h-full" />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] text-slate-400 uppercase font-semibold tracking-wider">Selected Reward</div>
            <div className="font-display font-bold text-white text-sm sm:text-base truncate">
              {selectedCrypto.name} <span className="text-slate-400 font-normal text-xs">({selectedCrypto.approxValue})</span>
            </div>
          </div>
        </div>
        <div className="flex sm:flex-col items-center sm:items-end justify-between border-t border-slate-800/80 sm:border-t-0 pt-2.5 sm:pt-0">
          <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Network</div>
          <div className="font-mono font-bold text-xs text-[#00FF7F] bg-[#00FF7F]/10 border border-[#00FF7F]/30 px-2.5 py-1 rounded-lg">
            {selectedNetwork}
          </div>
        </div>
      </div>

      {/* Form Input Container */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <label className="font-mono uppercase text-slate-300 font-bold tracking-wider flex items-center gap-1.5">
              <Wallet className="w-4 h-4 text-[#00FF7F]" />
              <span>Wallet Address</span>
            </label>
          </div>

          <div className="relative">
            {/* Input field with placeholder "Enter your [Nom du Réseau] address" */}
            <input
              type="text"
              value={walletAddress}
              onChange={handleInputChange}
              onBlur={() => {
                setTouched(true);
                setErrorMsg(validateAddress(walletAddress));
              }}
              placeholder={placeholderText}
              className={`w-full py-4 px-4 pr-12 bg-[#0d121d] border-2 rounded-xl text-white font-mono text-sm placeholder:text-slate-600 focus:outline-none transition-all duration-200 ${
                touched && errorMsg
                  ? 'border-red-500/80 ring-2 ring-red-500/20'
                  : isValid
                    ? 'border-[#00FF7F] ring-2 ring-[#00FF7F]/20'
                    : 'border-slate-800 focus:border-[#00FF7F] focus:ring-2 focus:ring-[#00FF7F]/20'
              }`}
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              {isValid ? (
                <CheckCircle className="w-5 h-5 text-[#00FF7F]" />
              ) : touched && errorMsg ? (
                <AlertCircle className="w-5 h-5 text-red-400" />
              ) : null}
            </div>
          </div>

          {touched && errorMsg && (
            <p className="text-xs text-red-400 flex items-center gap-1 font-sans">
              <AlertCircle className="w-3.5 h-3.5" />
              {errorMsg}
            </p>
          )}

          <p className="text-[11px] text-slate-500 italic">
            Make sure your wallet supports {selectedNetwork}. Non-custodial wallets (Metamask, TrustWallet, Exodus, Phantom) recommended.
          </p>
        </div>

        {/* Action Button: Large button "CONFIRM & CLAIM" */}
        <button
          type="submit"
          className="w-full py-4 px-8 rounded-xl font-display font-extrabold text-base tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-3 bg-gradient-to-r from-[#00FF7F] via-emerald-400 to-teal-400 text-slate-950 shadow-xl shadow-[#00FF7F]/30 hover:shadow-2xl hover:shadow-[#00FF7F]/50 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
        >
          <span>CONFIRM &amp; CLAIM</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </form>

      {/* Navigation: Button "<- Back" at the bottom */}
      <div className="flex justify-center pt-2">
        <button
          onClick={onPrevStep}
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors py-2 px-4 rounded-lg hover:bg-slate-800/50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>&lt;- Back</span>
        </button>
      </div>
    </motion.div>
  );
};

export default Step3AddressInput;
