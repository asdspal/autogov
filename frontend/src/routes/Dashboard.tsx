import React from 'react';
import useDAO from '../hooks/useDAO';

const Dashboard: React.FC = () => {
  const { treasuryBalance, recentProposals, daoStats, loading, error, createProposal } = useDAO();

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">DAO Dashboard</h1>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[var(--accent-primary)]"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">DAO Dashboard</h1>
        <div className="bg-[color:var(--accent-danger)/0.1] border border-[var(--accent-danger)] text-[var(--accent-danger)] px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error! </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      </div>
    );
  }

  // Format treasury balance with thousands separator
  const formatTreasuryBalance = () => {
    if (treasuryBalance === null) return '--';
    return parseFloat(treasuryBalance.toString()).toLocaleString() + ' MAS';
  };

  // Format USD value (mock calculation)
  const formatTreasuryUSD = () => {
    if (treasuryBalance === null) return '--';
    const usdValue = parseFloat(treasuryBalance.toString()) * 0.33; // Mock conversion
    return `≈ $${Math.round(usdValue).toLocaleString()} USD`;
  };

  // Mock activity data based on recent proposals
  const activityData = recentProposals.slice(0, 4).map((proposal, index) => {
    const icons = ['✓', '📊', '🗳️', '📝'];
    const types = ['success', 'info', 'default', 'default'];
    const texts = [
      `Proposal #${proposal.id}: '${proposal.description.substring(0, 20)}...' was Executed`,
      `Proposal #${proposal.id}: '${proposal.description.substring(0, 20)}...' was Queued`,
      `@user${index} voted 'For' on Proposal #${proposal.id}`,
      `Proposal #${proposal.id}: '${proposal.description.substring(0, 20)}...' was created`
    ];
    return {
      icon: icons[index % icons.length],
      type: types[index % types.length],
      text: texts[index % texts.length]
    };
  });

  // Filter active proposals (mock)
  const activeProposals = recentProposals.filter(p => p.status === 'Active').slice(0, 2);

  return (
    <main className="flex-grow p-8 max-w-6xl mx-auto w-full box-sizing border-box grid grid-cols-2 gap-8">
      {/* Left Column */}
      <section className="left-column">
        <div className="card treasury-card mb-8">
          <h2 className="card-title">Treasury Value</h2>
          <div className="value" id="treasuryValue">{formatTreasuryBalance()}</div>
          <div className="value-usd" id="treasuryValueUSD">{formatTreasuryUSD()}</div>
        </div>

        <div className="card activity-feed">
          <h2 className="card-title">On-Chain Activity</h2>
          <div id="activityList">
            {activityData.map((item, index) => (
              <div key={index} className="activity-item">
                <span className={`activity-icon ${item.type}`}>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Right Column */}
      <aside className="right-column">
        <div className="card">
          <h2 className="card-title">Active Proposals (<span id="activeProposalCount">{activeProposals.length}</span>)</h2>
          <ul className="active-proposals-list" id="activeProposalsList">
            {activeProposals.map((proposal) => (
              <li key={proposal.id} className="active-proposal-item">
                <div className="proposal-title">#{proposal.id}: {proposal.description.substring(0, 30)}{proposal.description.length > 30 ? '...' : ''}</div>
                <div className="proposal-meta">Ends in 2d 14h</div>
              </li>
            ))}
          </ul>
          <button className="view-all-btn">View All Proposals</button>
        </div>
      </aside>
    </main>
  );
};

export default Dashboard;