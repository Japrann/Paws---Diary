'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Accessory, AccessoryType } from '@/lib/types';

interface AccessoriesProps {
  currentAccessory: Accessory;
  unlockedAccessories: Accessory[];
  isOpen: boolean;
  onClose: () => void;
  onSelect: (accessory: Accessory) => void;
}

const accessoryInfo: Record<AccessoryType | 'none', { emoji: string; name: string; description: string; friendshipRequired: number }> = {
  hat: { emoji: '🎩', name: 'Top Hat', description: 'A classy hat for a classy pet', friendshipRequired: 20 },
  glasses: { emoji: '👓', name: 'Glasses', description: 'Smart and sophisticated', friendshipRequired: 40 },
  scarf: { emoji: '🧣', name: 'Scarf', description: 'Cozy and warm', friendshipRequired: 60 },
  crown: { emoji: '👑', name: 'Crown', description: 'Royal treatment', friendshipRequired: 100 },
  none: { emoji: '', name: 'None', description: 'No accessory', friendshipRequired: 0 },
};

export default function Accessories({ currentAccessory, unlockedAccessories, isOpen, onClose, onSelect }: AccessoriesProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-md glass rounded-3xl shadow-soft z-50 overflow-hidden flex flex-col"
          >
            <div className="p-6 border-b border-beige-200 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-brown-500 flex items-center gap-2">
                <span>👗</span>
                <span>Accessories</span>
              </h2>
              <button
                onClick={onClose}
                className="text-brown-400 hover:text-brown-500 transition-colors text-2xl"
              >
                ✕
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {Object.entries(accessoryInfo).map(([key, info]) => {
                if (key === 'none') return null;
                const isUnlocked = unlockedAccessories.includes(key as Accessory);
                const isSelected = currentAccessory === key;
                
                return (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`rounded-xl p-4 border-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-pastel-pink/30 border-pastel-pink'
                        : isUnlocked
                        ? 'bg-beige-50 border-beige-200 hover:border-brown-300'
                        : 'bg-beige-50 border-beige-200 opacity-50 cursor-not-allowed'
                    }`}
                    onClick={() => isUnlocked && onSelect(key as Accessory)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{info.emoji}</div>
                      <div className="flex-1">
                        <h3 className="font-bold text-brown-500">{info.name}</h3>
                        <p className="text-sm text-brown-400">{info.description}</p>
                        {!isUnlocked && (
                          <p className="text-xs text-brown-300 mt-1">
                            Requires {info.friendshipRequired} friendship
                          </p>
                        )}
                      </div>
                      {isSelected && (
                        <div className="text-2xl">✓</div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`rounded-xl p-4 border-2 transition-all cursor-pointer ${
                  currentAccessory === null
                    ? 'bg-pastel-pink/30 border-pastel-pink'
                    : 'bg-beige-50 border-beige-200 hover:border-brown-300'
                }`}
                onClick={() => onSelect(null)}
              >
                <div className="flex items-center gap-4">
                  <div className="text-4xl">🚫</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-brown-500">No Accessory</h3>
                    <p className="text-sm text-brown-400">Remove all accessories</p>
                  </div>
                  {currentAccessory === null && (
                    <div className="text-2xl">✓</div>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
