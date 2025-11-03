import React from 'react';
interface MassaWeb3ContextType {
    client: any | null;
    provider: any | null;
    account: any | null;
    connect: () => Promise<void>;
    isConnected: boolean;
    disconnect: () => void;
}
interface MassaWeb3ProviderProps {
    children: React.ReactNode;
}
export declare const MassaWeb3Provider: React.FC<MassaWeb3ProviderProps>;
export declare const useMassaWeb3: () => MassaWeb3ContextType;
export {};
//# sourceMappingURL=MassaWeb3Context.d.ts.map