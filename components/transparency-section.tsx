'use client';

import { motion } from 'framer-motion';
import { WALLET_ADDRESSES } from '@/lib/constants';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function TransparencySection() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const wallets = [
    {
      name: 'TRON (TRC20)',
      address: WALLET_ADDRESSES.tron,
      network: 'TRON Network',
      type: 'tron',
    },
    {
      name: 'Ethereum & EVM',
      address: WALLET_ADDRESSES.ethereum,
      network: 'Ethereum, Optimism, Arbitrum',
      type: 'ethereum',
    },
    {
      name: 'Solana (SOL)',
      address: WALLET_ADDRESSES.solana,
      network: 'Solana Network',
      type: 'solana',
    },
  ];

  return (
    <section id="transparency" className="py-20 md:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-black mb-4">
            Full Transparency & Accountability
          </h2>
          <p className="text-lg text-gray-600">
            Public donation addresses. All transactions can be verified on the blockchain.
          </p>
        </motion.div>

        {/* Wallet Addresses */}
        <div className="grid gap-8 mb-12">
          {wallets.map((wallet, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 border-2 border-gray-200 rounded-lg hover:border-red-accent/30 transition-colors"
            >
              <div className="flex flex-col gap-4">
                <div>
                  <h3 className="text-xl font-bold text-black mb-1">{wallet.name}</h3>
                  <p className="text-sm text-gray-500">{wallet.network}</p>
                </div>

                {/* Address with copy button */}
                <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-lg group">
                  <code className="font-mono text-sm text-gray-700 break-all flex-1">
                    {wallet.address}
                  </code>
                  <button
                    onClick={() => copyToClipboard(wallet.address, wallet.type)}
                    className="flex-shrink-0 p-2 hover:bg-gray-200 rounded-lg transition-colors"
                    aria-label="Copy address"
                  >
                    {copied === wallet.type ? (
                      <Check size={20} className="text-green-600" />
                    ) : (
                      <Copy size={20} className="text-gray-600 group-hover:text-black" />
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-blue-50 border border-blue-200 rounded-lg p-8"
        >
          <h3 className="font-bold text-black mb-3">How Blockchain Tracking Works</h3>
          <ul className="space-y-2 text-gray-700">
            <li>
              ✓ Each donation creates a transparent blockchain transaction record
            </li>
            <li>
              ✓ Use any blockchain explorer to verify donations in real-time
            </li>
            <li>
              ✓ Outgoing transfers to relief operations are also publicly recorded
            </li>
            <li>
              ✓ No intermediaries, direct fund flow to verified relief accounts
            </li>
          </ul>
        </motion.div>

        {/* Trust statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 leading-relaxed">
            Our commitment is to complete transparency. Every donation, every transaction, and
            every allocation of funds is publicly verifiable. This is not just about trust—it&apos;s about
            accountability to the people we serve and the donors who make it possible.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
