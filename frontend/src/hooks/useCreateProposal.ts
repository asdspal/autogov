import { useState } from 'react';
import { daoService } from '../services/daoService';

interface CreateProposalParams {
  target: string;
  callData: string;
  value: number;
  description: string;
}

interface CreateProposalResult {
  success: boolean;
 error?: string;
  proposalId?: number;
}

export const useCreateProposal = () => {
 const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createProposal = async ({
    target,
    callData,
    value,
    description
  }: CreateProposalParams): Promise<CreateProposalResult> => {
    if (!target) {
      return { success: false, error: 'Target contract address is required' };
    }

    if (!description) {
      return { success: false, error: 'Proposal description is required' };
    }

    if (value < 0) {
      return { success: false, error: 'Value cannot be negative' };
    }

    if (callData && !isValidHex(callData)) {
      return { success: false, error: 'Call data must be a valid hex string' };
    }

    if (!isValidAddress(target)) {
      return { success: false, error: 'Target must be a valid Massa address' };
    }

    try {
      setLoading(true);
      setError(null);
      
      // In a real implementation, this would interact with the Massa Web3 SDK
      // to create a proposal transaction on the Governance contract
      const proposalId = await daoService.createProposal(target, callData, value, description);
      
      return { success: true, proposalId };
    } catch (err) {
      console.error('Error creating proposal:', err);
      setError(err instanceof Error ? err.message : 'Failed to create proposal');
      return { success: false, error: err instanceof Error ? err.message : 'Failed to create proposal' };
    } finally {
      setLoading(false);
    }
  };

 return {
    createProposal,
    loading,
    error,
  };
};

// Helper function to validate Massa addresses
const isValidAddress = (address: string): boolean => {
  // Massa addresses start with 'AU' followed by a base58 encoded string
  return /^AU[1-9A-HJ-NP-Za-km-z]{40,50}$/.test(address);
};

// Helper function to validate hex strings
const isValidHex = (hex: string): boolean => {
  if (!hex.startsWith('0x') && !hex.startsWith('0X')) {
    return false;
  }
  const hexValue = hex.substring(2);
  return /^[0-9A-Fa-f]*$/.test(hexValue);
};