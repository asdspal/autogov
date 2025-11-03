import { useState, useEffect, useCallback } from 'react';
import { walletService } from '../services/walletService';

interface WalletState {
  connected: boolean;
  address: string | null;
  error: string | null;
  connecting: boolean;
}

export const useWallet = () => {
  const [state, setState] = useState<WalletState>({
    connected: false,
    address: null,
    error: null,
    connecting: false,
  });

  const connectWallet = useCallback(async () => {
    setState(prev => ({ ...prev, connecting: true, error: null }));
    
    try {
      const address = await walletService.connect();
      setState({
        connected: true,
        address,
        error: null,
        connecting: false,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      setState(prev => ({
        ...prev,
        connected: false,
        address: null,
        error: errorMessage,
        connecting: false,
      }));
      throw error;
    }
  }, []);

  const disconnectWallet = useCallback(() => {
    walletService.disconnect();
    setState({
      connected: false,
      address: null,
      error: null,
      connecting: false,
    });
  }, []);

  const switchAccount = useCallback(async (newAddress: string) => {
    try {
      const address = await walletService.switchAccount(newAddress);
      setState(prev => ({
        ...prev,
        address,
        error: null,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      setState(prev => ({
        ...prev,
        error: errorMessage,
      }));
      throw error;
    }
  }, []);

 // Check if wallet is already connected on mount
  useEffect(() => {
    const checkConnection = async () => {
      try {
        const isConnected = await walletService.isConnected();
        if (isConnected) {
          const address = await walletService.getAddress();
          setState({
            connected: true,
            address,
            error: null,
            connecting: false,
          });
        }
      } catch (error) {
        console.error('Error checking wallet connection:', error);
      }
    };

    checkConnection();
  }, []);

  return {
    connected: state.connected,
    address: state.address,
    error: state.error,
    connecting: state.connecting,
    connectWallet,
    disconnectWallet,
    switchAccount,
  };
};