import React from 'react';

const Treasury: React.FC = () => {
  // Mock data for treasury assets
  const assets = [
    { id: 1, name: 'MAS', amount: 42500.5, valueUSD: 21250.25 },
    { id: 2, name: 'USDC', amount: 15000, valueUSD: 15000 },
    { id: 3, name: 'WBTC', amount: 0.5, valueUSD: 18500 },
  ];

  // Mock data for recent transactions
  const transactions = [
    { id: 1, type: 'Transfer', amount: '1000 MAS', to: 'AU123...', date: '2023-10-25' },
    { id: 2, type: 'Proposal Execution', amount: '5000 MAS', to: 'Contract XYZ', date: '2023-10-20' },
    { id: 3, type: 'Deposit', amount: '2000 MAS', from: 'DAO Treasury', date: '2023-10-18' },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-6">Treasury</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-4">Total Value</h2>
          <p className="text-3xl font-bold text-[var(--accent-primary)]">$54,750.25</p>
          <p className="text-[var(--text-secondary)] mt-2">Across all assets</p>
        </div>
        
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-4">Total MAS</h2>
          <p className="text-3xl font-bold text-[var(--accent-primary)]">42,500.5 MAS</p>
          <p className="text-[var(--text-secondary)] mt-2">Main treasury balance</p>
        </div>
      </div>
      
      <div className="card p-6 mb-8">
        <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-4">Assets</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-[var(--bg-tertiary)]">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Asset</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Value (USD)</th>
              </tr>
            </thead>
            <tbody className="bg-[var(--bg-secondary)] divide-y divide-gray-700">
              {assets.map((asset) => (
                <tr key={asset.id} className="hover:bg-[var(--bg-tertiary)]">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[var(--text-primary)]">{asset.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--text-primary)]">{asset.amount}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--text-primary)]">${asset.valueUSD.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-4">Recent Transactions</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-[var(--bg-tertiary)]">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">To/From</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="bg-[var(--bg-secondary)] divide-y divide-gray-700">
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-[var(--bg-tertiary)]">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[var(--text-primary)]">{transaction.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--text-primary)]">{transaction.amount}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--text-primary)]">{transaction.to || transaction.from}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--text-primary)]">{transaction.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Treasury;