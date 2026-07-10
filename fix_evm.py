import re

with open('components/donation-section.tsx', 'r') as f:
    content = f.read()

old_evm_donate = """    if (typeof window !== 'undefined' && (window as any).ethereum) {
      try {
        setIsTransacting(true);
        const provider = new ethers.BrowserProvider((window as any).ethereum);
        const signer = await provider.getSigner();
        
        // Simulating sending native ETH. For EVM USDT, you'd use a contract instance.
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
    }"""

new_evm_donate = """    if (typeof window !== 'undefined' && (window as any).ethereum) {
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
    } else {
      alert("Please install MetaMask or another Web3 wallet.");
    }"""

content = content.replace(old_evm_donate, new_evm_donate)

with open('components/donation-section.tsx', 'w') as f:
    f.write(content)
print("EVM donation logic updated")
