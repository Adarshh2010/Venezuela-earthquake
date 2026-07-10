import re

with open('components/donation-section.tsx', 'r') as f:
    content = f.read()

# 1. Change default method to 'manual'
content = content.replace(
    "const [method, setMethod] = useState<'wallet' | 'manual'>('wallet');",
    "const [method, setMethod] = useState<'manual' | 'wallet'>('manual');"
)

# 2. Re-order the toggle buttons
old_buttons = """                  <button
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
                  </button>"""
new_buttons = """                  <button
                    onClick={() => setMethod('manual')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                      method === 'manual' ? 'bg-white shadow text-black' : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    Manual Transfer
                  </button>
                  <button
                    onClick={() => setMethod('wallet')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                      method === 'wallet' ? 'bg-white shadow text-black' : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    Connect Wallet
                  </button>"""
content = content.replace(old_buttons, new_buttons)

# 3. Read wallet address from environment variables
old_wallet_address = """  const walletAddress =
    network === 'tron' ? WALLET_ADDRESSES.tron : WALLET_ADDRESSES.ethereum;"""
new_wallet_address = """  // Use environment variable if available, otherwise fallback to constants
  const envWallet = process.env.NEXT_PUBLIC_MAIN_WALLET_ADDRESS;
  const walletAddress = network === 'tron' 
    ? (envWallet || WALLET_ADDRESSES.tron) 
    : (envWallet || WALLET_ADDRESSES.ethereum);"""
content = content.replace(old_wallet_address, new_wallet_address)

with open('components/donation-section.tsx', 'w') as f:
    f.write(content)
