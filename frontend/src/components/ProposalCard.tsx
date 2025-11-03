import React from 'react';
import { Proposal } from '../services/daoService';

interface ProposalCardProps {
  proposal: Proposal;
  onClick: () => void;
}

const ProposalCard: React.FC<ProposalCardProps> = ({ proposal, onClick }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-[color:var(--accent-primary)/0.1] text-[var(--accent-primary)]';
      case 'Succeeded':
        return 'bg-[color:var(--accent-success)/0.1] text-[var(--accent-success)]';
      case 'Defeated':
        return 'bg-[color:var(--accent-danger)/0.1] text-[var(--accent-danger)]';
      case 'Queued':
        return 'bg-[color:var(--accent-warning)/0.1] text-[var(--accent-warning)]';
      case 'Executed':
        return 'bg-[color:var(--accent-success)/0.1] text-[var(--accent-success)]';
      case 'Expired':
        return 'bg-[color:var(--text-secondary)/0.1] text-[var(--text-secondary)]';
      case 'Failed':
        return 'bg-[color:var(--accent-danger)/0.1] text-[var(--accent-danger)]';
      default:
        return 'bg-[color:var(--text-secondary)/0.1] text-[var(--text-secondary)]';
    }
  };

  const timeRemaining = proposal.endTime - Date.now();
  const daysRemaining = Math.max(0, Math.floor(timeRemaining / (1000 * 60 * 60 * 24)));
  const hoursRemaining = Math.max(0, Math.floor((timeRemaining % (100 * 60 * 24)) / (1000 * 60 * 60)));

  return (
    <div
      className="card p-6 cursor-pointer bg-[var(--bg-secondary)] border border-gray-700 rounded-lg"
      onClick={onClick}
    >
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">#{proposal.id}: {proposal.description}</h3>
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(proposal.status)}`}>
          {proposal.status}
        </span>
      </div>
      
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-[var(--text-secondary)]">Proposed by</p>
          <p className="text-sm font-medium text-[var(--text-primary)] truncate" title={proposal.proposer}>
            {proposal.proposer.substring(0, 6)}...{proposal.proposer.substring(proposal.proposer.length - 4)}
          </p>
        </div>
        <div>
          <p className="text-sm text-[var(--text-secondary)]">Ends in</p>
          {proposal.status === 'Active' ? (
            <p className="text-sm font-medium text-[var(--text-primary)]">
              {daysRemaining}d {hoursRemaining}h
            </p>
          ) : (
            <p className="text-sm font-medium text-[var(--text-primary)]">
              {new Date(proposal.endTime).toLocaleDateString()}
            </p>
          )}
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-700">
        <div className="flex justify-between text-sm">
          <div>
            <p className="text-[var(--text-secondary)]">For</p>
            <p className="font-medium text-[var(--text-primary)]">{proposal.forVotes}</p>
          </div>
          <div>
            <p className="text-[var(--text-secondary)]">Against</p>
            <p className="font-medium text-[var(--text-primary)]">{proposal.againstVotes}</p>
          </div>
          <div>
            <p className="text-[var(--text-secondary)]">Target</p>
            <p className="font-medium text-xs truncate max-w-[10px] text-[var(--text-primary)]" title={proposal.target}>
              {proposal.target.substring(0, 8)}...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProposalCard;