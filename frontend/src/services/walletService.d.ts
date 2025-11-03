import '@massalabs/massa-web3';
declare class WalletService {
    private provider;
    private address;
    connect(): Promise<string>;
    isConnected(): Promise<boolean>;
    getAddress(): Promise<string>;
    switchAccount(newAddress: string): Promise<string>;
    disconnect(): Promise<void>;
    getProvider(): any;
}
export declare const walletService: WalletService;
export {};
//# sourceMappingURL=walletService.d.ts.map