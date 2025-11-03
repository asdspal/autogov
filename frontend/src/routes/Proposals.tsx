import React, { useState } from 'react';
import { useProposals } from '../hooks/useProposals';
import { useWallet } from '../hooks/useWallet';

const Proposals: React.FC = () => {
  const { proposals, loading, error, voteOnProposal, queueProposal } = useProposals();
  const { connected: walletConnected } = useWallet();
  const [filter, setFilter] = useState<'All' | 'Active' | 'Queued' | 'Executed' | 'Succeeded' | 'Defeated' | 'Expired' | 'Failed'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProposals = proposals.filter(proposal => {
    const matchesFilter = filter === 'All' || proposal.status === filter;
    const matchesSearch = proposal.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Active':
        return 'status-badge active';
      case 'Succeeded':
        return 'status-badge executed';
      case 'Defeated':
        return 'status-badge defeated';
      case 'Queued':
        return 'status-badge queued';
      case 'Executed':
        return 'status-badge executed';
      case 'Expired':
        return 'status-badge defeated';
      case 'Failed':
        return 'status-badge defeated';
      default:
        return 'status-badge active';
    }
 };

  const getProgressPercentage = (forVotes: number, againstVotes: number) => {
    const total = forVotes + againstVotes;
    if (total === 0) return 50;
    return (forVotes / total) * 100;
  };

  const handleVote = async (proposalId: number, support: boolean) => {
    if (!walletConnected) {
      alert('Please connect your wallet to vote');
      return;
    }
    
    const result = await voteOnProposal(proposalId, support);
    if (!result.success) {
      alert(`Voting failed: ${result.error}`);
    }
  };

  if (loading) {
    return (
      <main className="flex-grow p-8 max-w-4xl mx-auto w-full box-sizing">
        <div className="page-header text-center mb-8">
          <h1 className="page-title text-3xl font-bold m-0 mb-2">Governance Proposals</h1>
          <p className="page-subtitle text-[var(--text-secondary)]">Review and vote on active governance proposals.</p>
        </div>
        <div className="form-container bg-[var(--bg-secondary)] rounded-lg p-8 border border-gray-700">
          <div className="text-center text-[var(--text-primary)]">Loading proposals...</div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex-grow p-8 max-w-4xl mx-auto w-full box-sizing">
        <div className="page-header text-center mb-8">
          <h1 className="page-title text-3xl font-bold m-0 mb-2">Governance Proposals</h1>
          <p className="page-subtitle text-[var(--text-secondary)]">Review and vote on active governance proposals.</p>
        </div>
        <div className="form-container bg-[var(--bg-secondary)] rounded-lg p-8 border border-gray-700">
          <div className="bg-[color:var(--accent-danger)/0.1] border border-[var(--accent-danger)] text-[var(--accent-danger)] px-4 py-3 rounded relative" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-grow p-8 max-w-4xl mx-auto w-full box-sizing">
      <div className="page-header text-center mb-8">
        <h1 className="page-title text-3xl font-bold m-0 mb-2">Governance Proposals</h1>
        <p className="page-subtitle text-[var(--text-secondary)]">Review and vote on active governance proposals.</p>
      </div>

      <div className="form-container bg-[var(--bg-secondary)] rounded-lg p-8 border border-gray-700">
        <div className="filter-bar mb-6">
          <div className="filter-tabs flex justify-center gap-4 mb-4">
            <button 
              className={`filter-tab ${filter === 'All' ? 'active' : ''}`}
              onClick={() => setFilter('All')}
            >
              All
            </button>
            <button 
              className={`filter-tab ${filter === 'Active' ? 'active' : ''}`}
              onClick={() => setFilter('Active')}
            >
              Active
            </button>
            <button 
              className={`filter-tab ${filter === 'Queued' ? 'active' : ''}`}
              onClick={() => setFilter('Queued')}
            >
              Queued
            </button>
            <button 
              className={`filter-tab ${filter === 'Executed' ? 'active' : ''}`}
              onClick={() => setFilter('Executed')}
            >
              Executed
            </button>
            <button 
              className={`filter-tab ${filter === 'Defeated' ? 'active' : ''}`}
              onClick={() => setFilter('Defeated')}
            >
              Defeated
            </button>
          </div>
          <div className="flex justify-between items-center">
            <input
              type="text"
              placeholder="Search proposals..."
              className="border border-gray-60 rounded px-3 py-2 bg-[var(--bg-tertiary)] text-[var(--text-primary)]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select
              className="border border-gray-600 rounded px-3 py-2 bg-[var(--bg-tertiary)] text-[var(--text-primary)]"
            >
              <option>Sort by: Newest First</option>
              <option>Sort by: Oldest First</option>
            </select>
          </div>
        </div>

        <div className="proposal-list">
          {filteredProposals.length > 0 ? (
            filteredProposals.map((proposal) => {
              const progressPercent = getProgressPercentage(proposal.forVotes, proposal.againstVotes);
              const meta = proposal.endTime ? `Proposed by ${proposal.proposer || '...'} • Ends in ${new Date(proposal.endTime).toLocaleDateString()}` :
                         `Proposed by ${proposal.proposer || '...'} • Created ${new Date().toLocaleDateString()}`;

              return (
                <div key={proposal.id} className="proposal-card mb-4 cursor-pointer hover:border-[var(--accent-primary)] transition-all" onClick={() => window.location.hash = `#/proposal/${proposal.id}`}>
                  <div className="proposal-header flex justify-between items-center mb-3">
                    <h2 className="proposal-title text-lg font-bold m-0">#{proposal.id}: {proposal.description.substring(0, 50)}{proposal.description.length > 50 ? '...' : ''}</h2>
                    <span className={getStatusClass(proposal.status)}>
                      {proposal.status.charAt(0).toUpperCase() + proposal.status.slice(1)}
                    </span>
                  </div>
                  <p className="proposal-description text-sm text-[var(--text-secondary)] mb-3">
                    {proposal.description.substring(0, 150)}{proposal.description.length > 150 ? '...' : ''}
                  </p>
                  <div className="proposal-progress-bar mb-2">
                    <div 
                      className="proposal-progress-fill" 
                      style={{ 
                        width: `${progressPercent}%`,
                        background: `linear-gradient(to right, var(--accent-success) ${progressPercent}%, var(--accent-danger) ${progressPercent}%)`
                      }}
                    ></div>
                  </div>
                  <div className="proposal-meta text-xs text-[var(--text-secondary)]">
                    {proposal.forVotes.toLocaleString()} For • {proposal.againstVotes.toLocaleString()} Against • {meta}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center text-[var(--text-secondary)] py-8">
              No proposals found matching your criteria.
            </div>
          )}
        </div>
      </div>
    </main>
 );
};

export default Proposals;