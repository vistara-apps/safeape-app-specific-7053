import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, Zap, AlertCircle } from 'lucide-react';
import RiskBadge from './RiskBadge';

interface SentimentPulseProps {
  onPayment: () => void;
}

const SentimentPulse: React.FC<SentimentPulseProps> = ({ onPayment }) => {
  const [selectedToken, setSelectedToken] = useState<string | null>(null);

  const tokens = [
    {
      symbol: 'BONK',
      name: 'Bonk',
      score: 87,
      trend: 'bullish',
      mentions24h: 2340,
      volumeSpike: 156,
      price: '$0.000012',
      change24h: 23.4,
      riskLevel: 'safe',
      liquidity: '$2.4M'
    },
    {
      symbol: 'WIF',
      name: 'dogwifhat',
      score: 72,
      trend: 'bullish',
      mentions24h: 1890,
      volumeSpike: 89,
      price: '$2.34',
      change24h: 12.8,
      riskLevel: 'caution',
      liquidity: '$8.1M'
    },
    {
      symbol: 'PEPE',
      name: 'Pepe',
      score: 45,
      trend: 'bearish',
      mentions24h: 980,
      volumeSpike: -23,
      price: '$0.0000089',
      change24h: -8.2,
      riskLevel: 'safe',
      liquidity: '$12.3M'
    },
    {
      symbol: 'SHIB',
      name: 'Shiba Inu',
      score: 58,
      trend: 'neutral',
      mentions24h: 1450,
      volumeSpike: 12,
      price: '$0.0000087',
      change24h: 2.1,
      riskLevel: 'safe',
      liquidity: '$45.2M'
    }
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'bullish':
        return <TrendingUp className="w-4 h-4 text-primary" />;
      case 'bearish':
        return <TrendingDown className="w-4 h-4 text-danger" />;
      default:
        return <Minus className="w-4 h-4 text-textSecondary" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-primary';
    if (score >= 60) return 'text-warning';
    return 'text-danger';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-primary/20';
    if (score >= 60) return 'bg-warning/20';
    return 'bg-danger/20';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Sentiment Heatmap</h2>
          <p className="text-textSecondary">
            Real-time signals from Twitter, Farcaster, and on-chain activity
          </p>
        </div>
        <button 
          onClick={onPayment}
          className="btn-primary flex items-center gap-2"
        >
          <Zap className="w-4 h-4" />
          Get Alerts - $0.50/signal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tokens.map((token, index) => (
          <motion.div
            key={token.symbol}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`card hover:shadow-glow transition-all duration-300 cursor-pointer ${
              selectedToken === token.symbol ? 'ring-2 ring-primary' : ''
            } ${token.score >= 80 ? 'animate-pulse-glow' : ''}`}
            onClick={() => setSelectedToken(selectedToken === token.symbol ? null : token.symbol)}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg ${getScoreBg(token.score)} flex items-center justify-center`}>
                  <span className="font-bold text-sm">{token.symbol.slice(0, 2)}</span>
                </div>
                <div>
                  <h3 className="font-semibold">{token.symbol}</h3>
                  <p className="text-xs text-textSecondary">{token.name}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {getTrendIcon(token.trend)}
                <RiskBadge level={token.riskLevel as 'safe' | 'caution' | 'danger'} />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-textSecondary">Sentiment Score</span>
                <span className={`text-lg font-bold ${getScoreColor(token.score)}`}>
                  {token.score}/100
                </span>
              </div>

              <div className="w-full bg-surface rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${token.score}%` }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.1 }}
                  className={`h-2 rounded-full ${
                    token.score >= 80 ? 'bg-primary' : 
                    token.score >= 60 ? 'bg-warning' : 'bg-danger'
                  }`}
                />
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-textSecondary">24h Mentions</span>
                  <p className="font-mono">{token.mentions24h.toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-textSecondary">Volume Spike</span>
                  <p className={`font-mono ${token.volumeSpike > 0 ? 'text-primary' : 'text-danger'}`}>
                    {token.volumeSpike > 0 ? '+' : ''}{token.volumeSpike}%
                  </p>
                </div>
              </div>

              {selectedToken === token.symbol && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t border-border pt-4 space-y-3"
                >
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-textSecondary">Current Price</span>
                      <p className="font-mono">{token.price}</p>
                    </div>
                    <div>
                      <span className="text-textSecondary">24h Change</span>
                      <p className={`font-mono ${token.change24h > 0 ? 'text-primary' : 'text-danger'}`}>
                        {token.change24h > 0 ? '+' : ''}{token.change24h}%
                      </p>
                    </div>
                    <div>
                      <span className="text-textSecondary">Liquidity</span>
                      <p className="font-mono">{token.liquidity}</p>
                    </div>
                    <div>
                      <span className="text-textSecondary">Risk Level</span>
                      <p className="font-mono capitalize">{token.riskLevel}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onPayment();
                      }}
                      className="flex-1 btn-primary text-sm py-2"
                    >
                      Quick Buy 0.1 SOL
                    </button>
                    <button className="flex-1 btn-secondary text-sm py-2">
                      Add to Watchlist
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="card bg-warning/10 border-warning/20">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-warning mt-0.5" />
          <div>
            <h4 className="font-semibold text-warning mb-1">High Activity Detected</h4>
            <p className="text-sm text-textSecondary">
              BONK showing unusual social velocity (+340% mentions in 1hr). Consider position sizing carefully.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SentimentPulse;