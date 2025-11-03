export declare const useWallet: () => {
    connected: boolean;
    address: string | null;
    error: string | null;
    connecting: boolean;
    connectWallet: () => Promise<void>;
    disconnectWallet: () => void;
    switchAccount: (newAddress: string) => Promise<void>;
};
//# sourceMappingURL=useWallet.d.ts.map