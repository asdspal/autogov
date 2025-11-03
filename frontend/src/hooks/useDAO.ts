import { useState, useEffect } from 'react';
import { daoService, type Proposal, type DAOStats } from '../services/daoService';

const useDAO = () => {
  const [treasuryBalance, setTreasuryBalance] = useState<number | null>(null);
  const [recentProposals, setRecentProposals] = useState<Proposal[]>([]);
  const [daoStats, setDaoStats] = useState<DAOStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTreasuryBalance = async () => {
    try {
      const balance = await daoService.getTreasuryBalance();
      setTreasuryBalance(balance);
    } catch (err) {
      setError('Failed to fetch treasury balance');
      console.error('Error fetching treasury balance:', err);
    }
  };

  const fetchRecentProposals = async () => {
    try {
      const proposals = await daoService.getRecentProposals();
      setRecentProposals(proposals);
    } catch (err) {
      setError('Failed to fetch recent proposals');
      console.error('Error fetching recent proposals:', err);
    }
  };

  const fetchDAOStats = async () => {
    try {
      const stats = await daoService.getDAOStats();
      setDaoStats(stats);
    } catch (err) {
      setError('Failed to fetch DAO stats');
      console.error('Error fetching DAO stats:', err);
    }
  };

  const refreshData = async () => {
    setLoading(true);
    setError(null);
    
    await Promise.all([
      fetchTreasuryBalance(),
      fetchRecentProposals(),
      fetchDAOStats()
    ]);
    
    setLoading(false);
  };

  useEffect(() => {
    const loadData = async () => {
      await refreshData();
    };

    loadData();
  }, []);

  return {
    treasuryBalance,
    recentProposals,
    daoStats,
    loading,
    error,
    refreshData,
    createProposal: daoService.createProposal,
    voteOnProposal: daoService.voteOnProposal,
    queueProposal: daoService.queueProposal
  };
};

export default useDAO;