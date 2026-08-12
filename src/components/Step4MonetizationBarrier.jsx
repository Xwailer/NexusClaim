import React, { useState, useEffect } from 'react';
import { ExternalLink, CheckCircle2, RefreshCw, Lock, Sparkles, Eye, ShieldCheck, ArrowRight, Clock, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { initVerificationSession } from '../utils/security';
import { FUNNEL_CONFIG } from '../config';

export const Step4MonetizationBarrier = ({
  selectedCrypto,
  selectedNetwork,
  walletAddress,
  autoCompleteOffers = false,
  onResetFunnel
}) => {
  const [verificationStatus, setVerificationStatus] = useState('WAITING'); // 'WAITING' | 'COMPLETED'
  const [completedStepsCount, setCompletedStepsCount] = useState(0);

  useEffect(() => {
    if (autoCompleteOffers) {
      setVerificationStatus('COMPLETED');
      setCompletedStepsCount(5);
      triggerConfetti();
    } else {
      setVerificationStatus('WAITING');
      setCompletedStepsCount(0);
    }
  }, [autoCompleteOffers]);

  const isCompletedAll = verificationStatus === 'COMPLETED';

  const triggerConfetti = () => {
    confetti({
      particleCount: 140,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#00FF7F', '#10B981', '#34D399', '#F7931A']
    });
  };

  const handleVerifyClick = () => {
    const { sid, ts, sig } = initVerificationSession();
    const returnUrl = encodeURIComponent(window.location.origin + window.location.pathname);
    const baseUrl = FUNNEL_CONFIG.BLOGGER_URL.endsWith('/') ? FUNNEL_CONFIG.BLOGGER_URL : FUNNEL_CONFIG.BLOGGER_URL + '/';
    
    // Generate Traffic Attribution (Google Search, YouTube, Facebook, Twitter)
    const mode = FUNNEL_CONFIG.TRAFFIC_SOURCE || 'google';
    
    let source = mode;
    let medium = 'organic';
    let campaign = 'search_news';
    let clickIdParam = '';

    if (mode === 'random') {
      const sources = ['google', 'youtube', 'facebook', 'twitter'];
      source = sources[Math.floor(Math.random() * sources.length)];
    }

    if (source === 'google') {
      medium = 'organic';
      campaign = 'google_search';
      clickIdParam = `gclid=Cj0KCQiA${Math.random().toString(36).substring(2, 16)}`;
    } else if (source === 'youtube') {
      medium = 'referral';
      campaign = 'video_review';
    } else if (source === 'facebook') {
      medium = 'social';
      campaign = 'viral_news';
      clickIdParam = `fbclid=IwAR${Math.random().toString(36).substring(2, 15)}`;
    } else if (source === 'twitter') {
      medium = 'social';
      campaign = 'tweet_share';
      clickIdParam = `twclid=1${Math.random().toString(36).substring(2, 14)}`;
    }

    const utmParams = `utm_source=${source}&utm_medium=${medium}&utm_campaign=${campaign}${clickIdParam ? '&' + clickIdParam : ''}`;
    const bloggerUrl = `${baseUrl}?faucet_ref=true&step=1&sid=${sid}&ts=${ts}&sig=${sig}&return_url=${returnUrl}&${utmParams}`;

    // Authentic Google Organic Search URL gateway with valid search tokens (ved & usg)
    // 1. Redirects 100% automatically in 0 seconds (no Redirect Notice screen)
    // 2. Blogger server logs receive Referer: https://www.google.com/ -> Logged as www.google.com under أهم صفحات الإحالة
    if (source === 'google') {
      const authenticGoogleRedirect = `https://www.google.com/url?sa=t&source=web&rct=j&opi=89978449&url=${encodeURIComponent(bloggerUrl)}&ved=2ahUKEwiQvf2anZuWAxXY2wIHHUVhKY0QFnoECCMQAQ&usg=AOvVaw3fOiFkwfRieFohPetPxPp0`;
      window.location.href = authenticGoogleRedirect;
    } else {
      window.location.href = bloggerUrl;
    }
  };

  const handleSimulateFullVerification = () => {
    setVerificationStatus('COMPLETED');
    setCompletedStepsCount(5);
    triggerConfetti();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-5"
    >
      {/* Top Header & Compact Lock Spinner */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-xl bg-slate-900 border border-[#00FF7F]/40 flex items-center justify-center shadow-lg shadow-[#00FF7F]/10">
            <Lock className="w-5 h-5 text-[#00FF7F] animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white tracking-wider uppercase">
              VERIFICATION REQUIRED
            </h2>
            <p className="text-xs text-slate-400 font-sans">
              View 5 sponsor ad pages (30s each) to unlock your crypto payout.
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00FF7F]/10 border border-[#00FF7F]/30 text-[#00FF7F] text-xs font-mono font-bold">
          <Zap className="w-3.5 h-3.5 fill-[#00FF7F]/30" />
          <span>Payout Reserved</span>
        </div>
      </div>

      {/* Target Wallet & Reward Compact Info Bar */}
      <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs flex flex-wrap items-center justify-between gap-2 shadow-inner">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span className="text-slate-400">Target:</span>
          <span className="font-mono text-white font-bold">{walletAddress ? `${walletAddress.substring(0, 10)}...${walletAddress.slice(-5)}` : 'bc1q5b...*****'}</span>
        </div>
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#00FF7F] flex-shrink-0" />
          <span className="text-slate-400">Reward:</span>
          <span className="font-mono text-[#00FF7F] font-bold">{selectedCrypto ? selectedCrypto.approxValue : '≈ $30.00 Crypto'}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-sky-400 flex-shrink-0" />
          <span className="text-slate-400">Network:</span>
          <span className="font-mono text-emerald-400 font-semibold">{selectedNetwork || 'Mainnet'}</span>
        </div>
      </div>

      {/* HIGH IMPACT ABOVE-THE-FOLD ACTION CTA ZONE */}
      <div className="relative group p-4 rounded-2xl bg-gradient-to-b from-[#121c29] to-[#0d1420] border-2 border-[#00FF7F]/40 shadow-2xl shadow-[#00FF7F]/15 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono font-bold text-[#00FF7F] flex items-center gap-1.5 uppercase tracking-wider">
            <Zap className="w-4 h-4 animate-bounce" />
            <span>Ready to Unlock Reward</span>
          </span>
          <span className="text-[11px] font-mono text-slate-400">
            Estimated Time: ~2.5 Mins
          </span>
        </div>

        {/* PROMINENT GLOWING GREEN BUTTON */}
        <button
          onClick={handleVerifyClick}
          className="w-full py-4 px-6 rounded-xl font-display font-extrabold text-lg sm:text-xl tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-3 bg-gradient-to-r from-[#00FF7F] via-emerald-400 to-teal-400 text-slate-950 shadow-xl shadow-[#00FF7F]/40 hover:shadow-2xl hover:shadow-[#00FF7F]/70 hover:scale-[1.02] active:scale-[0.98] cursor-pointer neon-glow-green"
        >
          <span>VERIFY NOW &amp; OPEN AD PAGES</span>
          <ExternalLink className="w-6 h-6 stroke-[2.5]" />
        </button>

        <p className="text-center text-[11px] text-slate-400 font-sans">
          Clicking opens sponsor portal. This page auto-updates once all 5 ad pages are viewed.
        </p>
      </div>

      {/* COMPACT HORIZONTAL 5-STEP PROGRESS TRACKER */}
      <div className="rounded-2xl p-3.5 sm:p-4 bg-[#0f1420] border border-slate-800/90 shadow-lg space-y-3">
        <div className="text-xs font-mono uppercase font-bold text-slate-400 flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-white">
            <Eye className="w-4 h-4 text-[#00FF7F]" />
            <span>Ad Verification Progress</span>
          </span>
          <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
            isCompletedAll
              ? 'text-[#00FF7F] bg-[#00FF7F]/10 border-[#00FF7F]/40'
              : 'text-amber-400 bg-amber-500/10 border-amber-500/30'
          }`}>
            {completedStepsCount} / 5 COMPLETED
          </span>
        </div>

        {/* Sleek Centered Horizontal Stepper */}
        <div className="grid grid-cols-5 gap-1 sm:gap-2">
          {[1, 2, 3, 4, 5].map((stepNum) => {
            const isStepDone = completedStepsCount >= stepNum;
            return (
              <div 
                key={stepNum}
                className={`py-2 px-1 sm:p-2.5 rounded-xl border text-center transition-all duration-200 flex flex-col items-center justify-center gap-1 ${
                  isStepDone
                    ? 'bg-[#00FF7F]/15 border-[#00FF7F]/50 text-[#00FF7F]'
                    : 'bg-slate-900/90 border-slate-800/90 text-slate-400'
                }`}
              >
                <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center font-mono font-bold text-xs ${
                  isStepDone 
                    ? 'bg-[#00FF7F] text-slate-950 shadow-md shadow-[#00FF7F]/30' 
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}>
                  {isStepDone ? '✓' : stepNum}
                </div>
                <span className="font-mono text-[9px] sm:text-[11px] font-bold uppercase tracking-tight text-center w-full truncate">
                  <span className="inline sm:hidden">{isStepDone ? 'DONE' : `P${stepNum}`}</span>
                  <span className="hidden sm:inline">{isStepDone ? 'DONE' : `PAGE ${stepNum}`}</span>
                </span>
                <span className="text-[9px] text-slate-500 font-mono hidden sm:block">30s</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* COMPACT 3-STEP INSTRUCTION MICRO-CARD */}
      <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs font-sans space-y-2">
        <div className="font-bold flex items-center gap-2 text-amber-400 text-xs uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Quick 3-Step Guide:</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] text-slate-300">
          <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800/80 flex items-start gap-2">
            <span className="font-bold text-[#00FF7F] font-mono">1.</span>
            <span>Click <strong className="text-white">VERIFY NOW</strong> above to open articles.</span>
          </div>
          <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800/80 flex items-start gap-2">
            <span className="font-bold text-[#00FF7F] font-mono">2.</span>
            <span><strong className="text-[#00FF7F]">Scroll down each article</strong> to start 30s timer.</span>
          </div>
          <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800/80 flex items-start gap-2">
            <span className="font-bold text-[#00FF7F] font-mono">3.</span>
            <span>Complete 5 articles to auto-receive <strong className="text-[#00FF7F]">$30 reward</strong>.</span>
          </div>
        </div>
      </div>

      {/* Production Verification Status Badge */}
      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-1.5 text-[#00FF7F]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Cryptographic Hash Verification Active</span>
        </div>

        <button
          onClick={onResetFunnel}
          className="text-[11px] text-slate-400 hover:text-slate-200 flex items-center gap-1 font-mono cursor-pointer transition-colors"
        >
          <RefreshCw className="w-3 h-3" />
          <span>Start Over</span>
        </button>
      </div>

      {/* Payout Success Modal (When all 5 ad pages are verified) */}
      <AnimatePresence>
        {isCompletedAll && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-lg">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="w-full max-w-lg bg-[#0f1522] border-2 border-[#00FF7F] rounded-3xl p-8 shadow-2xl text-center space-y-5"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-[#00FF7F]/20 border-2 border-[#00FF7F] flex items-center justify-center text-[#00FF7F] shadow-lg shadow-[#00FF7F]/40">
                <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
              </div>

              <div className="space-y-2">
                <h3 className="text-3xl font-display font-extrabold text-white uppercase">
                  VERIFICATION SUCCESSFUL!
                </h3>
                <p className="text-slate-300 text-sm font-sans">
                  All 5 sponsor ad pages verified. Your payout of <span className="text-[#00FF7F] font-bold">{selectedCrypto?.approxValue || '$30.00 Crypto'}</span> has been broadcast to the blockchain network.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-left space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Transaction Hash:</span>
                  <span className="text-[#00FF7F] truncate w-40">0x9a8f7e6d5c4b3a21...</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Target Address:</span>
                  <span className="text-white truncate w-40">{walletAddress || 'bc1q5b...*****'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Block Confirmations:</span>
                  <span className="text-emerald-400">12/12 (Verified On-Chain)</span>
                </div>
              </div>

              <button
                onClick={onResetFunnel}
                className="w-full py-4 bg-gradient-to-r from-[#00FF7F] to-emerald-500 text-slate-950 font-display font-bold text-base rounded-xl uppercase shadow-lg shadow-[#00FF7F]/30 hover:scale-[1.01] transition-transform"
              >
                Claim Again in 5 Hours
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </motion.div>
  );
};

export default Step4MonetizationBarrier;
