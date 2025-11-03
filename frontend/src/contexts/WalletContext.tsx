import React, { createContext, useContext, useState } from 'react';

interface WalletContextType {
  connected: boolean;
  address: string | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

interface WalletProviderProps {
  children: React.ReactNode;
}

export const WalletProvider: React.FC<WalletProviderProps> = ({ children }) => {
  const [connected, setConnected] = useState<boolean>(false);
  const [address, setAddress] = useState<string | null>(null);

  const connectWallet = async () => {
    try {
      // In a real implementation, this would connect to Massa Station or another wallet
      // Simulate wallet connection
      setTimeout(() => {
        setConnected(true);
        setAddress('AU' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15));
      }, 500);
    } catch (error) {
      console.error('Error connecting wallet:', error);
    }
  };

  const disconnectWallet = () => {
    setConnected(false);
    setAddress(null);
  };

  React.useEffect(() => {
    // Any initialization logic can go here
  }, []);

  return (
    <WalletContext.Provider value={{ connected, address, connectWallet, disconnectWallet }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = (): WalletContextType => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};