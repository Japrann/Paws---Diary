'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Achievement } from '@/lib/types';

interface AchievementsProps {
  achievements: Achievement[];
  isOpen: boolean;
  onClose: () => void;
  newlyUnlocked: string | null;
}

export default function Achievements({ achievements, isOpen, onClose, newlyUnlocked }: AchievementsProps) {
  return (
    <>
      <AnimatePresence>
        {newlyUnlocked && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.8 }}
            className="fixed top-4 right-4 z-50 glass rounded-2xl p-6 shadow-glow max-w-sm"
          >
            <div className="flex items-center gap-4">
              <div className="text-5xl">🏆</div>
              <div>
                <p className="text-brown-400 text-sm">Achievement Unlocked!</p>
                <p className="text-brown-500 font-bold text-lg">
                  {achievements.find(a => a.id === newlyUnlocked)?.name}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl md:max-h-[80vh] glass rounded-3xl shadow-soft z-50 overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-beige-200 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-brown-500 flex items-center gap-2">
                  <span>🏆</span>
                  <span>Achievements</span>
                </h2>
                <button
                  onClick={onClose}
                  className="text-brown-400 hover:text-brown-500 transition-colors text-2xl"
                >
                  ✕
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {achievements.map((achievement) => (
                    <motion.div
                      key={achievement.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 }}
                      className={`rounded-xl p-4 border-2 transition-all ${
                        achievement.unlocked
                          ? 'bg-pastel-yellow/30 border-pastel-yellow'
                          : 'bg-beige-50 border-beige-200 opacity-60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">
                          {achievement.unlocked ? '🏆' : '🔒'}
                        </div>
                        <div>
                          <h3 className="font-bold text-brown-500">{achievement.name}</h3>
                          <p className="text-sm text-brown-400">{achievement.description}</p>
                          {achievement.unlockedAt && (
                            <p className="text-xs text-brown-300 mt-1">
                              Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
