import React, { useState } from 'react';
import { X, ShieldCheck, FileText, HelpCircle, Lock, Sparkles, CheckCircle2, Search, ChevronDown, ChevronUp, Mail, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const LegalModals = ({ activeModal, onCloseModal }) => {
  const [faqSearch, setFaqSearch] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  if (!activeModal) return null;

  const faqs = [
    {
      q: 'How does the $30 Free Cryptoclaim work?',
      a: 'Cryptoclaim operates an automated smart-contract distribution protocol funded by verified Web3 sponsor networks. Users can claim up to $30 worth of Bitcoin, Ethereum, Solana, or Tether every 5 hours after completing 5 quick sponsor ad verification pages.'
    },
    {
      q: 'Why is 5-step ad verification required?',
      a: 'Ad verification ensures zero transaction fees for end-users. Web3 sponsors subsidize network gas fees in exchange for user traffic verification, maintaining a 100% free payout engine.'
    },
    {
      q: 'Which crypto wallets are supported?',
      a: 'Any non-custodial or exchange wallet supporting standard Bitcoin (Legacy/SegWit), Ethereum (ERC-20), Solana (SPL), or TRON/Binance Smart Chain (TRC-20/BEP-20) addresses is supported.'
    },
    {
      q: 'When will my $30 payout arrive?',
      a: 'Once all 5 verification steps are validated, payouts are automatically broadcast to the blockchain within 0.4 seconds. On-chain confirmation times depend on network congestion (typically 1–5 minutes).'
    },
    {
      q: 'Can I claim multiple times a day?',
      a: 'Yes! Payout eligibility resets every 5 hours per unique IP and wallet address. Anti-Sybil algorithms prevent automated bot claims to protect pool reserves.'
    }
  ];

  const filteredFaqs = faqs.filter(f => f.q.toLowerCase().includes(faqSearch.toLowerCase()) || f.a.toLowerCase().includes(faqSearch.toLowerCase()));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md">
        
        {/* Backdrop click close */}
        <div className="absolute inset-0" onClick={onCloseModal} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 w-full max-w-3xl bg-[#0d121d] border-2 border-[#00FF7F]/40 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        >
          {/* Modal Header */}
          <div className="p-4 sm:p-6 border-b border-slate-800 bg-[#090d15] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#00FF7F]/10 border border-[#00FF7F]/30 flex items-center justify-center text-[#00FF7F]">
                {activeModal === 'TERMS' && <FileText className="w-5 h-5" />}
                {activeModal === 'PRIVACY' && <Lock className="w-5 h-5" />}
                {activeModal === 'FAQ' && <HelpCircle className="w-5 h-5" />}
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-display font-extrabold text-white uppercase tracking-wider">
                  {activeModal === 'TERMS' && 'Terms of Service Protocol'}
                  {activeModal === 'PRIVACY' && 'Privacy Policy & Zero-Log Standard'}
                  {activeModal === 'FAQ' && 'FAQ & Community Support'}
                </h3>
                <p className="text-xs text-slate-400 font-sans">
                  Cryptoclaim Protocol • v3.4 Verified Standard
                </p>
              </div>
            </div>

            <button
              onClick={onCloseModal}
              className="p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content Body */}
          <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed custom-scrollbar flex-grow">
            
            {/* TERMS OF SERVICE MODAL */}
            {activeModal === 'TERMS' && (
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-[#00FF7F]/10 border border-[#00FF7F]/30 text-xs flex items-center gap-2.5 text-[#00FF7F]">
                  <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                  <span>By interacting with Cryptoclaim, you agree to these automated protocol terms.</span>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-bold text-white uppercase text-sm">1. Faucet Payout Cycle Eligibility</h4>
                  <p>Users may claim up to $30.00 equivalent in supported cryptocurrency (BTC, ETH, SOL, USDT) once per 5-hour cycle. Eligibility resets automatically upon cycle countdown completion.</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-bold text-white uppercase text-sm">2. Sponsor Ad Verification Requirement</h4>
                  <p>To subsidize network gas fees, users must complete 5 sponsor ad verification steps, spending a minimum of 30 seconds per article step and 15 seconds on the final sponsor advertisement.</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-bold text-white uppercase text-sm">3. Anti-Sybil &amp; Anti-Bot Protection</h4>
                  <p>Automated script submission, VPN proxy spoofing, or multi-wallet bot farms are strictly prohibited. SHA-256 cryptographic signatures validate every request prior to transaction broadcast.</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-bold text-white uppercase text-sm">4. Non-Custodial Distribution</h4>
                  <p>Cryptoclaim is a non-custodial zero-fee distribution engine. Users retain full responsibility for providing correct receiving wallet addresses.</p>
                </div>
              </div>
            )}

            {/* PRIVACY POLICY MODAL */}
            {activeModal === 'PRIVACY' && (
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs flex items-center gap-2.5 text-emerald-400">
                  <Lock className="w-5 h-5 flex-shrink-0" />
                  <span>Strict Zero-Log Policy: We do not collect or store personal identity data (KYC Free).</span>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-bold text-white uppercase text-sm">1. Information Collection</h4>
                  <p>Cryptoclaim operates strictly without user registration, email requirements, or KYC verification. Only transient cryptographic session tokens (`sid` and `sig`) are processed to prevent duplicate claim abuse.</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-bold text-white uppercase text-sm">2. On-Chain Transparency</h4>
                  <p>Wallet addresses submitted during claim initiation are broadcast to public blockchain networks (Bitcoin, Ethereum, Solana, TRON) for transfer execution. All transactions are permanently readable on public block explorers.</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-bold text-white uppercase text-sm">3. Third-Party Web3 Sponsors</h4>
                  <p>Verification steps redirect users to verified sponsor articles. Sponsor ad networks may process standard non-identifying browser telemetry (user-agent, country code) to prevent fraud.</p>
                </div>
              </div>
            )}

            {/* FAQ & SUPPORT MODAL */}
            {activeModal === 'FAQ' && (
              <div className="space-y-5">
                
                {/* Search Bar */}
                <div className="relative">
                  <input
                    type="text"
                    value={faqSearch}
                    onChange={(e) => setFaqSearch(e.target.value)}
                    placeholder="Search FAQ questions..."
                    className="w-full py-3 px-4 pl-10 bg-slate-900 border border-slate-800 rounded-xl text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-[#00FF7F]"
                  />
                  <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>

                {/* Accordion FAQ Items */}
                <div className="space-y-2.5">
                  {filteredFaqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div 
                        key={idx}
                        className="rounded-xl bg-slate-900/90 border border-slate-800 overflow-hidden"
                      >
                        <button
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="w-full p-3.5 text-left font-display font-bold text-white text-xs sm:text-sm flex items-center justify-between gap-3 hover:text-[#00FF7F] transition-colors cursor-pointer"
                        >
                          <span>{faq.q}</span>
                          {isOpen ? <ChevronUp className="w-4 h-4 text-[#00FF7F]" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                        </button>
                        {isOpen && (
                          <div className="p-3.5 pt-0 text-slate-300 text-xs border-t border-slate-800/60 bg-slate-950/40">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Support Contact Box */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-[#101826] border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#00FF7F]/10 border border-[#00FF7F]/30 flex items-center justify-center text-[#00FF7F]">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-white text-xs">Need Direct Support?</div>
                      <div className="text-[11px] text-slate-400">Our automated Web3 support desk is active 24/7.</div>
                    </div>
                  </div>
                  <a
                    href="mailto:support@cryptoclaim.io"
                    className="py-2 px-4 rounded-xl bg-[#00FF7F] text-slate-950 font-bold text-xs uppercase tracking-wider hover:bg-emerald-400 transition-colors flex items-center gap-1.5 flex-shrink-0"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Contact Support</span>
                  </a>
                </div>

              </div>
            )}

          </div>

          {/* Modal Footer */}
          <div className="p-4 border-t border-slate-800 bg-[#090d15] flex justify-end">
            <button
              onClick={onCloseModal}
              className="py-2.5 px-6 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default LegalModals;
