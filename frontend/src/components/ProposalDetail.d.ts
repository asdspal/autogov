import React from 'react';
import { Proposal } from '../services/daoService';
interface ProposalDetailProps {
    proposal: Proposal;
    onVote: (proposalId: number, support: boolean) => void;
    onQueue: (proposalId: number) => void;
}
declare const ProposalDetail: React.FC<ProposalDetailProps>;
export default ProposalDetail;
//# sourceMappingURL=ProposalDetail.d.ts.map