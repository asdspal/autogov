import React, { useState } from 'react';
import { Proposal } from '../services/daoService';
import { useWallet } from '../hooks/useWallet';

interface ProposalDetailProps {
  proposal: Proposal;
  onVote: (proposalId: number, support: boolean) => void;
  onQueue: (proposalId: number) => void;
}

const ProposalDetail: React.FC<ProposalDetailProps> = ({ proposal, onVote, onQueue }) => {
  const { connected: walletConnected } = useWallet();
  const [userVote, setUserVote] = useState<'for' | 'against' | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-blue-100 text-blue-800';
      case 'Succeeded':
        return 'bg-purple-100 text-purple-800';
      case 'Defeated':
        return 'bg-red-100 text-red-800';
      case 'Queued':
        return 'bg-yellow-100 text-yellow-800';
      case 'Executed':
        return 'bg-green-100 text-green-800';
      case 'Expired':
        return 'bg-gray-100 text-gray-800';
      case 'Failed':
        return 'bg-red-200 text-red-900';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const timeRemaining = proposal.endTime - Date.now();
  const daysRemaining = Math.max(0, Math.floor(timeRemaining / (1000 * 60 * 60 * 24)));
  const hoursRemaining = Math.max(0, Math.floor((timeRemaining % (100 * 60 * 24)) / (1000 * 60 * 60)));

  const handleVote = (support: boolean) => {
    if (!walletConnected) {
      alert('Please connect your wallet to vote');
      return;
    }
    
    if (userVote) {
      alert('You have already voted on this proposal');
      return;
    }
    
    onVote(proposal.id, support);
    setUserVote(support ? 'for' : 'against');
  };

  const canVote = proposal.status === 'Active' && walletConnected && !userVote;
  const canQueue = proposal.status === 'Succeeded' && walletConnected;

  return (
    <div className="max-w-4xl mx-auto card p-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Proposal #{proposal.id}</h1>
          <p className="text-gray-600 mt-1">{proposal.description}</p>
        </div>
        <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
          proposal.status === 'Active' ? 'status-active' :
          proposal.status === 'Succeeded' ? 'status-succeeded' :
          proposal.status === 'Defeated' ? 'status-defeated' :
          proposal.status === 'Queued' ? 'status-queued' :
          proposal.status === 'Executed' ? 'status-executed' :
          proposal.status === 'Expired' ? 'status-expired' :
          proposal.status === 'Failed' ? 'status-failed' :
          'status-active'
        }`}>
          {proposal.status}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-500">Proposed by</h3>
          <p className="mt-1 text-sm font-medium text-gray-900 truncate" title={proposal.proposer}>
            {proposal.proposer.substring(0, 6)}...{proposal.proposer.substring(proposal.proposer.length - 4)}
          </p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-500">Target Contract</h3>
          <p className="mt-1 text-sm font-medium text-gray-900 truncate" title={proposal.target}>
            {proposal.target.substring(0, 8)}...{proposal.target.substring(proposal.target.length - 4)}
          </p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-500">Value (MAS)</h3>
          <p className="mt-1 text-sm font-medium text-gray-900">{proposal.value}</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Call Data</h2>
        <div className="bg-gray-100 p-4 rounded-lg">
          <pre className="text-sm text-gray-800 overflow-x-auto">
            {proposal.callData}
          </pre>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="card p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Voting</h3>
          <div className="flex items-center justify-between mb-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{proposal.forVotes}</p>
              <p className="text-sm text-gray-500">For</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600">{proposal.againstVotes}</p>
              <p className="text-sm text-gray-500">Against</p>
            </div>
          </div>
          
        {proposal.status === 'Active' && (
          <div className="mt-4">
            <p className="text-sm text-gray-600 mb-2">
              Time remaining: {daysRemaining}d {hoursRemaining}h
            </p>
            <div className="flex space-x-4">
              <button
                className={`flex-1 py-2 px-4 rounded-md ${
                  userVote === 'for'
                    ? 'bg-green-100 text-green-800 border border-green-300'
                    : 'btn-success'
                } ${!canVote ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={() => handleVote(true)}
                disabled={!canVote}
              >
                Vote For
              </button>
              <button
                className={`flex-1 py-2 px-4 rounded-md ${
                  userVote === 'against'
                    ? 'bg-red-100 text-red-800 border border-red-300'
                    : 'btn-danger'
                } ${!canVote ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={() => handleVote(false)}
                disabled={!canVote}
              >
                Vote Against
              </button>
            </div>
          </div>
        )}
      </div>

        <div className="card p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Proposal Status</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Start Date</span>
              <span className="text-sm font-medium text-gray-900">
                {new Date(proposal.startTime).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">End Date</span>
              <span className="text-sm font-medium text-gray-900">
                {new Date(proposal.endTime).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Queue Timestamp</span>
              <span className="text-sm font-medium text-gray-900">
                {proposal.queueTimestamp ? new Date(proposal.queueTimestamp).toLocaleString() : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Executed</span>
              <span className="text-sm font-medium text-gray-900">
                {proposal.executed ? 'Yes' : 'No'}
              </span>
            </div>
          </div>
          
          {canQueue && (
            <button
              className="mt-4 w-full btn-primary"
              onClick={() => onQueue(proposal.id)}
            >
              Queue Proposal
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProposalDetail;