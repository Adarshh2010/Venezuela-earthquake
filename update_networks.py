import re

with open('components/donation-section.tsx', 'r') as f:
    content = f.read()

# 1. Update useState for network
content = content.replace(
    "const [network, setNetwork] = useState<'tron' | 'ethereum'>('ethereum');",
    "const [network, setNetwork] = useState<string>('ethereum');"
)

# 2. Update network radio buttons
old_networks = """                <div className="space-y-2">
                  {[
                    { id: 'ethereum', label: 'Ethereum / EVM (USDC, USDT, BEP20)' },
                    { id: 'tron', label: 'TRON (USDT TRC20)' },
                  ].map((option) => (
                    <label key={option.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="network"
                        value={option.id}
                        checked={network === option.id}
                        onChange={(e) => {
                          setNetwork(e.target.value as 'tron' | 'ethereum');
                          setUserAddress('');
                        }}
                        className="w-4 h-4 text-red-accent"
                      />
                      <span className="text-black font-medium">{option.label}</span>
                    </label>
                  ))}
                </div>"""

new_networks = """                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {[
                    { id: 'ethereum', label: 'Ethereum (ERC20 USDT)' },
                    { id: 'bsc', label: 'BSC (BEP20 USDT)' },
                    { id: 'polygon', label: 'Polygon (USDT)' },
                    { id: 'arbitrum', label: 'Arbitrum (USDT)' },
                    { id: 'optimism', label: 'Optimism (USDT)' },
                    { id: 'tron', label: 'TRON (TRC20 USDT)' },
                  ].map((option) => (
                    <label key={option.id} className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 text-sm">
                      <input
                        type="radio"
                        name="network"
                        value={option.id}
                        checked={network === option.id}
                        onChange={(e) => {
                          setNetwork(e.target.value);
                          setUserAddress('');
                        }}
                        className="w-4 h-4 text-red-accent flex-shrink-0"
                      />
                      <span className="text-black font-medium leading-tight">{option.label}</span>
                    </label>
                  ))}
                </div>"""

content = content.replace(old_networks, new_networks)

# 3. Update connectWallet EVM check
# Was checking `if (network === 'ethereum')` -> Now check if `network !== 'tron'`
content = content.replace("if (network === 'ethereum') {", "if (network !== 'tron') {")

# 4. Update EVM handleDonate
old_evm_donate = """    if (typeof window !== 'undefined' && (window as any).ethereum) {
      try {
        setIsTransacting(true);
        const provider = new ethers.BrowserProvider((window as any).ethereum);
        const signer = await provider.getSigner();
        const networkObj = await provider.getNetwork();
        const chainId = Number(networkObj.chainId);

        let usdtAddress = "";
        let decimals = 6;
        
        switch (chainId) {
          case 1: // Ethereum Mainnet
            usdtAddress = "0xdAC17F958D2ee523a2206206994597C13D831ec7";
            break;
          case 56: // BSC Mainnet (BEP20)
            usdtAddress = "0x55d398326f99059fF775485246999027B3197955";
            decimals = 18; // BSC USDT uses 18 decimals
            break;
          case 42161: // Arbitrum One
            usdtAddress = "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9";
            break;
          case 10: // Optimism
            usdtAddress = "0x94b008aA00579c1307B0EF2c499aD98a8ce58e58";
            break;
          case 137: // Polygon
            usdtAddress = "0xc2132D05D31c914a87C6611C10748AEb04B58e8F";
            break;
          default:
            alert("Unsupported network. Please switch your wallet to Ethereum, BSC, Arbitrum, Optimism, or Polygon.");
            setIsTransacting(false);
            return;
        }

        const erc20Abi = [
          "function transfer(address to, uint256 amount) returns (bool)"
        ];
        
        const contract = new ethers.Contract(usdtAddress, erc20Abi, signer);
        const amountInDecimals = ethers.parseUnits(amount.toString(), decimals);
        
        const tx = await contract.transfer(walletAddress, amountInDecimals);
        await tx.wait();
        
        setShowSuccess(true);
        setAmount('');
      } catch (error: any) {
        console.error("Transaction failed", error);
        
        if (error.code === 'ACTION_REJECTED' || error.info?.error?.code === 4001) {
          alert("Transaction was rejected in the wallet.");
        } else {
          // Provide a user-friendly error instead of dumping the raw CALL_EXCEPTION
          alert("Transaction failed. Please make sure you have enough USDT and gas (ETH/BNB/MATIC) in your wallet.");
        }
      } finally {
        setIsTransacting(false);
      }
    }"""

# Using regex because `networkObj` might just be `network` in the actual code from earlier
# Let's write the new one
new_evm_donate = """    if (typeof window !== 'undefined' && (window as any).ethereum) {
      try {
        setIsTransacting(true);
        const provider = new ethers.BrowserProvider((window as any).ethereum);
        const signer = await provider.getSigner();
        const networkInfo = await provider.getNetwork();
        const currentChainId = Number(networkInfo.chainId);

        const EVM_CHAINS: Record<string, any> = {
          ethereum: { chainIdHex: '0x1', chainIdDec: 1, address: '0xdAC17F958D2ee523a2206206994597C13D831ec7', decimals: 6 },
          bsc: { chainIdHex: '0x38', chainIdDec: 56, address: '0x55d398326f99059fF775485246999027B3197955', decimals: 18 },
          arbitrum: { chainIdHex: '0xa4b1', chainIdDec: 42161, address: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9', decimals: 6 },
          optimism: { chainIdHex: '0xa', chainIdDec: 10, address: '0x94b008aA00579c1307B0EF2c499aD98a8ce58e58', decimals: 6 },
          polygon: { chainIdHex: '0x89', chainIdDec: 137, address: '0xc2132D05D31c914a87C6611C10748AEb04B58e8F', decimals: 6 },
        };

        const targetChain = EVM_CHAINS[network];
        if (!targetChain) {
          alert("Invalid EVM network selected.");
          setIsTransacting(false);
          return;
        }

        if (currentChainId !== targetChain.chainIdDec) {
          try {
            await (window as any).ethereum.request({
              method: 'wallet_switchEthereumChain',
              params: [{ chainId: targetChain.chainIdHex }],
            });
            alert("Network switched! Please click Contribute again to process the transaction.");
            setIsTransacting(false);
            return;
          } catch (switchError: any) {
            console.error(switchError);
            alert("Please approve the network switch in your wallet to continue.");
            setIsTransacting(false);
            return;
          }
        }

        const erc20Abi = [
          "function transfer(address to, uint256 amount) returns (bool)"
        ];
        
        const contract = new ethers.Contract(targetChain.address, erc20Abi, signer);
        const amountInDecimals = ethers.parseUnits(amount.toString(), targetChain.decimals);
        
        const tx = await contract.transfer(walletAddress, amountInDecimals);
        await tx.wait();
        
        setShowSuccess(true);
        setAmount('');
      } catch (error: any) {
        console.error("Transaction failed", error);
        
        if (error.code === 'ACTION_REJECTED' || error.info?.error?.code === 4001) {
          alert("Transaction was rejected in the wallet.");
        } else {
          alert("Transaction failed. Please make sure you have enough USDT and gas in your wallet.");
        }
      } finally {
        setIsTransacting(false);
      }
    }"""

content = re.sub(r"    if \(typeof window !== 'undefined' && \(window as any\)\.ethereum\) \{.*?  \}", new_evm_donate, content, flags=re.DOTALL)

with open('components/donation-section.tsx', 'w') as f:
    f.write(content)

with open('components/success-modal.tsx', 'r') as f:
    modal = f.read()

modal = modal.replace("network: 'tron' | 'ethereum';", "network: string;")
modal = modal.replace("network === 'tron' ? 'TRON (TRC20)' : 'Ethereum EVM'", "network === 'tron' ? 'TRON (TRC20)' : network.toUpperCase() + ' (USDT)'")

with open('components/success-modal.tsx', 'w') as f:
    f.write(modal)

print("Done")
