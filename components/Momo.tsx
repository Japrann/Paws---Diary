'use client';

import { motion } from 'framer-motion';
import { Mood, Accessory } from '@/lib/types';

interface MomoProps {
  mood: Mood;
  accessory: Accessory;
  onClick: () => void;
  isSleeping: boolean;
  isAngry: boolean;
}

export default function Momo({ mood, accessory, onClick, isSleeping, isAngry }: MomoProps) {
  const getMomoExpression = () => {
    if (isSleeping) return '😴';
    if (isAngry) return '😤';
    switch (mood) {
      case 'happy':
        return '🥰';
      case 'sleepy':
        return '😪';
      case 'angry':
        return '😤';
      case 'sad':
        return '😢';
      case 'excited':
        return '🤩';
      case 'shy':
        return '🥺';
      case 'lonely':
        return '😔';
      default:
        return '🥰';
    }
  };

  const getAccessoryEmoji = () => {
    switch (accessory) {
      case 'hat':
        return '🎩';
      case 'glasses':
        return '👓';
      case 'scarf':
        return '🧣';
      case 'crown':
        return '👑';
      default:
        return '';
    }
  };

  return (
    <motion.div
      className="relative cursor-pointer select-none"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        animate={{
          y: isSleeping ? 0 : [0, -10, 0],
          rotate: isSleeping ? 0 : [0, -2, 2, 0],
        }}
        transition={{
          y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="relative"
      >
        {/* Glow effect */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-pastel-pink rounded-full blur-3xl -z-10"
          style={{ width: '200px', height: '200px', left: '-50px', top: '-50px' }}
        />

        {/* Accessory */}
        {accessory && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-4xl z-10"
          >
            {getAccessoryEmoji()}
          </motion.div>
        )}

        {/* Main Momo */}
        <div className="text-8xl relative">
          {getMomoExpression()}
        </div>

        {/* Blinking animation overlay */}
        {!isSleeping && (
          <motion.div
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 4, repeat: Infinity, repeatDelay: 2 }}
            className="absolute inset-0 text-8xl"
          >
            😊
          </motion.div>
        )}
      </motion.div>

      {/* Floating particles */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          opacity: [0, 1, 0],
        }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        className="absolute -top-4 -left-4 text-2xl"
      >
        ✨
      </motion.div>

      <motion.div
        animate={{
          y: [0, -15, 0],
          opacity: [0, 1, 0],
        }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
        className="absolute -top-2 -right-4 text-xl"
      >
        ✨
      </motion.div>

      <motion.div
        animate={{
          y: [0, -18, 0],
          opacity: [0, 1, 0],
        }}
        transition={{ duration: 2.2, repeat: Infinity, delay: 1.5 }}
        className="absolute -bottom-4 left-8 text-lg"
      >
        ✨
      </motion.div>
    </motion.div>
  );
}
