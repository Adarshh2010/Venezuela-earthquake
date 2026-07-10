'use client';

import { motion } from 'framer-motion';
import { CheckCircle, X, Download } from 'lucide-react';
import { useEffect } from 'react';
import Link from 'next/link';

interface SuccessModalProps {
  amount: string;
  network: string;
  onClose: () => void;
}

export default function SuccessModal({ amount, network, onClose }: SuccessModalProps) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const numericAmount = parseFloat(amount) || 0;
  // Calculate impact: roughly 1 person helped per $20
  const impactPeople = Math.max(1, Math.floor(numericAmount / 20));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-lg p-8 max-w-md w-full relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Close"
        >
          <X size={20} className="text-gray-600" />
        </button>

        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.1 }}
          className="flex justify-center mb-6"
        >
          <CheckCircle size={64} className="text-green-600" />
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-bold text-black text-center mb-2"
        >
          Thank You for Your Donation
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-gray-600 text-center mb-8"
        >
          Your generosity will directly help save lives and rebuild communities.
        </motion.p>

        {/* Donation Details */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gray-50 rounded-lg p-6 space-y-4 mb-8"
        >
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Amount</span>
            <span className="font-bold text-black">${amount}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Network</span>
            <span className="font-bold text-black">
              {network === 'tron' ? 'TRON (TRC20)' : network === 'solana' ? 'Solana (SOL)' : network.toUpperCase() + ' (USDT)'}
            </span>
          </div>
        </motion.div>

        {/* Impact Statement */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-red-light border border-red-accent/20 rounded-lg p-4 mb-8"
        >
          <p className="text-sm text-gray-700">
            <strong>Your impact:</strong> This donation will provide emergency aid to {impactPeople}+ {impactPeople === 1 ? 'person' : 'people'} in need.
          </p>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-3"
        >
          <Link
            href="/certificate"
            className="w-full px-6 py-3 bg-red-accent text-white font-bold rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
          >
            <Download size={20} />
            Download Certificate
          </Link>
          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-gray-100 text-black font-bold rounded-lg hover:bg-gray-200 transition-colors"
          >
            Return Home
          </button>
        </motion.div>

      </motion.div>
    </motion.div>
  );
}
