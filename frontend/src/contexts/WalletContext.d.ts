import React from 'react';
interface WalletContextType {
    connected: boolean;
    address: string | null;
    connectWallet: () => Promise<void>;
    disconnectWallet: () => void;
}
interface WalletProviderProps {
    children: React.ReactNode;
}
export declare const WalletProvider: React.FC<WalletProviderProps>;
export declare const useWallet: () => WalletContextType;
export {};
//# sourceMappingURL=WalletContext.d.ts.map