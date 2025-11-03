import '@massalabs/massa-web3';

class WalletService {
  private provider: any = null;
  private address: string | null = null;

  async connect(): Promise<string> {
    try {
      // Attempt to connect to Massa Station wallet
      if (typeof window !== 'undefined' && (window as any).massa) {
        this.provider = (window as any).massa;
        const accounts = await this.provider.request({ method: 'wallet_requestAccounts' });
        
        if (accounts && accounts.length > 0) {
          this.address = accounts[0];
          return this.address!;
        } else {
          throw new Error('No accounts returned from wallet');
        }
      } else {
        throw new Error('Massa Station wallet not found. Please install Massa Station.');
      }
    } catch (error) {
      console.error('Error connecting to wallet:', error);
      if (error instanceof Error) {
        throw error;
      } else {
        throw new Error('Failed to connect to wallet');
      }
    }
  }

  async isConnected(): Promise<boolean> {
    try {
      if (this.provider && this.address) {
        // Check if the wallet is still connected and the account is still valid
        const accounts = await this.provider.request({ method: 'wallet_getAccounts' });
        return accounts && accounts.length > 0 && accounts.includes(this.address);
      }
      return false;
    } catch (error) {
      console.error('Error checking wallet connection:', error);
      return false;
    }
  }

  async getAddress(): Promise<string> {
    if (!this.address) {
      throw new Error('Wallet not connected');
    }
    return this.address;
  }

  async switchAccount(newAddress: string): Promise<string> {
    // In a real implementation, this would involve wallet-specific account switching
    // For now, we'll just validate the new address and update our internal state
    if (!newAddress || !newAddress.startsWith('AU')) {
      throw new Error('Invalid Massa address format');
    }
    
    this.address = newAddress;
    return this.address;
  }

  async disconnect(): Promise<void> {
    this.provider = null;
    this.address = null;
  }

  // Method to get provider if needed for direct interaction
  getProvider() {
    return this.provider;
  }
}

export const walletService = new WalletService();