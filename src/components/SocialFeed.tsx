import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Copy, TrendingUp, Clock, Award } from 'lucide-react';

interface SocialFeedProps {
  onPayment: () => void;
}

const SocialFeed: React.FC<SocialFeedProps> = ({ onPayment }) => {
  const [selectedTrader, setSelectedTrader] = useState<string | null>(null);

  const topTraders = [
    {
      id: '4729',
      winRate: 71,
      weeklyReturn: 127,
      totalTrades: 14,
      avgHoldTime: 4.2,
      strategy: 'Momentum Scalp',
      recentTrades: [
        { token: 'BONK', entry: '$0.000011', exit: '$0.000014', pnl: 27.3, duration: '3.2h' },
        { token: 'WIF', entry: '$2.10', exit: '$2.45', pnl: 16.7, duration: '5.8h' },
        { token: 'PEPE', entry: '$0.0000092', exit: '$0.0000089', pnl: -3.3, duration: '1.1h' }
      ],
      followers: 234,
      badge: 'Diamond Hands'
    },
    {
      id: '8901',
      winRate: 68,
      weeklyReturn: 89,
      totalTrades: 19,
      avgHoldTime: 2.8,
      strategy: 'Quick Flip',
      recentTrades: [
        { token: 'SHIB', entry: '$0.0000085', exit: '$0.0000091', pnl: 7.1, duration: '2.4h' },
        { token: 'DOGE', entry: '$0.078', exit: '$0.084', pnl: 7.7, duration: '1.9h' }
      ],
      followers: 156,
      badge: 'Speed Demon'
    },
    {
      id: '2341',
      winRate: 74,
      weeklyReturn: 156,
      totalTrades: 11,
      avgHoldTime: 8.1,
      strategy: 'Patient Hunter',
      recentTrades: [
        { token: 'BONK', entry: '$0.000009', exit: '$0.000013', pnl: 44.4, duration: '12.3h' },
        { token: 'WIF', entry: '$1.95', exit: '$2.78', pnl: 42.6, duration: '18.7h' }
      ],
      followers: 89,
      badge: 'Whale Spotter'
    }
  ];

  const communityStats = {
    totalProtected: 1247.8,
    rugsBlocked: 89,
    activeTraders: 2341,
    weeklyVolume: 45.2
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Social Trading Feed</h2>
          <p className="text-textSecondary">
            Learn from top performers and copy proven strategies
          </p>
        </div>
        <button 
          onClick={onPayment}
          className="btn-primary flex items-center gap-2"
        >
          <Users className="w-4 h-4" />
          Join Premium Feed
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary mb-1">
            {communityStats.totalProtected.toFixed(1)}K
          </div>
          <div className="text-xs text-textSecondary">SOL Protected</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-danger mb-1">
            {communityStats.rugsBlocked}
          </div>
          <div className="text-xs text-textSecondary">Rugs Blocked</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold mb-1">
            {communityStats.activeTraders.toLocaleString()}
          </div>
          <div className="text-xs text-textSecondary">Active Traders</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-accent mb-1">
            {communityStats.weeklyVolume}M
          </div>
          <div className="text-xs text-textSecondary">Weekly Volume</div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Top Performers This Week</h3>
        
        {topTraders.map((trader, index) => (
          <motion.div
            key={trader.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`card hover:shadow-glow transition-all duration-300 cursor-pointer ${
              selectedTrader === trader.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => setSelectedTrader(selectedTrader === trader.id ? null : trader.id)}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">#{trader.id.slice(-2)}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">Trader #{trader.id}</h4>
                    <div className="flex items-center gap-1 bg-accent/20 px-2 py-1 rounded-full">
                      <Award className="w-3 h-3 text-accent" />
                      <span className="text-xs text-accent">{trader.badge}</span>
                    </div>
                  </div>
                  <p className="text-sm text-textSecondary">{trader.strategy}</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-lg font-bold text-primary">+{trader.weeklyReturn}%</div>
                <div className="text-xs text-textSecondary">This week</div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-4">
              <div className="text-center">
                <div className="text-sm font-bold">{trader.winRate}%</div>
                <div className="text-xs text-textSecondary">Win Rate</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-bold">{trader.totalTrades}</div>
                <div className="text-xs text-textSecondary">Trades</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-bold">{trader.avgHoldTime}h</div>
                <div className="text-xs text-textSecondary">Avg Hold</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-bold">{trader.followers}</div>
                <div className="text-xs text-textSecondary">Followers</div>
              </div>
            </div>

            {selectedTrader === trader.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="border-t border-border pt-4 space-y-4"
              >
                <h5 className="font-medium">Recent Trades</h5>
                <div className="space-y-2">
                  {trader.recentTrades.map((trade, tradeIndex) => (
                    <div key={tradeIndex} className="flex items-center justify-between p-3 bg-surfaceElevated rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-surface rounded-lg flex items-center justify-center">
                          <span className="text-xs font-bold">{trade.token.slice(0, 2)}</span>
                        </div>
                        <div>
                          <div className="text-sm font-medium">{trade.token}</div>
                          <div className="text-xs text-textSecondary flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {trade.duration}
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className={`text-sm font-bold ${trade.pnl > 0 ? 'text-primary' : 'text-danger'}`}>
                          {trade.pnl > 0 ? '+' : ''}{trade.pnl.toFixed(1)}%
                        </div>
                        <div className="text-xs text-textSecondary">
                          {trade.entry} → {trade.exit}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onPayment();
                    }}
                    className="flex-1 btn-primary text-sm py-2 flex items-center justify-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    Copy Strategy
                  </button>
                  <button className="flex-1 btn-secondary text-sm py-2">
                    Follow Trader
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="card bg-primary/10 border-primary/20">
        <div className="flex items-start gap-3">
          <TrendingUp className="w-5 h-5 text-primary mt-0.5" />
          <div>
            <h4 className="font-semibold text-primary mb-1">Community Insight</h4>
            <p className="text-sm text-textSecondary">
              Top traders are currently favoring momentum plays with 4-6 hour hold times. 
              BONK and WIF showing strongest social signals this week.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialFeed;