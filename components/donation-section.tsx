'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { WALLET_ADDRESSES } from '@/lib/constants';
import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import SuccessModal from './success-modal';

export default function DonationSection() {

  const [amount, setAmount] = useState<string>('');
  const [network, setNetwork] = useState<string>('ethereum');
  const [showSuccess, setShowSuccess] = useState(false);
  const [copiedWallet, setCopiedWallet] = useState(false);
  const [submittedAmount, setSubmittedAmount] = useState('');


  // Use environment variable if available, otherwise fallback to constants
  const envWalletEVM = process.env.NEXT_PUBLIC_MAIN_WALLET_ADDRESS_EVM;
  const envWalletTRON = process.env.NEXT_PUBLIC_MAIN_WALLET_ADDRESS_TRON;
  
  const walletAddress = network === 'tron' 
    ? (envWalletTRON || WALLET_ADDRESSES.tron) 
    : network === 'solana'
    ? WALLET_ADDRESSES.solana
    : (envWalletEVM || WALLET_ADDRESSES.ethereum);

  const copyWallet = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopiedWallet(true);
    setTimeout(() => setCopiedWallet(false), 2000);
  };

  const handleDonate = () => {
    if (!amount) return;
    setSubmittedAmount(amount);
    setShowSuccess(true);
    setAmount('');
  };
  return (
    <>
      <section id="donate" className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-black mb-6">Your Donation Saves Lives</h2>
            <div className="space-y-4 text-gray-700 max-w-3xl mx-auto">
              <p className="text-lg leading-relaxed">
                Right now, a team of rescue workers are pulling survivors from rubble. A doctor is treating a child with a fractured arm in a tent. A mother is searching the aid lists for her missing son. <span className="font-semibold">Your donation fuels every single one of these moments.</span>
              </p>
              <p className="text-base">
                We chose cryptocurrency specifically because it bypasses bureaucracy. Within minutes, your donation reaches the field teams, not an office desk. No intermediaries. No delays. Just direct help to those who need it most.
              </p>
            </div>
          </motion.div>

          {/* Donation Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-white border border-gray-200 rounded-lg p-8 shadow-lg"
          >
            <div className="space-y-6">
              {/* Amount Input */}
              <div>
                <label className="block text-sm font-semibold text-black mb-3">
                  How much can you give today?
                </label>
                <p className="text-xs text-gray-600 mb-3">Even $25 provides emergency medical supplies for 5 people</p>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">
                    $
                  </span>
                  <input
                    type="number"
                    placeholder="100"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-accent focus:border-transparent text-black placeholder-gray-400"
                  />
                </div>
              </div>

              {/* Impact Buttons - Quick Amounts with Impact */}
              <div>
                <label className="block text-sm font-semibold text-black mb-3">Choose your impact:</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    { value: '25', impact: 'Medical supplies for 5 people' },
                    { value: '50', impact: 'One day of water for a family' },
                    { value: '100', impact: 'Emergency meal for 20 people' },
                    { value: '500', impact: 'Complete shelter for one family' },
                  ].map(({ value, impact }) => (
                    <button
                      key={value}
                      onClick={() => setAmount(value)}
                      className={`py-3 px-4 rounded-lg transition-all text-left ${
                        amount === value
                          ? 'bg-red-accent text-white shadow-lg scale-105'
                          : 'bg-gray-100 text-black hover:bg-gray-200'
                      }`}
                    >
                      <div className="font-semibold">${value}</div>
                      <div className={`text-xs ${amount === value ? 'text-red-100' : 'text-gray-600'}`}>
                        {impact}
                      </div>
                    </button>
                  ))}
                </div>
              </div>


              {/* Network Selection */}

              <div>
                <label className="block text-sm font-semibold text-black mb-3">
                  Select Network
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {[
                    { id: 'ethereum', label: 'Ethereum (ERC20 USDT)' },
                    { id: 'bsc', label: 'BSC (BEP20 USDT)' },
                    { id: 'arbitrum', label: 'Arbitrum (USDT)' },
                    { id: 'optimism', label: 'Optimism (USDT)' },
                    { id: 'tron', label: 'TRON (TRC20 USDT)' },
                    { id: 'solana', label: 'Solana (SOL)' },
                  ].map((option) => (
                    <label key={option.id} className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 text-sm">
                      <input
                        type="radio"
                        name="network"
                        value={option.id}
                        checked={network === option.id}
                        onChange={(e) => setNetwork(e.target.value)}
                        className="w-4 h-4 text-red-accent flex-shrink-0"
                      />
                      <span className="text-black font-medium leading-tight">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>


              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <p className="text-sm text-gray-600 mb-3">Send {network === 'tron' ? 'USDT (TRC20)' : network === 'solana' ? 'SOL or USDC' : 'USDC or USDT'} to:</p>
                <div className="flex items-center gap-2 bg-white p-4 rounded-lg border border-gray-200 break-all">
                  <code className="font-mono text-xs md:text-sm text-gray-700 flex-1">
                    {walletAddress}
                  </code>
                  <button
                    onClick={copyWallet}
                    className="flex-shrink-0 p-2 hover:bg-gray-100 rounded transition-colors"
                    aria-label="Copy wallet"
                  >
                    {copiedWallet ? (
                      <Check size={18} className="text-green-600" />
                    ) : (
                      <Copy size={18} className="text-gray-600" />
                    )}
                  </button>
                </div>
              </div>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: amount ? 1.02 : 1 }}
                whileTap={{ scale: amount ? 0.98 : 1 }}
                onClick={handleDonate}
                disabled={!amount}
                className={`w-full py-4 font-bold text-lg rounded-lg transition-all ${
                  amount
                    ? 'bg-red-accent text-white hover:bg-red-600 cursor-pointer shadow-lg'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {!amount ? 'Select an amount above' : `I have sent $${amount}`}
              </motion.button>


            </div>
          </motion.div>

          {/* Certificate Link Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-6 text-center"
          >
            <p className="text-sm text-gray-600">
              Want a donation certificate?{' '}
              <Link href="/certificate" className="text-red-accent font-semibold hover:underline">
                Click here
              </Link>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Success Modal */}
      {showSuccess && (
        <SuccessModal
          amount={submittedAmount}
          onClose={() => setShowSuccess(false)}
          network={network}
        />
      )}
    </>
  );
}
