import React from 'react';
import { Helmet } from 'react-helmet-async';

const STEP_SEO_DATA = {
  1: {
    title: 'Claim $30 Free Crypto - Step 1: Select Cryptocurrency | Cryptoclaim Protocol',
    description: 'Claim $30 worth of Bitcoin, Ethereum, Solana or USDT every 5 hours. Select your crypto asset to begin your instant payout on Cryptoclaim.'
  },
  2: {
    title: 'Select Transfer Network - Step 2 | Cryptoclaim Protocol',
    description: 'Select your preferred blockchain network (BTC, Lightning, ERC-20, TRC-20, SPL) for instant low-fee claim processing on Cryptoclaim.'
  },
  3: {
    title: 'Enter Receiving Wallet Address - Step 3 | Cryptoclaim Payout',
    description: 'Provide your receiving cryptocurrency wallet address to prepare instant automatic transfer of your $30 reward on Cryptoclaim.'
  },
  4: {
    title: 'Final Verification Required - Step 4 | Cryptoclaim Reward Portal',
    description: 'Complete quick human verification offers to release and confirm your $30 cryptocurrency transfer directly to your wallet.'
  }
};

export const SEOHead = ({ currentStep, selectedCrypto, selectedNetwork }) => {
  const baseData = STEP_SEO_DATA[currentStep] || STEP_SEO_DATA[1];
  
  let dynamicTitle = baseData.title;
  let dynamicDescription = baseData.description;

  if (selectedCrypto && currentStep > 1) {
    dynamicTitle = `${selectedCrypto.name} ($30 FREE) - Step ${currentStep}: ${currentStep === 2 ? 'Select Network' : currentStep === 3 ? 'Wallet Address' : 'Verification'}`;
    dynamicDescription = `Claiming $30 worth of ${selectedCrypto.name} (${selectedCrypto.symbol}) via ${selectedNetwork || 'selected network'}. Fast payout portal.`;
  }

  return (
    <Helmet>
      <title>{dynamicTitle}</title>
      <meta name="description" content={dynamicDescription} />
      <meta property="og:title" content={dynamicTitle} />
      <meta property="og:description" content={dynamicDescription} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={dynamicTitle} />
      <meta name="twitter:description" content={dynamicDescription} />
    </Helmet>
  );
};

export default SEOHead;
