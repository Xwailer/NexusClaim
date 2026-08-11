export const CRYPTO_ASSETS = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    approxValue: '≈ 0.000466 BTC',
    usdValue: '$30.00',
    color: '#F7931A',
    bgGlow: 'rgba(247, 147, 26, 0.15)',
    logoUrl: 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/128/color/btc.png',
    networks: [
      { id: 'btc-mainnet', name: 'Bitcoin Network', tag: 'Native (Layer 1)', fee: '0.00 BTC' },
      { id: 'btc-lightning', name: 'Lightning Network', tag: 'Instant (Layer 2)', fee: '0.00 BTC' }
    ],
    placeholder: 'Enter your Bitcoin (bc1... or 1...) address',
    validationRegex: /^(1|3|bc1)[a-zA-HJ-NP-Z0-9]{25,62}$/
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    approxValue: '≈ 0.0112 ETH',
    usdValue: '$30.00',
    color: '#627EEA',
    bgGlow: 'rgba(98, 126, 234, 0.15)',
    logoUrl: 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/128/color/eth.png',
    networks: [
      { id: 'eth-erc20', name: 'Ethereum Mainnet (ERC-20)', tag: 'Recommended', fee: '0.00 ETH' },
      { id: 'eth-arbitrum', name: 'Arbitrum One', tag: 'Layer 2', fee: '0.00 ETH' },
      { id: 'eth-polygon', name: 'Polygon Network', tag: 'Low Gas', fee: '0.00 ETH' }
    ],
    placeholder: 'Enter your Ethereum (0x...) address',
    validationRegex: /^0x[a-fA-F0-9]{40}$/
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    approxValue: '≈ 0.182 SOL',
    usdValue: '$30.00',
    color: '#14F195',
    bgGlow: 'rgba(20, 241, 149, 0.15)',
    logoUrl: 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/128/color/sol.png',
    networks: [
      { id: 'sol-mainnet', name: 'Solana Mainnet (SPL)', tag: 'Ultra Fast', fee: '0.00 SOL' }
    ],
    placeholder: 'Enter your Solana (Base58) address',
    validationRegex: /^[1-9A-HJ-NP-Za-km-z]{32,44}$/
  },
  {
    id: 'tether',
    name: 'Tether',
    symbol: 'USDT',
    approxValue: '≈ 30.00 USDT',
    usdValue: '$30.00',
    color: '#26A17B',
    bgGlow: 'rgba(38, 161, 123, 0.15)',
    logoUrl: 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/128/color/usdt.png',
    networks: [
      { id: 'usdt-trc20', name: 'TRON (TRC-20)', tag: 'Most Popular', fee: '0.00 USDT' },
      { id: 'usdt-erc20', name: 'Ethereum (ERC-20)', tag: 'Standard', fee: '0.00 USDT' },
      { id: 'usdt-bep20', name: 'BNB Smart Chain (BEP-20)', tag: 'Fast', fee: '0.00 USDT' },
      { id: 'usdt-polygon', name: 'Polygon Network', tag: 'Fast & Low Fee', fee: '0.00 USDT' }
    ],
    placeholder: 'Enter your Tether (USDT) wallet address',
    validationRegex: /^[a-zA-Z0-9]{30,50}$/
  }
];

export const INITIAL_LIVE_CLAIMS = [
  { id: 1, crypto: 'BTC', amount: '+$30.00', cryptoAmount: '0.000466 BTC', address: 'bc1q5b...6o8p', txHash: '0x9a8f...3e21', timeAgo: '2s ago', color: '#F7931A' },
  { id: 2, crypto: 'USDT', amount: '+$30.00', cryptoAmount: '30.00 USDT', address: 'T9zXmP...9mLk', txHash: '0x1b4c...7f09', timeAgo: '6s ago', color: '#26A17B' },
  { id: 3, crypto: 'ETH', amount: '+$30.00', cryptoAmount: '0.0112 ETH', address: '0x71C...4f2B', txHash: '0x8d3e...1a4c', timeAgo: '11s ago', color: '#627EEA' },
  { id: 4, crypto: 'SOL', amount: '+$30.00', cryptoAmount: '0.182 SOL', address: '7XwK2...9mLp', txHash: '0x4f2a...90e3', timeAgo: '18s ago', color: '#14F195' },
  { id: 5, crypto: 'USDT', amount: '+$30.00', cryptoAmount: '30.00 USDT', address: '0x39F...91Cd', txHash: '0x6e1b...29df', timeAgo: '24s ago', color: '#26A17B' },
  { id: 6, crypto: 'BTC', amount: '+$30.00', cryptoAmount: '0.000466 BTC', address: '1A1zP...eXg7', txHash: '0x3c9f...81ab', timeAgo: '32s ago', color: '#F7931A' },
  { id: 7, crypto: 'ETH', amount: '+$30.00', cryptoAmount: '0.0112 ETH', address: '0x94A...31Be', txHash: '0x7b2c...44ef', timeAgo: '41s ago', color: '#627EEA' },
  { id: 8, crypto: 'SOL', amount: '+$30.00', cryptoAmount: '0.182 SOL', address: '8FpQ...1xR9', txHash: '0x2e8d...93cb', timeAgo: '50s ago', color: '#14F195' },
  { id: 9, crypto: 'USDT', amount: '+$30.00', cryptoAmount: '30.00 USDT', address: 'TR7NH...89Pk', txHash: '0x5a1e...67fd', timeAgo: '1m ago', color: '#26A17B' },
  { id: 10, crypto: 'BTC', amount: '+$30.00', cryptoAmount: '0.000466 BTC', address: 'bc1qp...89Lm', txHash: '0x9d4b...11ec', timeAgo: '1m ago', color: '#F7931A' },
  { id: 11, crypto: 'ETH', amount: '+$30.00', cryptoAmount: '0.0112 ETH', address: '0x4e2...89a1', txHash: '0x3a9b...77fe', timeAgo: '2m ago', color: '#627EEA' },
  { id: 12, crypto: 'SOL', amount: '+$30.00', cryptoAmount: '0.182 SOL', address: '9xK4...21pQ', txHash: '0x1c8d...44ba', timeAgo: '2m ago', color: '#14F195' },
  { id: 13, crypto: 'USDT', amount: '+$30.00', cryptoAmount: '30.00 USDT', address: '0x88A...99b2', txHash: '0x6b2e...11ef', timeAgo: '3m ago', color: '#26A17B' },
  { id: 14, crypto: 'BTC', amount: '+$30.00', cryptoAmount: '0.000466 BTC', address: 'bc1qm...44x9', txHash: '0x7c1d...33aa', timeAgo: '3m ago', color: '#F7931A' },
  { id: 15, crypto: 'ETH', amount: '+$30.00', cryptoAmount: '0.0112 ETH', address: '0x12F...55c8', txHash: '0x99e4...22dd', timeAgo: '4m ago', color: '#627EEA' },
  { id: 16, crypto: 'SOL', amount: '+$30.00', cryptoAmount: '0.182 SOL', address: '4XmK...88b2', txHash: '0x44c1...99ee', timeAgo: '4m ago', color: '#14F195' }
];
