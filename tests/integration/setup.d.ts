import { PrivateKey, SmartContract, Provider, PublicProvider } from '@massalabs/massa-web3';
export declare class TestEnvironment {
    private provider;
    private accounts;
    constructor();
    setup(): Promise<void>;
    getProvider(): PublicProvider | Provider;
    getAccounts(): PrivateKey[];
    getAccount(index: number): PrivateKey;
    deployContract(byteCode: Uint8Array, constructorArgs?: any[]): Promise<SmartContract>;
    cleanup(): Promise<void>;
}
export declare const testEnv: TestEnvironment;
//# sourceMappingURL=setup.d.ts.map