import re

with open('components/donation-section.tsx', 'r') as f:
    content = f.read()

# Fix the label
content = content.replace(
    "{ id: 'ethereum', label: 'Ethereum / EVM (USDC, USDT)' }",
    "{ id: 'ethereum', label: 'Ethereum / EVM (USDC, USDT, BEP20)' }"
)

# Fix the EVM donate logic
old_evm = """    if (typeof window !== 'undefined' && (window as any).ethereum) {
      try {
        setIsTransacting(true);
        const provider = new ethers.BrowserProvider((window as any).ethereum);
        const signer = await provider.getSigner();
        
        // ERC20 Transfer for USDT/USDC (Defaulting to Ethereum Mainnet USDT address for production)
        // Note: For multi-chain, you'd dynamically set this address based on the connected network chainId
        const usdtAddress = "0xdAC17F958D2ee523a2206206994597C13D831ec7"; 
        const erc20Abi = [
          "function transfer(address to, uint256 amount) returns (bool)"
        ];
        
        const contract = new ethers.Contract(usdtAddress, erc20Abi, signer);
        
        // USDT/USDC typically use 6 decimals
        const amountInDecimals = ethers.parseUnits(amount.toString(), 6);
        
        const tx = await contract.transfer(walletAddress, amountInDecimals);
        await tx.wait();
        
        setShowSuccess(true);
        setAmount('');
      } catch (error: any) {
        console.error("Transaction failed", error);
        
        // Handle common user rejection or insufficient funds gracefully
        if (error.code === 'ACTION_REJECTED' || error.info?.error?.code === 4001) {
          alert("Transaction was rejected in the wallet.");
        } else if (error.info?.error?.message?.includes('insufficient funds') || error.message?.includes('insufficient funds')) {
          alert("Insufficient funds for gas or token transfer.");
        } else {
          alert("Transaction failed: " + (error.reason || error.message || "Unknown error"));
        }
      } finally {
        setIsTransacting(false);
      }
    }"""

new_evm = """    if (typeof window !== 'undefined' && (window as any).ethereum) {
      try {
        setIsTransacting(true);
        const provider = new ethers.BrowserProvider((window as any).ethereum);
        const signer = await provider.getSigner();
        const network = await provider.getNetwork();
        const chainId = Number(network.chainId);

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

content = content.replace(old_evm, new_evm)

with open('components/donation-section.tsx', 'w') as f:
    f.write(content)
print("Updated multi-chain EVM logic")
