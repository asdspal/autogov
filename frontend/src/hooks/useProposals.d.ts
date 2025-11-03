import { Proposal } from '../services/daoService';
export declare const useProposals: () => {
    proposals: Proposal[];
    loading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
    voteOnProposal: (proposalId: number, support: boolean) => Promise<{
        success: boolean;
        error?: never;
    } | {
        success: boolean;
        error: string;
    }>;
    queueProposal: (proposalId: number) => Promise<{
        success: boolean;
        error?: never;
    } | {
        success: boolean;
        error: string;
    }>;
};
export type { Proposal };
//# sourceMappingURL=useProposals.d.ts.map