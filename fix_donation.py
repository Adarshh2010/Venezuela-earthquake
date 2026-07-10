import re

with open('components/donation-section.tsx', 'r') as f:
    content = f.read()

# 1. Imports
imports_str = "import { useState } from 'react';\nimport { Copy, Check, Wallet } from 'lucide-react';\nimport { ethers } from 'ethers';"
content = re.sub(r"import { useState } from 'react';\nimport { Copy, Check } from 'lucide-react';", imports_str, content)

# 2. State variables
state_vars = """
  const [amount, setAmount] = useState<string>('');
  const [network, setNetwork] = useState<'tron' | 'ethereum'>('ethereum');
  const [showSuccess, setShowSuccess] = useState(false);
  const [copiedWallet, setCopiedWallet] = useState(false);
  
  const [method, setMethod] = useState<'wallet' | 'manual'>('wallet');
  const [userAddress, setUserAddress] = useState<string>('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [isTransacting, setIsTransacting] = useState(false);
"""
content = re.sub(r"  const \[amount, setAmount\] = useState<string>\(''\);\n  const \[network, setNetwork\] = useState<'tron' \| 'ethereum'>\('ethereum'\);\n  const \[showSuccess, setShowSuccess\] = useState\(false\);\n  const \[copiedWallet, setCopiedWallet\] = useState\(false\);", state_vars, content)

# 3. Connection and handleDonate logic
functions = """
  const walletAddress =
    network === 'tron' ? WALLET_ADDRESSES.tron : WALLET_ADDRESSES.ethereum;

  const copyWallet = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopiedWallet(true);
    setTimeout(() => setCopiedWallet(false), 2000);
  };

  const connectWallet = async () => {
    if (typeof window !== 'undefined' && (window as any).ethereum) {
      try {
        setIsConnecting(true);
        const provider = new ethers.BrowserProvider((window as any).ethereum);
        const accounts = await provider.send("eth_requestAccounts", []);
        if (accounts.length > 0) {
          setUserAddress(accounts[0]);
        }
      } catch (error) {
        console.error("Wallet connection failed", error);
      } finally {
        setIsConnecting(false);
      }
    } else {
      alert("Please install MetaMask or another Web3 wallet.");
    }
  };

  const handleDonate = async () => {
    if (!amount) return;
    
    if (method === 'manual') {
      setShowSuccess(true);
      setAmount('');
      return;
    }

    if (network === 'tron') {
      alert("Web3 connection for TRON is not currently supported in this demo. Please use Manual Transfer.");
      return;
    }

    if (typeof window !== 'undefined' && (window as any).ethereum) {
      try {
        setIsTransacting(true);
        const provider = new ethers.BrowserProvider((window as any).ethereum);
        const signer = await provider.getSigner();
        
        // Simulating sending ETH (or native token). For ERC20, you would need a contract instance.
        const tx = await signer.sendTransaction({
          to: walletAddress,
          value: ethers.parseEther("0.0001") // Mock small amount for demo
        });
        
        await tx.wait();
        setShowSuccess(true);
        setAmount('');
      } catch (error) {
        console.error("Transaction failed", error);
        alert("Transaction failed or was rejected.");
      } finally {
        setIsTransacting(false);
      }
    } else {
      alert("Please install MetaMask or another Web3 wallet.");
    }
  };
"""

content = re.sub(
    r"  const walletAddress =.*?(?=  return \()", 
    functions, 
    content, 
    flags=re.DOTALL
)

# 4. Form structure - add Method selector right above Network selection
method_selector = """
              {/* Donation Method */}
              <div>
                <label className="block text-sm font-semibold text-black mb-3">
                  Donation Method
                </label>
                <div className="flex bg-gray-100 p-1 rounded-lg">
                  <button
                    onClick={() => setMethod('wallet')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                      method === 'wallet' ? 'bg-white shadow text-black' : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    Connect Wallet
                  </button>
                  <button
                    onClick={() => setMethod('manual')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                      method === 'manual' ? 'bg-white shadow text-black' : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    Manual Transfer
                  </button>
                </div>
              </div>

              {/* Network Selection */}
"""
content = re.sub(r"              \{\/\* Network Selection \*\/\}", method_selector, content)


# 5. Conditional rendering for Wallet Display vs Connect Wallet
display_section = """
              {/* Conditional Display based on Method */}
              {method === 'manual' ? (
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-600 mb-3">Send {network === 'tron' ? 'USDT (TRC20)' : 'USDC or USDT'} to:</p>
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
              ) : (
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 flex flex-col items-center justify-center">
                  {!userAddress ? (
                    <>
                      <p className="text-sm text-gray-600 mb-4 text-center">Connect your Web3 wallet to donate directly.</p>
                      <button
                        onClick={connectWallet}
                        disabled={isConnecting}
                        className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
                      >
                        <Wallet size={18} />
                        {isConnecting ? 'Connecting...' : 'Connect Wallet'}
                      </button>
                    </>
                  ) : (
                    <div className="w-full text-center">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                        <span className="text-sm font-semibold text-gray-800">Wallet Connected</span>
                      </div>
                      <p className="font-mono text-xs text-gray-500 bg-white p-2 rounded border border-gray-200 inline-block">
                        {userAddress.substring(0, 6)}...{userAddress.substring(userAddress.length - 4)}
                      </p>
                    </div>
                  )}
                </div>
              )}
"""

# Replace the original wallet display section
content = re.sub(
    r"              \{\/\* Wallet Display \*\/.*?<\/div>\n              <\/div>",
    display_section,
    content,
    flags=re.DOTALL
)

# 6. Update CTA button text based on method and state
cta_btn = """
              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: (amount && (method === 'manual' || userAddress)) ? 1.02 : 1 }}
                whileTap={{ scale: (amount && (method === 'manual' || userAddress)) ? 0.98 : 1 }}
                onClick={handleDonate}
                disabled={!amount || (method === 'wallet' && !userAddress) || isTransacting}
                className={`w-full py-4 font-bold text-lg rounded-lg transition-all ${
                  (amount && (method === 'manual' || userAddress))
                    ? 'bg-red-accent text-white hover:bg-red-600 cursor-pointer shadow-lg'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {!amount 
                  ? 'Select an amount above' 
                  : (method === 'wallet' && !userAddress)
                    ? 'Connect wallet to continue'
                    : isTransacting
                      ? 'Confirming Transaction...'
                      : `Contribute $${amount} Now`}
              </motion.button>
"""
content = re.sub(
    r"              \{\/\* CTA Button \*\/.*?<\/motion\.button>",
    cta_btn,
    content,
    flags=re.DOTALL
)

with open('components/donation-section.tsx', 'w') as f:
    f.write(content)

