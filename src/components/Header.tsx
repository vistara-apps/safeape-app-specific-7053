import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Wallet, Shield, TrendingUp } from 'lucide-react';
import { useAccount, useBalance } from 'wagmi';

const Header: React.FC = () => {
  const { address } = useAccount();
  const { data: balance } = useBalance({
    address,
  });

  return (
    <header className="border-b border-border bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">🦍</span>
              </div>
              <h1 className="text-xl font-bold">SafeApe</h1>
            </div>
            
            {balance && (
              <div className="hidden sm:flex items-center gap-2 bg-surfaceElevated px-3 py-1.5 rounded-lg">
                <Wallet className="w-4 h-4 text-textSecondary" />
                <span className="text-sm font-mono">
                  {parseFloat(balance.formatted).toFixed(4)} {balance.symbol}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-primary">
                <Shield className="w-4 h-4" />
                <span>Protected</span>
              </div>
              <div className="flex items-center gap-2 text-accent">
                <TrendingUp className="w-4 h-4" />
                <span>Monitoring</span>
              </div>
            </div>
            
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;