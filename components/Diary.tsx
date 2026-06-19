'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { DiaryEntry } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface DiaryProps {
  entries: DiaryEntry[];
  isOpen: boolean;
  onClose: () => void;
}

export default function Diary({ entries, isOpen, onClose }: DiaryProps) {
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
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl md:max-h-[80vh] glass rounded-3xl shadow-soft z-50 overflow-hidden flex flex-col"
          >
            <div className="p-6 border-b border-beige-200 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-brown-500 flex items-center gap-2">
                <span>📖</span>
                <span>Momo&apos;s Diary</span>
              </h2>
              <button
                onClick={onClose}
                className="text-brown-400 hover:text-brown-500 transition-colors text-2xl"
              >
                ✕
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {entries.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📝</div>
                  <p className="text-brown-400">No diary entries yet. Start interacting with Momo!</p>
                </div>
              ) : (
                entries.map((entry) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-beige-50 rounded-xl p-4 border border-beige-200"
                  >
                    <p className="text-brown-300 text-sm mb-2">{formatDate(entry.date)}</p>
                    <p className="text-brown-500">{entry.content}</p>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
