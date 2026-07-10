import re

with open('components/donation-section.tsx', 'r') as f:
    content = f.read()

# Replace connectWallet
old_connect = """  const connectWallet = async () => {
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
  };"""

new_connect = """  const connectWallet = async () => {
    if (network === 'ethereum') {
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
        alert("Please install MetaMask or another EVM Web3 wallet.");
      }
    } else if (network === 'tron') {
      if (typeof window !== 'undefined' && (window as any).tronLink) {
        try {
          setIsConnecting(true);
          const res = await (window as any).tronLink.request({ method: 'tron_requestAccounts' });
          if (res.code === 200 || res.code === 201) {
            setUserAddress((window as any).tronWeb.defaultAddress.base58);
          } else {
            alert("TronLink connection rejected.");
          }
        } catch (error) {
          console.error("TronLink connection failed", error);
        } finally {
          setIsConnecting(false);
        }
      } else if (typeof window !== 'undefined' && (window as any).tronWeb && (window as any).tronWeb.ready) {
        setUserAddress((window as any).tronWeb.defaultAddress.base58);
      } else {
        alert("Please install TronLink to connect your wallet.");
      }
    }
  };"""

content = content.replace(old_connect, new_connect)

# Replace handleDonate
old_donate = """  const handleDonate = async () => {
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
  };"""

new_donate = """  const handleDonate = async () => {
    if (!amount) return;
    
    if (method === 'manual') {
      setShowSuccess(true);
      setAmount('');
      return;
    }

    if (network === 'tron') {
      if (typeof window !== 'undefined' && (window as any).tronWeb && (window as any).tronWeb.ready) {
        try {
          setIsTransacting(true);
          // USDT TRC20 Contract Address on TRON Mainnet
          const contractAddress = "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t";
          const contract = await (window as any).tronWeb.contract().at(contractAddress);
          
          // TRC20 USDT has 6 decimals
          const amountInDecimals = parseInt(amount) * 1_000_000;
          
          const tx = await contract.transfer(walletAddress, amountInDecimals).send();
          
          if (tx) {
            setShowSuccess(true);
            setAmount('');
          }
        } catch (error) {
          console.error("Tron transaction failed", error);
          alert("Transaction failed or was rejected.");
        } finally {
          setIsTransacting(false);
        }
      } else {
        alert("Please install TronLink or unlock your wallet.");
      }
      return;
    }

    if (typeof window !== 'undefined' && (window as any).ethereum) {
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
    }
  };"""

content = content.replace(old_donate, new_donate)

# Update network switch onChange to clear address
old_onchange = "onChange={(e) => setNetwork(e.target.value as 'tron' | 'ethereum')}"
new_onchange = """onChange={(e) => {
                          setNetwork(e.target.value as 'tron' | 'ethereum');
                          setUserAddress('');
                        }}"""
content = content.replace(old_onchange, new_onchange)

with open('components/donation-section.tsx', 'w') as f:
    f.write(content)
print("Updated successfully")
