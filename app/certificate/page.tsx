'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

export default function CertificatePage() {
  const [certName, setCertName] = useState('');
  const [certEmail, setCertEmail] = useState('');
  const [certAmount, setCertAmount] = useState('');
  const [certBlockchain, setCertBlockchain] = useState('Ethereum');
  const [certTxHash, setCertTxHash] = useState('');
  const [certSubmitted, setCertSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: '93a51343-5fde-4390-8c58-412a89b40acb',
          subject: `New Certificate Request from ${certName}`,
          name: certName,
          email: certEmail,
          amount: `$${certAmount}`,
          blockchain: certBlockchain,
          txHash: certTxHash,
        })
      });
      
      if (response.ok) {
        setCertSubmitted(true);
        // Clear form fields
        setCertName('');
        setCertEmail('');
        setCertAmount('');
        setCertTxHash('');
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      alert("Error submitting request. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col relative overflow-hidden">
      {/* Decorative blurred background shapes */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-red-accent/10 rounded-full filter blur-[100px] z-0 pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full filter blur-[100px] z-0 pointer-events-none" />
      
      <div className="z-50 relative flex-shrink-0">
        <Navbar />
      </div>
      
      <div className="flex-grow flex items-center justify-center py-16 md:py-24 px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-3xl bg-white/80 backdrop-blur-xl border border-white/50 rounded-2xl p-8 md:p-14 shadow-2xl"
        >
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-5xl font-extrabold text-black mb-5 tracking-tight">Get Your Donation Certificate</h1>
            <p className="text-base md:text-lg text-gray-600 max-w-xl mx-auto leading-relaxed">
              Thank you for contributing to this disaster relief. Your generous donation helps many families get out of this trauma and rebuild their lives. Request a digital certificate of your impact below.
            </p>
          </div>

          {certSubmitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center p-10 bg-green-50/80 backdrop-blur-sm border-2 border-green-200 rounded-2xl shadow-inner"
            >
              <div className="text-green-500 flex justify-center mb-6">
                <div className="bg-green-100 p-5 rounded-full shadow-sm">
                  <Check size={56} strokeWidth={3} />
                </div>
              </div>
              <h2 className="font-bold text-green-800 text-3xl mb-4">Request Received!</h2>
              <p className="text-green-700 text-lg mb-8">We will email your official donation certificate to <span className="font-semibold">{certEmail}</span> shortly.</p>
              <button 
                onClick={() => setCertSubmitted(false)} 
                className="text-base text-green-700 hover:text-green-900 underline font-semibold transition-colors decoration-2 underline-offset-4"
              >
                Submit another request
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">Full Name</label>
                  <input required type="text" value={certName} onChange={e => setCertName(e.target.value)} className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-accent/50 focus:border-red-accent text-black bg-white shadow-sm transition-all placeholder:text-gray-400" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">Email Address</label>
                  <input required type="email" value={certEmail} onChange={e => setCertEmail(e.target.value)} className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-accent/50 focus:border-red-accent text-black bg-white shadow-sm transition-all placeholder:text-gray-400" placeholder="john@example.com" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">Amount Donated</label>
                  <div className="relative">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-lg">$</span>
                    <input required type="number" min="1" value={certAmount} onChange={e => setCertAmount(e.target.value)} className="w-full pl-10 pr-5 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-accent/50 focus:border-red-accent text-black bg-white shadow-sm transition-all placeholder:text-gray-400" placeholder="100" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">Blockchain Used</label>
                  <select value={certBlockchain} onChange={e => setCertBlockchain(e.target.value)} className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-accent/50 focus:border-red-accent text-black bg-white shadow-sm transition-all appearance-none cursor-pointer">
                    <option>Ethereum (ERC20)</option>
                    <option>BSC (BEP20)</option>
                    <option>Arbitrum</option>
                    <option>Optimism</option>
                    <option>TRON (TRC20)</option>
                    <option>Solana (SOL)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Transaction Hash</label>
                <input required type="text" value={certTxHash} onChange={e => setCertTxHash(e.target.value)} className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-accent/50 focus:border-red-accent text-black bg-white shadow-sm transition-all placeholder:text-gray-400" placeholder="0x... or hash" />
              </div>

              <div className="pt-6">
                <motion.button 
                  whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.99 }}
                  type="submit" 
                  disabled={isSubmitting}
                  className={`w-full py-4 font-bold text-lg rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 ${
                    isSubmitting 
                      ? 'bg-gray-400 text-gray-200 cursor-not-allowed' 
                      : 'bg-red-accent hover:bg-red-700 text-white hover:shadow-xl'
                  }`}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Request'}
                </motion.button>
              </div>
            </form>
          )}
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
