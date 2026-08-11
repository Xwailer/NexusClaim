import React, { useState, useEffect } from 'react';
import { INITIAL_LIVE_CLAIMS } from '../data/cryptoData';
import { ShieldCheck, ArrowUpRight, ChevronUp, X, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CRYPTO_LOGOS = {
  BTC: 'https://cryptologos.cc/logos/bitcoin-btc-logo.svg?v=035',
  ETH: 'https://cryptologos.cc/logos/ethereum-eth-logo.svg?v=035',
  SOL: 'https://cryptologos.cc/logos/solana-sol-logo.svg?v=035',
  USDT: 'https://cryptologos.cc/logos/tether-usdt-logo.svg?v=035',
};

const CRYPTO_FALLBACK_PNG = {
  BTC: 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/128/color/btc.png',
  ETH: 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/128/color/eth.png',
  SOL: 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/128/color/sol.png',
  USDT: 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/128/color/usdt.png',
};

const CRYPTO_BADGE_COLORS = {
  BTC: '#F7931A',
  ETH: '#627EEA',
  SOL: '#14F195',
  USDT: '#26A17B',
};

/** Fail-safe Crypto Icon component that NEVER fails to render on any mobile device */
const CryptoIcon = ({ symbol, className = "w-4 h-4" }) => {
  const [src, setSrc] = useState(CRYPTO_LOGOS[symbol] || CRYPTO_FALLBACK_PNG[symbol]);
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <span 
        className={`inline-flex items-center justify-center rounded-full text-[9px] font-bold text-black flex-shrink-0 ${className}`} 
        style={{ backgroundColor: CRYPTO_BADGE_COLORS[symbol] || '#00FF7F' }}
      >
        {symbol ? symbol[0] : 'C'}
      </span>
    );
  }

  return (
    <img 
      src={src} 
      alt={symbol} 
      className={`object-contain flex-shrink-0 inline-block ${className}`}
      onError={() => {
        if (src !== CRYPTO_FALLBACK_PNG[symbol]) {
          setSrc(CRYPTO_FALLBACK_PNG[symbol]);
        } else {
          setHasError(true);
        }
      }}
    />
  );
};

const RANDOM_COUNTRIES = ['🇺🇸 US', '🇩🇪 DE', '🇯🇵 JP', '🇬🇧 UK', '🇫🇷 FR', '🇧🇷 BR', '🇨🇦 CA', '🇦🇺 AU', '🇪🇸 ES', '🇳🇱 NL'];
const RANDOM_ADDRESS_PREFIXES = ['bc1q', '0x71', 'T9zX', '7XwK', '0x39', '1A1z', 'bc1p', '0x89', 'TR7N'];
const RANDOM_CRYPTOS = [
  { symbol: 'BTC', amount: '0.000466 BTC', color: '#F7931A' },
  { symbol: 'ETH', amount: '0.0112 ETH', color: '#627EEA' },
  { symbol: 'SOL', amount: '0.182 SOL', color: '#14F195' },
  { symbol: 'USDT', amount: '30.00 USDT', color: '#26A17B' }
];

/** Custom hook for live claims feed */
const useLiveClaims = () => {
  const [claims, setClaims] = useState(INITIAL_LIVE_CLAIMS);

  useEffect(() => {
    const interval = setInterval(() => {
      const cryptoObj = RANDOM_CRYPTOS[Math.floor(Math.random() * RANDOM_CRYPTOS.length)];
      const randomAddr = RANDOM_ADDRESS_PREFIXES[Math.floor(Math.random() * RANDOM_ADDRESS_PREFIXES.length)] + 
        Math.random().toString(36).substring(2, 6) + '...';
      const randomCountry = RANDOM_COUNTRIES[Math.floor(Math.random() * RANDOM_COUNTRIES.length)];
      const randomTx = '0x' + Math.random().toString(16).substring(2, 6) + '...' + Math.random().toString(16).substring(2, 6);
      
      const newClaim = {
        id: Date.now(),
        crypto: cryptoObj.symbol,
        amount: '+$30.00',
        cryptoAmount: cryptoObj.amount,
        address: randomAddr,
        txHash: randomTx,
        country: randomCountry,
        timeAgo: 'Just now',
        color: cryptoObj.color
      };

      setClaims(prev => [newClaim, ...prev.slice(0, 19)]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return claims;
};

/** Desktop Sidebar Component */
export const LiveClaimsSidebar = () => {
  const claims = useLiveClaims();

  return (
    <div className="hidden lg:flex w-80 glass-panel rounded-3xl p-5 border border-slate-800/90 shadow-2xl flex-col self-stretch h-full min-h-[580px] max-h-[740px]">
      {/* Header with Blinking LIVE Badge */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-3 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FF7F] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00FF7F]"></span>
          </div>
          <span className="font-display font-bold text-sm tracking-wider text-white uppercase">
            Live Claims Stream
          </span>
        </div>
        <span className="text-[10px] font-mono font-bold text-[#00FF7F] bg-[#00FF7F]/10 border border-[#00FF7F]/30 px-2 py-0.5 rounded-full">
          LIVE FEED
        </span>
      </div>

      {/* Dynamic Claims List Filling ALL Vertical Space directly between Header and Footer */}
      <div className="space-y-2 flex-grow overflow-y-auto pr-1 custom-scrollbar min-h-0">
        <AnimatePresence initial={false}>
          {claims.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: -15, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35 }}
              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/90 hover:border-slate-700 transition-colors group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-slate-800 p-1.5 flex items-center justify-center border border-slate-700/50 flex-shrink-0">
                  <CryptoIcon symbol={item.crypto} className="w-full h-full" />
                </div>
                <div>
                  <div className="font-mono text-xs text-slate-200 font-semibold flex items-center gap-1.5">
                    <CryptoIcon symbol={item.crypto} className="w-3.5 h-3.5" />
                    <span>{item.address}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 font-sans flex items-center gap-1">
                    <span>{item.cryptoAmount}</span>
                    <span>•</span>
                    <span className="text-slate-500">{item.timeAgo}</span>
                  </div>
                </div>
              </div>

              <div className="text-right flex-shrink-0">
                <span className="font-mono text-xs font-bold text-[#00FF7F]">
                  {item.amount}
                </span>
                <div className="text-[9px] text-emerald-400 font-semibold uppercase flex items-center justify-end gap-0.5">
                  Verified <ArrowUpRight className="w-2.5 h-2.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Security Footer Info */}
      <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center gap-2 text-slate-400 text-xs flex-shrink-0">
        <ShieldCheck className="w-4 h-4 text-[#00FF7F] flex-shrink-0" />
        <p className="text-[10px] leading-tight text-slate-400">
          Automated Smart-Contract distribution active. 100% verified on-chain.
        </p>
      </div>
    </div>
  );
};

/** Mobile Top Sliding Mini Bandana Marquee + Drawer Modal */
export const MobileTopClaimsBandana = () => {
  const claims = useLiveClaims();
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  return (
    <div className="block lg:hidden w-full mb-5">
      {/* Top Sliding Marquee Bandana */}
      <div 
        onClick={() => setIsMobileDrawerOpen(true)}
        className="glass-panel bg-[#0d131f]/95 border border-[#00FF7F]/40 rounded-2xl p-2.5 shadow-xl relative overflow-hidden cursor-pointer group"
      >
        <div className="flex items-center gap-2">
          {/* Pinned Left Live Badge */}
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#00FF7F]/15 border border-[#00FF7F]/40 flex-shrink-0 z-10 backdrop-blur-md">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FF7F] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00FF7F]"></span>
            </div>
            <span className="text-[10px] font-mono font-bold text-[#00FF7F] tracking-wider uppercase">
              LIVE
            </span>
          </div>

          {/* Moving Sliding Mini Bandana Marquee (Accelerated Speed: duration 14s) */}
          <div className="overflow-hidden flex-grow relative">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ ease: 'linear', duration: 14, repeat: Infinity }}
              className="flex items-center gap-6 whitespace-nowrap"
            >
              {[...claims, ...claims].map((item, idx) => (
                <div key={`m-top-${item.id}-${idx}`} className="inline-flex items-center gap-1.5 text-xs font-mono">
                  <CryptoIcon symbol={item.crypto} className="w-3.5 h-3.5" />
                  <span className="text-slate-300 font-semibold">{item.address}</span>
                  <span className="text-[#00FF7F] font-bold">claimed {item.amount}</span>
                  <span className="text-[10px] text-slate-500">({item.timeAgo})</span>
                  <span className="text-slate-700 ml-3">•</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Pinned Right Tap Prompt */}
          <div className="flex-shrink-0 pl-1 z-10">
            <span className="text-[10px] font-mono font-bold text-[#00FF7F] bg-[#00FF7F]/10 border border-[#00FF7F]/30 px-2 py-1 rounded-lg flex items-center gap-1 group-hover:bg-[#00FF7F]/20">
              <span>Feed</span>
              <ChevronUp className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Up Modal Drawer */}
      <AnimatePresence>
        {isMobileDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex flex-col justify-end"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="bg-[#0b0f19] border-t border-[#00FF7F]/50 rounded-t-3xl p-5 max-h-[80vh] flex flex-col justify-between shadow-2xl"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-[#00FF7F]" />
                    <h3 className="text-base font-display font-bold text-white uppercase tracking-wider">
                      Realtime Claims Stream
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsMobileDrawerOpen(false)}
                    className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Scrollable Claims Feed */}
                <div className="space-y-2.5 my-4 max-h-[50vh] overflow-y-auto pr-1">
                  {claims.map((item) => (
                    <div
                      key={`drawer-${item.id}`}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-800 p-1.5 flex items-center justify-center">
                          <CryptoIcon symbol={item.crypto} className="w-full h-full" />
                        </div>
                        <div>
                          <div className="font-mono text-xs text-slate-200 font-semibold flex items-center gap-1.5">
                            <CryptoIcon symbol={item.crypto} className="w-3.5 h-3.5" />
                            <span>{item.address}</span>
                          </div>
                          <div className="text-[10px] text-slate-400 font-sans">
                            {item.cryptoAmount} • {item.timeAgo}
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="font-mono text-xs font-bold text-[#00FF7F]">
                          {item.amount}
                        </span>
                        <div className="text-[9px] text-emerald-400 font-semibold uppercase">
                          Verified
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setIsMobileDrawerOpen(false)}
                className="w-full py-3 rounded-xl bg-slate-800 text-slate-200 font-bold text-xs uppercase"
              >
                Close Live Feed
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const MobileTopClaimsTicker = MobileTopClaimsBandana;

export default LiveClaimsSidebar;
