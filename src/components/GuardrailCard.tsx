import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Settings, AlertTriangle, CheckCircle } from 'lucide-react';

interface GuardrailCardProps {
  onPayment: () => void;
}

const GuardrailCard: React.FC<GuardrailCardProps> = ({ onPayment }) => {
  const [dailyLimit, setDailyLimit] = useState(0.5);
  const [weeklyLimit, setWeeklyLimit] = useState(2.0);
  const [currentDailyLoss] = useState(0.12);
  const [currentWeeklyLoss] = useState(0.34);
  const [isActive, setIsActive] = useState(true);
  const [isTriggered] = useState(false);

  const dailyProgress = (currentDailyLoss / dailyLimit) * 100;
  const weeklyProgress = (currentWeeklyLoss / weeklyLimit) * 100;

  const getStatusColor = (progress: number) => {
    if (progress >= 90) return 'text-danger';
    if (progress >= 70) return 'text-warning';
    return 'text-primary';
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 90) return 'bg-danger';
    if (progress >= 70) return 'bg-warning';
    return 'bg-primary';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`card-elevated ${isTriggered ? 'ring-2 ring-danger' : ''}`}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${isTriggered ? 'bg-danger/20' : 'bg-primary/20'}`}>
            {isTriggered ? (
              <AlertTriangle className="w-5 h-5 text-danger" />
            ) : (
              <Shield className="w-5 h-5 text-primary" />
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold">Loss Guardrails</h3>
            <p className="text-sm text-textSecondary">
              {isTriggered ? 'Auto-pause triggered' : 'Protecting your wallet 24/7'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {isActive && !isTriggered && (
            <div className="flex items-center gap-2 text-primary">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Active</span>
            </div>
          )}
          <button className="p-2 hover:bg-surface rounded-lg transition-colors">
            <Settings className="w-4 h-4 text-textSecondary" />
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Daily Limit</span>
            <span className={`text-sm font-mono ${getStatusColor(dailyProgress)}`}>
              {currentDailyLoss.toFixed(3)} / {dailyLimit.toFixed(1)} SOL
            </span>
          </div>
          <div className="w-full bg-surface rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${dailyProgress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`h-2 rounded-full ${getProgressColor(dailyProgress)}`}
            />
          </div>
          <div className="flex justify-between text-xs text-textSecondary mt-1">
            <span>0 SOL</span>
            <span>{dailyLimit.toFixed(1)} SOL</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Weekly Limit</span>
            <span className={`text-sm font-mono ${getStatusColor(weeklyProgress)}`}>
              {currentWeeklyLoss.toFixed(3)} / {weeklyLimit.toFixed(1)} SOL
            </span>
          </div>
          <div className="w-full bg-surface rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${weeklyProgress}%` }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
              className={`h-2 rounded-full ${getProgressColor(weeklyProgress)}`}
            />
          </div>
          <div className="flex justify-between text-xs text-textSecondary mt-1">
            <span>0 SOL</span>
            <span>{weeklyLimit.toFixed(1)} SOL</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-border">
          <div className="space-y-2">
            <label className="text-sm font-medium">Daily Limit (SOL)</label>
            <input
              type="range"
              min="0.1"
              max="5"
              step="0.1"
              value={dailyLimit}
              onChange={(e) => setDailyLimit(parseFloat(e.target.value))}
              className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer slider"
            />
            <span className="text-xs text-textSecondary">{dailyLimit.toFixed(1)} SOL</span>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Weekly Limit (SOL)</label>
            <input
              type="range"
              min="0.5"
              max="20"
              step="0.5"
              value={weeklyLimit}
              onChange={(e) => setWeeklyLimit(parseFloat(e.target.value))}
              className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer slider"
            />
            <span className="text-xs text-textSecondary">{weeklyLimit.toFixed(1)} SOL</span>
          </div>
        </div>

        {isTriggered ? (
          <div className="bg-danger/10 border border-danger/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-danger" />
              <span className="text-sm font-medium text-danger">Trading Paused</span>
            </div>
            <p className="text-xs text-textSecondary mb-3">
              Daily loss limit reached. All trading automatically paused.
            </p>
            <div className="flex gap-2">
              <button className="btn-danger text-xs py-2 px-4">
                Override (Risk)
              </button>
              <button className="btn-secondary text-xs py-2 px-4">
                Reset Tomorrow
              </button>
            </div>
          </div>
        ) : (
          <button 
            onClick={onPayment}
            className="w-full btn-primary"
          >
            Upgrade Guardrails - $2/month
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default GuardrailCard;