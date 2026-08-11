import React, { useState, useEffect } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { SEOHead } from './components/SEOHead';
import { BackgroundParticles } from './components/BackgroundParticles';
import { Navbar } from './components/Navbar';
import { StepProgressBar } from './components/StepProgressBar';
import { Step1AssetSelection } from './components/Step1AssetSelection';
import { Step2NetworkSelection } from './components/Step2NetworkSelection';
import { Step3AddressInput } from './components/Step3AddressInput';
import { Step4MonetizationBarrier } from './components/Step4MonetizationBarrier';
import { LiveClaimsSidebar, MobileTopClaimsTicker } from './components/LiveClaimsSidebar';
import { ShieldCheck, Lock, Activity, Globe, HelpCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import { LegalModals } from './components/LegalModals';
import { verifyCompletionReturn } from './utils/security';

export function App() {
  // Funnel State Management
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedCrypto, setSelectedCrypto] = useState(null);
  const [selectedNetwork, setSelectedNetwork] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [autoCompleteOffers, setAutoCompleteOffers] = useState(false);
  const [activeModal, setActiveModal] = useState(null); // 'TERMS' | 'PRIVACY' | 'FAQ' | null

  // Detect completion return from Blogger monetization site with cryptographic verification
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('offer_completed') === 'true' || params.get('verified') === '1') {
      const isValidSecurityToken = verifyCompletionReturn(params);
      if (isValidSecurityToken) {
        setCurrentStep(4);
        setAutoCompleteOffers(true);
      } else {
        console.warn("Unauthorized bypass attempt detected! Invalid or missing security token.");
      }
      // Clean query string from URL bar so subsequent reloads don't re-trigger completion
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  // Handle crypto asset selection (Step 1)
  const handleSelectCrypto = (crypto) => {
    setSelectedCrypto(crypto);
    // Auto preset first available network if none selected yet
    if (crypto.networks && crypto.networks.length > 0) {
      setSelectedNetwork(crypto.networks[0].name);
    } else {
      setSelectedNetwork('');
    }
  };

  // Step transition helpers
  const goToNextStep = () => {
    if (currentStep < 4) setCurrentStep(prev => prev + 1);
  };

  const goToPrevStep = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1);
  };

  const resetFunnel = () => {
    setCurrentStep(1);
    setSelectedCrypto(null);
    setSelectedNetwork('');
    setWalletAddress('');
    setAutoCompleteOffers(false);
    window.history.replaceState({}, document.title, window.location.pathname);
  };

  return (
    <HelmetProvider>
      <div className="min-h-screen bg-[#0a0d14] text-slate-100 font-sans relative flex flex-col justify-between selection:bg-[#00FF7F]/30 selection:text-[#00FF7F]">
        
        {/* Dynamic SEO Meta Tag updates via react-helmet-async */}
        <SEOHead 
          currentStep={currentStep} 
          selectedCrypto={selectedCrypto} 
          selectedNetwork={selectedNetwork} 
        />

        {/* Dynamic 2026 Canvas Background Particles */}
        <BackgroundParticles />

        {/* Top Navbar */}
        <Navbar currentStep={currentStep} />

        {/* Main Funnel Body */}
        <main className="relative z-10 flex-grow max-w-[1400px] w-full mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-8">
          
          {/* Desktop Protocol Stats Ticker Banner (Hidden on small mobile viewports to keep $30 Claim Above-The-Fold) */}
          <div className="hidden sm:grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            <div className="glass-panel p-3 rounded-2xl border border-slate-800/80 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#00FF7F]/10 border border-[#00FF7F]/30 flex items-center justify-center text-[#00FF7F] font-bold text-xs">
                ⚡
              </div>
              <div>
                <div className="text-[10px] uppercase font-mono text-slate-400 font-semibold">Distro Protocol</div>
                <div className="text-xs font-bold text-white font-mono">v3.4 Instant Engine</div>
              </div>
            </div>

            <div className="glass-panel p-3 rounded-2xl border border-slate-800/80 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-xs">
                💎
              </div>
              <div>
                <div className="text-[10px] uppercase font-mono text-slate-400 font-semibold">Total Paid Out</div>
                <div className="text-xs font-bold text-[#00FF7F] font-mono">$1,842,950 USDT</div>
              </div>
            </div>

            <div className="glass-panel p-3 rounded-2xl border border-slate-800/80 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold text-xs">
                ⚡
              </div>
              <div>
                <div className="text-[10px] uppercase font-mono text-slate-400 font-semibold">Avg Speed</div>
                <div className="text-xs font-bold text-cyan-400 font-mono">0.4s / Transaction</div>
              </div>
            </div>

            <div className="glass-panel p-3 rounded-2xl border border-slate-800/80 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold text-xs">
                🔒
              </div>
              <div>
                <div className="text-[10px] uppercase font-mono text-slate-400 font-semibold">Security Guard</div>
                <div className="text-xs font-bold text-amber-400 font-mono">256-Bit SHA Active</div>
              </div>
            </div>
          </div>

          {/* Compact 1-Line Mobile Micro Bar */}
          <div className="flex sm:hidden items-center justify-between px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800/90 text-[11px] font-mono mb-3">
            <span className="flex items-center gap-1">💎 <strong className="text-[#00FF7F]">$1.84M Paid</strong></span>
            <span className="flex items-center gap-1 text-slate-400">⚡ <strong className="text-cyan-400">0.4s Speed</strong></span>
            <span className="flex items-center gap-1 text-amber-400 font-semibold">🔒 SHA-256</span>
          </div>

          {/* MOBILE ONLY: Top Sliding Mini Bandana Marquee */}
          <MobileTopClaimsTicker />

          {/* Top Step Progress Bar */}
          <StepProgressBar currentStep={currentStep} setStep={setCurrentStep} />

          {/* Core Content Layout: Main Form Area + Live Claims Sidebar */}
          <div className="flex flex-col lg:flex-row gap-6 items-stretch justify-center">
            
            {/* Main Step Card Container */}
            <div className="w-full lg:flex-1 glass-panel rounded-3xl p-6 sm:p-10 border border-slate-800/90 shadow-2xl relative overflow-hidden min-h-[560px] flex flex-col justify-between">
              
              {/* Corner ambient glow effect */}
              <div className="absolute -top-24 -left-24 w-60 h-60 bg-[#00FF7F]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 w-full">
                <AnimatePresence mode="wait">
                  {currentStep === 1 && (
                    <Step1AssetSelection
                      key="step1"
                      selectedCrypto={selectedCrypto}
                      onSelectCrypto={handleSelectCrypto}
                      onNextStep={goToNextStep}
                    />
                  )}

                  {currentStep === 2 && (
                    <Step2NetworkSelection
                      key="step2"
                      selectedCrypto={selectedCrypto}
                      selectedNetwork={selectedNetwork}
                      onSelectNetwork={setSelectedNetwork}
                      onNextStep={goToNextStep}
                      onPrevStep={goToPrevStep}
                    />
                  )}

                  {currentStep === 3 && (
                    <Step3AddressInput
                      key="step3"
                      selectedCrypto={selectedCrypto}
                      selectedNetwork={selectedNetwork}
                      walletAddress={walletAddress}
                      onUpdateAddress={setWalletAddress}
                      onNextStep={goToNextStep}
                      onPrevStep={goToPrevStep}
                    />
                  )}

                  {currentStep === 4 && (
                    <Step4MonetizationBarrier
                      key="step4"
                      selectedCrypto={selectedCrypto}
                      selectedNetwork={selectedNetwork}
                      walletAddress={walletAddress}
                      autoCompleteOffers={autoCompleteOffers}
                      onResetFunnel={resetFunnel}
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom Security Footer badge inside card */}
              <div className="relative z-10 mt-8 pt-4 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>256-bit SSL Encrypted</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-[#00FF7F]" />
                  <span>On-Chain Faucet Node Active</span>
                </div>
              </div>
            </div>

            {/* Right Live Recent Claims Sidebar */}
            <LiveClaimsSidebar />

          </div>
        </main>

        {/* Modern Footer */}
        <footer className="relative z-10 border-t border-slate-900 bg-[#07090f]/90 py-8 px-4 sm:px-6 lg:px-8 mt-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-xs font-sans">
            
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#00FF7F]" />
              <span className="font-mono text-slate-400">© 2026 Cryptoclaim Protocol. All rights reserved.</span>
            </div>

            <div className="flex items-center gap-6 text-slate-400 font-medium">
              <button onClick={() => setActiveModal('TERMS')} className="hover:text-[#00FF7F] transition-colors cursor-pointer">Terms of Service</button>
              <button onClick={() => setActiveModal('PRIVACY')} className="hover:text-[#00FF7F] transition-colors cursor-pointer">Privacy Policy</button>
              <button onClick={() => setActiveModal('FAQ')} className="hover:text-[#00FF7F] transition-colors flex items-center gap-1 cursor-pointer">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>FAQ &amp; Support</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00FF7F] animate-pulse" />
              <span className="font-mono text-[11px]">System Status: Operational</span>
            </div>
          </div>
        </footer>

        {/* Legal & Support Modals */}
        <LegalModals activeModal={activeModal} onCloseModal={() => setActiveModal(null)} />

      </div>
    </HelmetProvider>
  );
}

export default App;
