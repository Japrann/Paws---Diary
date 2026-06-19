'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface DialogueBoxProps {
  dialogue: string;
  username: string | null;
}

export default function DialogueBox({ dialogue, username }: DialogueBoxProps) {
  return (
    <AnimatePresence mode="wait">
      {dialogue && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="glass rounded-2xl p-6 shadow-soft max-w-md mx-auto"
        >
          <div className="flex items-start gap-4">
            <div className="text-4xl">💬</div>
            <div className="flex-1">
              {username && (
                <p className="text-brown-400 text-sm mb-2">
                  Momo to {username}
                </p>
              )}
              <p className="text-brown-500 text-lg font-medium">{dialogue}</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
