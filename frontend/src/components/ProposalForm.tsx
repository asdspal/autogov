import React, { useState, useEffect } from 'react';
import { useCreateProposal } from '../hooks/useCreateProposal';

interface ProposalFormProps {
  onSubmitSuccess?: (proposalId: number) => void;
}

const ProposalForm: React.FC<ProposalFormProps> = ({ onSubmitSuccess }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [actionType, setActionType] = useState<'transfer' | 'custom'>('transfer');
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [target, setTarget] = useState('');
  const [callData, setCallData] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);

  const { createProposal, loading, error } = useCreateProposal();

  // Calculate form validity
  useEffect(() => {
    if (actionType === 'transfer') {
      setIsFormValid(!!title && !!description && !!recipient && !!amount);
    } else {
      setIsFormValid(!!title && !!description && !!target && !!callData);
    }
  }, [title, description, actionType, recipient, amount, target, callData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const valueNum = parseFloat(amount) || 0;

    const result = await createProposal({
      target: actionType === 'transfer' ? recipient : target,
      callData: actionType === 'transfer' ? '' : callData,
      value: valueNum,
      description: `${title}: ${description}` // Combine title and description for the proposal
    });

    if (result.success && result.proposalId) {
      setShowSuccess(true);
      setSuccessMessage(`Proposal created successfully with ID: ${result.proposalId}`);
      if (onSubmitSuccess) {
        onSubmitSuccess(result.proposalId);
      }
      
      // Reset form after successful submission
      setTitle('');
      setDescription('');
      setRecipient('');
      setAmount('');
      setTarget('');
      setCallData('');
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 500);
    }
  };

  const handleActionTypeChange = (type: 'transfer' | 'custom') => {
    setActionType(type);
  };

  // Generate review summary
  const generateReviewSummary = () => {
    if (!title) return 'Please fill out the form to see a summary of your proposal.';

    let summary = `You are proposing to <strong>${title}</strong>.<br><br>`;
    if (actionType === 'transfer') {
      summary += `This action will send <strong>${amount || '0'} MAS</strong> from the treasury to the address <strong>${recipient || '...'}</strong>.`;
    } else {
      summary += `This action will call the contract <strong>${target || '...'}</strong> with the provided call data.`;
    }
    return summary;
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      {showSuccess ? (
        <div id="successMessage" className="success-message text-center p-8 bg-[color:var(--accent-success)/0.1] border border-[var(--accent-success)] rounded-lg mt-8">
          <h3 className="text-xl font-bold text-[var(--accent-success)] m-0 mb-4">✅ Proposal Created!</h3>
          <p className="mb-4">Your proposal has been submitted to the blockchain. It is now live for voting.</p>
          <a href="#" className="view-proposal-btn inline-block mt-4 px-6 py-3 bg-[var(--accent-success)] text-white text-decoration-none rounded-lg font-bold">
            View Proposal #{successMessage.split('#')[1] || '10'}
          </a>
        </div>
      ) : (
        <>
          {error && (
            <div className="mb-6 p-4 bg-[color:var(--accent-danger)/0.1] text-[var(--accent-danger)] rounded-md">
              Error: {error}
            </div>
          )}
          
          <div className="form-group mb-6">
            <label htmlFor="title" className="block font-bold mb-2">Proposal Title</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[var(--bg-tertiary)] border border-gray-600 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Grant for Community Manager"
              required
            />
          </div>
          
          <div className="form-group mb-6">
            <label htmlFor="description" className="block font-bold mb-2">Detailed Description</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[var(--bg-tertiary)] border border-gray-600 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Clearly explain the 'what', 'why', and 'how' of your proposal. Markdown is supported."
              rows={4}
              required
            />
          </div>
          
          <label className="block font-bold mb-4">Action Type</label>
          <div className="action-type-selector flex gap-4 mb-6">
            <div
              className={`action-type-option flex-1 p-4 bg-[var(--bg-tertiary)] border-2 rounded-lg cursor-pointer text-center transition border-gray-600 ${actionType === 'transfer' ? 'active border-[var(--accent-primary)] bg-[color:var(--accent-primary)/0.1]' : ''}`}
              onClick={() => handleActionTypeChange('transfer')}
            >
              <strong className="block mb-1">Simple Transfer</strong>
              <span>Send MAS from the treasury</span>
            </div>
            <div
              className={`action-type-option flex-1 p-4 bg-[var(--bg-tertiary)] border-2 rounded-lg cursor-pointer text-center transition border-gray-600 ${actionType === 'custom' ? 'active border-[var(--accent-primary)] bg-[color:var(--accent-primary)/0.1]' : ''}`}
              onClick={() => handleActionTypeChange('custom')}
            >
              <strong className="block mb-1">Custom Contract Call</strong>
              <span>For advanced actions</span>
            </div>
          </div>

          {/* Simple Transfer Fields */}
          {actionType === 'transfer' && (
            <div id="simpleFields" className="action-fields">
              <div className="form-group mb-6">
                <label htmlFor="recipient" className="block font-bold mb-2">Recipient Address</label>
                <input
                  id="recipient"
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="w-full bg-[var(--bg-tertiary)] border border-gray-600 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0x..."
                  required
                />
              </div>
              <div className="form-group mb-6">
                <label htmlFor="amount" className="block font-bold mb-2">Amount (MAS)</label>
                <input
                  id="amount"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-[var(--bg-tertiary)] border border-gray-600 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="1500"
                  required
                />
              </div>
            </div>
          )}

          {/* Custom Call Fields */}
          {actionType === 'custom' && (
            <div id="customFields" className="action-fields">
              <div className="form-group mb-6">
                <label htmlFor="target" className="block font-bold mb-2">Target Contract Address</label>
                <input
                  id="target"
                  type="text"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  className="w-full bg-[var(--bg-tertiary)] border border-gray-600 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0x..."
                  required
                />
              </div>
              <div className="form-group mb-6">
                <label htmlFor="callData" className="block font-bold mb-2">Call Data (Hex)</label>
                <textarea
                  id="callData"
                  value={callData}
                  onChange={(e) => setCallData(e.target.value)}
                  className="w-full bg-[var(--bg-tertiary)] border border-gray-600 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0xa9059cbb..."
                  rows={4}
                />
                <p className="helper-text text-sm text-[var(--text-secondary)] mt-2">The encoded function signature and arguments for the contract call.</p>
              </div>
            </div>
          )}

          <div className="review-section bg-[var(--bg-tertiary)] border border-[var(--accent-warning)] rounded-lg p-6 mt-8">
            <h3 className="review-title text-lg font-bold text-[var(--accent-warning)] m-0 mb-4">📋 Proposal Review</h3>
            <div
              id="reviewSummary"
              className="review-summary text-[var(--text-secondary)]"
              dangerouslySetInnerHTML={{ __html: generateReviewSummary() }}
            />
          </div>

          <button
            type="submit"
            disabled={loading || !isFormValid}
            className={`submit-btn w-full py-4 bg-[var(--accent-primary)] text-white border-none rounded-lg text-lg font-bold cursor-pointer mt-8 transition ${loading || !isFormValid ? 'opacity-60 cursor-not-allowed' : 'hover:bg-[color:var(--accent-primary)/0.8]'}`}
          >
            {loading ? 'Creating Proposal...' : 'Create Proposal'}
          </button>
        </>
      )}
    </form>
  );
};

export default ProposalForm;