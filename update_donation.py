with open('components/donation-section.tsx', 'r') as f:
    content = f.read()

old_code = """  // Use environment variable if available, otherwise fallback to constants
  const envWallet = process.env.NEXT_PUBLIC_MAIN_WALLET_ADDRESS;
  const walletAddress = network === 'tron' 
    ? (envWallet || WALLET_ADDRESSES.tron) 
    : (envWallet || WALLET_ADDRESSES.ethereum);"""

new_code = """  // Use environment variable if available, otherwise fallback to constants
  const envWalletEVM = process.env.NEXT_PUBLIC_MAIN_WALLET_ADDRESS_EVM;
  const envWalletTRON = process.env.NEXT_PUBLIC_MAIN_WALLET_ADDRESS_TRON;
  
  const walletAddress = network === 'tron' 
    ? (envWalletTRON || WALLET_ADDRESSES.tron) 
    : (envWalletEVM || WALLET_ADDRESSES.ethereum);"""

if old_code in content:
    content = content.replace(old_code, new_code)
    with open('components/donation-section.tsx', 'w') as f:
        f.write(content)
    print("Updated donation-section.tsx successfully")
else:
    print("Could not find old_code in donation-section.tsx")
