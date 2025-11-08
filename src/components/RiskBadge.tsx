import React from 'react';
import { Shield, AlertTriangle, XCircle } from 'lucide-react';

interface RiskBadgeProps {
  level: 'safe' | 'caution' | 'danger';
  size?: 'sm' | 'md';
}

const RiskBadge: React.FC<RiskBadgeProps> = ({ level, size = 'sm' }) => {
  const configs = {
    safe: {
      icon: Shield,
      color: 'text-primary',
      bg: 'bg-primary/20',
      label: 'Safe'
    },
    caution: {
      icon: AlertTriangle,
      color: 'text-warning',
      bg: 'bg-warning/20',
      label: 'Caution'
    },
    danger: {
      icon: XCircle,
      color: 'text-danger',
      bg: 'bg-danger/20',
      label: 'Danger'
    }
  };

  const config = configs[level];
  const Icon = config.icon;
  const sizeClasses = size === 'sm' ? 'px-2 py-1 text-xs' : 'px-3 py-1.5 text-sm';
  const iconSize = size === 'sm' ? 'w-3 h-3' : 'w-4 h-4';

  return (
    <div className={`inline-flex items-center gap-1 rounded-full ${config.bg} ${sizeClasses}`}>
      <Icon className={`${iconSize} ${config.color}`} />
      <span className={`font-medium ${config.color}`}>{config.label}</span>
    </div>
  );
};

export default RiskBadge;