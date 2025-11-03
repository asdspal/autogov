import React from 'react';
import { Link } from 'react-router-dom';
import { useWallet } from '../contexts/WalletContext';

const Header: React.FC = () => {
  const { connected, address, connectWallet, disconnectWallet } = useWallet();

  return (
    <header className="bg-[var(--bg-secondary)] p-4 flex justify-between items-center border-b border-gray-700">
      <div className="logo text-xl font-bold text-[var(--accent-primary)]">Autogov</div>
      <div className="dao-name text-[var(--text-secondary)]">MyProtocol DAO</div>
      <button
        className="connect-wallet-btn bg-[var(--accent-success)] text-white border-none py-3 px-6 rounded-lg text-base font-bold cursor-pointer"
        onClick={connected ? disconnectWallet : connectWallet}
      >
        {connected && address ? `${address.substring(0, 6)}...${address.substring(address.length - 4)}` : 'Connect Wallet'}
      </button>
    </header>
  );
};

export default Header;