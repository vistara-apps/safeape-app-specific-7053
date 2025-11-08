import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, BarChart3, Settings, TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface BacktestLabProps {
  onPayment: () => void;
}

const BacktestLab: React.FC<BacktestLabProps> = ({ onPayment }) => {
  const [selectedStrategy, setSelectedStrategy] = useState('aggressive');
  const [timeRange, setTimeRange] = useState('30d');
  const [isRunning, setIsRunning] = useState(false);

  const strategies = {
    aggressive: {
      name: 'Aggressive Scalp',
      description: 'Quick exits on 15% gains, -10% stop loss',
      settings: {
        entryThreshold: 75,
        exitGain: 15,
        stopLoss: -10,
        positionSize: 0.1
      }
    },
    conservative: {
      name: 'Conservative Hold',
      description: 'Patient approach with 30% targets, -15% stops',
      settings: {
        entryThreshold: 85,
        exitGain: 30,
        stopLoss: -15,
        positionSize: 0.05
      }
    },
    momentum: {
      name: 'Momentum Rider',
      description: 'Trend following with trailing stops',
      settings: {
        entryThreshold: 80,
        exitGain: 25,
        stopLoss: -12,
        positionSize: 0.08
      }
    }
  };

  const backtestData = [
    { day: 1, pnl: 0 },
    { day: 5, pnl: 0.12 },
    { day: 10, pnl: 0.08 },
    { day: 15, pnl: 0.25 },
    { day: 20, pnl: 0.18 },
    { day: 25, pnl: 0.34 },
    { day: 30, pnl: 0.42 }
  ];

  const results = {
    totalPnL: 0.42,
    winRate: 68,
    totalTrades: 23,
    maxDrawdown: -0.08,
    avgHoldTime: 4.2,
    bestTrade: 0.15,
    worstTrade: -0.06
  };

  const runBacktest = async () => {
    setIsRunning(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsRunning(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Backtest Lab</h2>
          <p className="text-textSecondary">
            Test your strategy against historical data before risking real SOL
          </p>
        </div>
        <button 
          onClick={onPayment}
          className="btn-primary flex items-center gap-2"
        >
          <BarChart3 className="w-4 h-4" />
          Unlock Pro Backtesting
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Strategy Selection</h3>
            <div className="space-y-3">
              {Object.entries(strategies).map(([key, strategy]) => (
                <div
                  key={key}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedStrategy === key
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-textSecondary'
                  }`}
                  onClick={() => setSelectedStrategy(key)}
                >
                  <h4 className="font-medium mb-1">{strategy.name}</h4>
                  <p className="text-xs text-textSecondary">{strategy.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Time Range</label>
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm"
                >
                  <option value="7d">Last 7 days</option>
                  <option value="30d">Last 30 days</option>
                  <option value="90d">Last 90 days</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Entry Threshold</label>
                <input
                  type="range"
                  min="60"
                  max="90"
                  value={strategies[selectedStrategy as keyof typeof strategies].settings.entryThreshold}
                  className="w-full"
                />
                <span className="text-xs text-textSecondary">
                  {strategies[selectedStrategy as keyof typeof strategies].settings.entryThreshold}/100
                </span>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Position Size (SOL)</label>
                <input
                  type="range"
                  min="0.01"
                  max="0.5"
                  step="0.01"
                  value={strategies[selectedStrategy as keyof typeof strategies].settings.positionSize}
                  className="w-full"
                />
                <span className="text-xs text-textSecondary">
                  {strategies[selectedStrategy as keyof typeof strategies].settings.positionSize} SOL
                </span>
              </div>
            </div>

            <button
              onClick={runBacktest}
              disabled={isRunning}
              className="w-full btn-primary mt-6 flex items-center justify-center gap-2"
            >
              {isRunning ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Running...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Run Simulation
                </>
              )}
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Performance Chart</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={backtestData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 4%, 16%)" />
                  <XAxis 
                    dataKey="day" 
                    stroke="hsl(240, 5%, 64%)"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="hsl(240, 5%, 64%)"
                    fontSize={12}
                    tickFormatter={(value) => `${value.toFixed(2)} SOL`}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(240, 5%, 14%)',
                      border: '1px solid hsl(240, 4%, 16%)',
                      borderRadius: '8px'
                    }}
                    formatter={(value: number) => [`${value.toFixed(3)} SOL`, 'P&L']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="pnl" 
                    stroke="hsl(142, 76%, 36%)" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(142, 76%, 36%)', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="card text-center">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div className="text-2xl font-bold text-primary mb-1">
                +{results.totalPnL.toFixed(2)} SOL
              </div>
              <div className="text-xs text-textSecondary">Total P&L</div>
            </div>

            <div className="card text-center">
              <div className="text-2xl font-bold mb-1">{results.winRate}%</div>
              <div className="text-xs text-textSecondary">Win Rate</div>
            </div>

            <div className="card text-center">
              <div className="text-2xl font-bold mb-1">{results.totalTrades}</div>
              <div className="text-xs text-textSecondary">Total Trades</div>
            </div>

            <div className="card text-center">
              <div className="flex items-center justify-center mb-2">
                <TrendingDown className="w-5 h-5 text-danger" />
              </div>
              <div className="text-2xl font-bold text-danger mb-1">
                {results.maxDrawdown.toFixed(2)} SOL
              </div>
              <div className="text-xs text-textSecondary">Max Drawdown</div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Strategy Performance</h3>
              <button className="btn-secondary text-sm">
                View Details
              </button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-textSecondary">Avg Hold Time</span>
                <p className="font-mono">{results.avgHoldTime}h</p>
              </div>
              <div>
                <span className="text-textSecondary">Best Trade</span>
                <p className="font-mono text-primary">+{results.bestTrade.toFixed(3)} SOL</p>
              </div>
              <div>
                <span className="text-textSecondary">Worst Trade</span>
                <p className="font-mono text-danger">{results.worstTrade.toFixed(3)} SOL</p>
              </div>
            </div>

            <button className="w-full btn-primary mt-6">
              Deploy This Strategy Live
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BacktestLab;