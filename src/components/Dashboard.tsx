import React from 'react';
import { motion } from 'framer-motion';
import GuardrailCard from './GuardrailCard';
import PositionCard from './PositionCard';
import AlertsCard from './AlertsCard';

interface DashboardProps {
  onPayment: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onPayment }) => {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <div className="lg:col-span-2">
          <GuardrailCard onPayment={onPayment} />
        </div>
        <div>
          <AlertsCard onPayment={onPayment} />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <PositionCard onPayment={onPayment} />
      </motion.div>
    </div>
  );
};

export default Dashboard;