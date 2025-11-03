interface Proposal {
    id: number;
    proposer: string;
    target: string;
    callData: string;
    value: number;
    startTime: number;
    endTime: number;
    forVotes: number;
    againstVotes: number;
    executed: boolean;
    queueTimestamp: number;
    status: 'Active' | 'Succeeded' | 'Defeated' | 'Queued' | 'Expired' | 'Executed' | 'Failed';
    description: string;
}
interface DAOStats {
    treasuryBalance: number;
    totalProposals: number;
    activeProposals: number;
    totalMembers: number;
}
declare class DAOService {
    private governanceContractAddress;
    constructor(governanceContractAddress?: string);
    getTreasuryBalance(): Promise<number>;
    getRecentProposals(limit?: number): Promise<Proposal[]>;
    getDAOStats(): Promise<DAOStats>;
    createProposal(target: string, callData: string, value: number, description: string): Promise<void>;
    voteOnProposal(proposalId: number, support: boolean): Promise<void>;
    queueProposal(proposalId: number): Promise<void>;
}
export declare const daoService: DAOService;
export type { Proposal, DAOStats };
//# sourceMappingURL=daoService.d.ts.map