'use client';

import { motion } from 'framer-motion';

interface StatBarProps {
  label: string;
  value: number;
  icon: string;
  color: string;
}

export default function StatBar({ label, value, icon, color }: StatBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="flex items-center gap-2 text-brown-500 font-medium">
          <span>{icon}</span>
          <span>{label}</span>
        </span>
        <span className="text-brown-400">{Math.round(value)}%</span>
      </div>
      <div className="h-3 bg-beige-200 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
    </div>
  );
}
