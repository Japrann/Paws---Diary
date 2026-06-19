'use client';

import { motion } from 'framer-motion';

interface ActionButtonsProps {
  onFeed: () => void;
  onPat: () => void;
  onPlay: () => void;
  onSleep: () => void;
  onWakeUp: () => void;
  isSleeping: boolean;
}

export default function ActionButtons({ onFeed, onPat, onPlay, onSleep, onWakeUp, isSleeping }: ActionButtonsProps) {
  if (isSleeping) {
    return (
      <div className="grid grid-cols-2 gap-4">
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onWakeUp}
          className="glass rounded-2xl p-6 flex flex-col items-center gap-3 transition-all bg-purple-100 hover:bg-purple-200 cursor-pointer"
        >
          <span className="text-4xl">⏰</span>
          <span className="text-base font-bold text-brown-500">Wake Up</span>
        </motion.button>
      </div>
    );
  }

  const buttons = [
    { icon: '🍖', label: 'Feed', action: onFeed, color: 'bg-orange-100 hover:bg-orange-200' },
    { icon: '🤲', label: 'Pat', action: onPat, color: 'bg-pink-100 hover:bg-pink-200' },
    { icon: '🎾', label: 'Play', action: onPlay, color: 'bg-blue-100 hover:bg-blue-200' },
    { icon: '😴', label: 'Sleep', action: onSleep, color: 'bg-purple-100 hover:bg-purple-200' },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {buttons.map((button, index) => (
        <motion.button
          key={button.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={button.action}
          className={`glass rounded-2xl p-6 flex flex-col items-center gap-3 transition-all ${button.color} cursor-pointer`}
        >
          <span className="text-4xl">{button.icon}</span>
          <span className="text-base font-bold text-brown-500">{button.label}</span>
        </motion.button>
      ))}
    </div>
  );
}
