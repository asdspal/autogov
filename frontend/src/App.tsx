import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WalletProvider } from './contexts/WalletContext';
import { MassaWeb3Provider } from './contexts/MassaWeb3Context';
import Header from './components/Header';
import Notifications from './components/Notifications';
import Dashboard from './routes/Dashboard';
import Proposals from './routes/Proposals';
import CreateProposal from './routes/CreateProposal';
import Treasury from './routes/Treasury';
import './App.css';

const AppContent: React.FC = () => {
  // We'll handle navigation in the component itself or through other means
  // since useNavigate hook has issues in this context

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/proposals" element={<Proposals />} />
          <Route path="/proposals/create" element={<CreateProposal />} />
          <Route path="/treasury" element={<Treasury />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </main>
      <Notifications />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <MassaWeb3Provider>
      <WalletProvider>
        <Router>
          <AppContent />
        </Router>
      </WalletProvider>
    </MassaWeb3Provider>
  );
};

export default App;