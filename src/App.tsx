import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import GuardrailCard from './components/GuardrailCard';
import SentimentPulse from './components/SentimentPulse';
import BacktestLab from './components/BacktestLab';
import SocialFeed from './components/SocialFeed';
import PaymentModal from './components/PaymentModal';
import { useAccount } from 'wagmi';

function App() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md mx-auto"
        >
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              SafeApe 🦍
            </h1>
            <p className="text-textSecondary text-lg leading-7">
              Trade memecoins with confidence—AI guards your wallet while you sleep
            </p>
          </div>
          
          <div className="card mb-6">
            <h2 className="text-xl font-semibold mb-4">Connect Your Wallet</h2>
            <p className="text-textSecondary mb-6">
              Single-tap wallet connection via Base Wallet. No email, no password. Your Solana address becomes your identity.
            </p>
            <ConnectButton />
          </div>
          
          <div className="grid gap-4 text-sm text-textSecondary">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Auto-pause loss guardrails</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span>Rug pull sentinel protection</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-warning rounded-full"></div>
              <span>Real-time sentiment alerts</span>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 md:px-6 py-6">
        <nav className="flex gap-1 mb-8 bg-surface rounded-lg p-1">
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'sentiment', label: 'Sentiment' },
            { id: 'backtest', label: 'Backtest' },
            { id: 'social', label: 'Social' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'dashboard' && <Dashboard onPayment={() => setShowPaymentModal(true)} />}
          {activeTab === 'sentiment' && <SentimentPulse onPayment={() => setShowPaymentModal(true)} />}
          {activeTab === 'backtest' && <BacktestLab onPayment={() => setShowPaymentModal(true)} />}
          {activeTab === 'social' && <SocialFeed onPayment={() => setShowPaymentModal(true)} />}
        </motion.div>
      </main>

      {showPaymentModal && (
        <PaymentModal onClose={() => setShowPaymentModal(false)} />
      )}
    </div>
  );
}

export default App;