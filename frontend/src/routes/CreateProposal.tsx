import React from 'react';
import ProposalForm from '../components/ProposalForm';

const CreateProposal: React.FC = () => {
  const handleSuccess = (proposalId: number) => {
    console.log(`Proposal ${proposalId} created successfully`);
    // Additional logic after successful proposal creation
  };

  return (
    <main className="flex-grow p-8 max-w-4xl mx-auto w-full box-border">
      <div className="page-header text-center mb-8">
        <h1 className="page-title text-3xl font-bold m-0 mb-2">Create New Proposal</h1>
        <p className="page-subtitle text-[var(--text-secondary)]">Submit a new action for the DAO to consider. This will require a transaction to create.</p>
      </div>

      <div className="form-container bg-[var(--bg-secondary)] rounded-lg p-8 border border-gray-700">
        <ProposalForm onSubmitSuccess={handleSuccess} />
      </div>
    </main>
  );
};

export default CreateProposal;