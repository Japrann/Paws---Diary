'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface WelcomeScreenProps {
  onComplete: (username: string) => void;
}

export default function WelcomeScreen({ onComplete }: WelcomeScreenProps) {
  const [username, setUsername] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      setIsAnimating(true);
      setTimeout(() => {
        onComplete(username.trim());
      }, 800);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-beige-100 to-cream-200 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-md w-full"
      >
        <div className="glass rounded-3xl p-8 shadow-soft text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="mb-8"
          >
            <div className="text-8xl mb-4">🐾</div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-4xl font-bold text-brown-500 mb-3"
          >
            Paws & Diary
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-brown-400 text-lg mb-8"
          >
            A tiny friend waiting to meet you.
          </motion.p>

          <motion.form
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label htmlFor="username" className="block text-brown-500 text-sm font-medium mb-2">
                What should I call you?
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Your name..."
                className="w-full px-4 py-3 rounded-xl border-2 border-beige-300 bg-white/50 focus:border-brown-400 focus:outline-none focus:ring-2 focus:ring-brown-200 transition-all text-brown-500 placeholder-brown-300"
                maxLength={20}
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={!username.trim() || isAnimating}
              className="w-full py-3 px-6 bg-brown-500 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAnimating ? '...' : 'Begin Journey'}
            </motion.button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-8 text-brown-300 text-sm"
          >
            <p>Your new friend is excited to meet you ✨</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
