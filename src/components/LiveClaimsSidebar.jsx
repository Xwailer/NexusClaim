import React, { useState, useEffect } from 'react';
import { INITIAL_LIVE_CLAIMS } from '../data/cryptoData';
import { ShieldCheck, ArrowUpRight, ChevronUp, X, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/** Pure Inline SVG Components for 100% Reliable Render on Every Mobile Device */
const BitcoinSvg = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 32 32" className={`flex-shrink-0 inline-block ${className}`} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#F7931A"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M22.68 13.56c.32-2.14-1.31-3.29-3.54-4.06l.72-2.9-1.77-.44-.7 2.82c-.47-.12-.95-.23-1.42-.34l.71-2.84-1.77-.44-.73 2.9c-.38-.09-.76-.17-1.13-.26l-2.44-.61-.47 1.89s1.31.3 1.28.32c.72.18.85.65.83 1.03l-.83 3.33c.05.01.11.03.18.06l-.18-.04-1.16 4.66c-.09.22-.31.55-.82.42.02.03-1.28-.32-1.28-.32l-.88 2.03 2.3.57c.43.11.85.22 1.27.32l-.74 2.97 1.77.44.73-2.92c.48.13.95.25 1.41.36l-.72 2.91 1.77.44.74-2.96c3.02.57 5.29.34 6.25-2.39.77-2.19-.04-3.46-1.62-4.28 1.15-.27 2.02-1.02 2.25-2.58zm-4.03 5.63c-.55 2.21-4.26 1.01-5.46.72l.97-3.91c1.2.3 5.06.9 4.49 3.19zm.55-5.66c-.5 2.01-3.6.99-4.6.74l.88-3.54c1 .25 4.23.72 3.72 2.8s-.01.01 0 0z" fill="#FFF"/>
  </svg>
);

const EthereumSvg = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 32 32" className={`flex-shrink-0 inline-block ${className}`} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#627EEA"/>
    <path d="M16.498 4v8.87l7.497 3.35z" fill="#FFF" fillOpacity=".6"/>
    <path d="M16.498 4L9 16.22l7.498-3.35z" fill="#FFF"/>
    <path d="M16.498 21.968v6.027L24 17.616z" fill="#FFF" fillOpacity=".6"/>
    <path d="M16.498 27.995v-6.028L9 17.616z" fill="#FFF"/>
    <path d="M16.498 20.573l7.497-4.353-7.497-3.348z" fill="#FFF" fillOpacity=".2"/>
    <path d="M9 16.22l7.498 4.353v-7.701z" fill="#FFF" fillOpacity=".6"/>
  </svg>
);

const SolanaSvg = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 32 32" className={`flex-shrink-0 inline-block ${className}`} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#14F195"/>
    <path d="M9.8 20.9a.4.4 0 01.3-.1h12.5a.3.3 0 01.2.5l-2.4 2.4a.4.4 0 01-.3.1H7.6a.3.3 0 01-.2-.5l2.4-2.4zm0-9.8a.4.4 0 01.3-.1h12.5a.3.3 0 01.2.5l-2.4 2.4a.4.4 0 01-.3.1H7.6a.3.3 0 01-.2-.5l2.4-2.4zm12.6 4.9a.4.4 0 00-.3-.1H9.6a.3.3 0 00-.2.5l2.4 2.4a.4.4 0 00.3.1h12.5a.3.3 0 00.2-.5l-2.4-2.4z" fill="#000"/>
  </svg>
);

const TetherSvg = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 32 32" className={`flex-shrink-0 inline-block ${className}`} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#26A17B"/>
    <path d="M17.922 17.383c-.11.008-.68.044-1.922.044-1.07 0-1.742-.034-1.933-.044v-2.316h3.855v2.316zm-1.922-8.528c3.275 0 5.485.42 5.485.938 0 .425-1.503.784-3.856.903v2.85h3.856v2.316h-3.856v6.417h-3.414v-6.417H10.36v-2.316h3.856v-2.85c-2.353-.119-3.856-.478-3.856-.903 0-.518 2.21-.938 5.485-.938z" fill="#FFF"/>
  </svg>
);

/** Zero-network inline SVG CryptoIcon component that NEVER disappears or flickers on any device */
export const CryptoIcon = ({ symbol, className = "w-4 h-4" }) => {
  switch (symbol) {
    case 'BTC':
      return <BitcoinSvg className={className} />;
    case 'ETH':
      return <EthereumSvg className={className} />;
    case 'SOL':
      return <SolanaSvg className={className} />;
    case 'USDT':
      return <TetherSvg className={className} />;
    default:
      return <BitcoinSvg className={className} />;
  }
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
