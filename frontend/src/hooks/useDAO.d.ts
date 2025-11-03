import { type Proposal, type DAOStats } from '../services/daoService';
declare const useDAO: () => {
    treasuryBalance: number | null;
    recentProposals: Proposal[];
    daoStats: DAOStats | null;
    loading: boolean;
    error: string | null;
    refreshData: () => Promise<void>;
    createProposal: (target: string, callData: string, value: number, description: string) => Promise<void>;
    voteOnProposal: (proposalId: number, support: boolean) => Promise<void>;
    queueProposal: (proposalId: number) => Promise<void>;
};
export default useDAO;
//# sourceMappingURL=useDAO.d.ts.map