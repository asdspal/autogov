import { useState, useEffect, useRef } from 'react';
import { daoService, Proposal } from '../services/daoService';
import { useRealtime } from './useRealtime';

export const useProposals = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { proposals: realtimeProposals, connected, refreshProposals } = useRealtime();
  const [localProposals, setLocalProposals] = useState<Proposal[]>([]);

  const fetchProposals = async () => {
    try {
      setLoading(true);
      const fetchedProposals = await daoService.getRecentProposals();
      setLocalProposals(fetchedProposals);
      setError(null);
    } catch (err) {
      console.error('Error fetching proposals:', err);
      setError('Failed to fetch proposals');
    } finally {
      setLoading(false);
    }
  };

  const voteOnProposal = async (proposalId: number, support: boolean) => {
    try {
      await daoService.voteOnProposal(proposalId, support);
      // The real-time hook will automatically update the proposals
      return { success: true };
    } catch (err) {
      console.error('Error voting on proposal:', err);
      return { success: false, error: err instanceof Error ? err.message : 'Voting failed' };
    }
  };

  const queueProposal = async (proposalId: number) => {
    try {
      await daoService.queueProposal(proposalId);
      // The real-time hook will automatically update the proposals
      return { success: true };
    } catch (err) {
      console.error('Error queuing proposal:', err);
      return { success: false, error: err instanceof Error ? err.message : 'Queueing failed' };
    }
  };

 // Initialize proposals on mount
  useEffect(() => {
    fetchProposals();
 }, []);

  // Use real-time proposals when available and connected, otherwise use local proposals
  const proposals = connected ? realtimeProposals : localProposals;

  return {
    proposals,
    loading,
    error,
    refetch: fetchProposals,
    voteOnProposal,
    queueProposal,
    connected,
    refreshProposals,
  };
};

export type { Proposal };