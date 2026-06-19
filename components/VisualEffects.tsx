'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface HeartProps {
  x: number;
  y: number;
}

function Heart({ x, y }: HeartProps) {
  return (
    <motion.div
      initial={{ opacity: 1, y: 0, scale: 1 }}
      animate={{ opacity: 0, y: -100, scale: 1.5 }}
      transition={{ duration: 1 }}
      className="fixed text-3xl pointer-events-none"
      style={{ left: x, top: y }}
    >
      ❤️
    </motion.div>
  );
}

interface ConfettiProps {
  x: number;
  y: number;
  color: string;
}

function Confetti({ x, y, color }: ConfettiProps) {
  const rotation = Math.random() * 360;
  return (
    <motion.div
      initial={{ opacity: 1, y: 0, rotate: rotation, scale: 1 }}
      animate={{ opacity: 0, y: 200, rotate: rotation + 360, scale: 0 }}
      transition={{ duration: 2, ease: 'easeOut' }}
      className="fixed w-3 h-3 pointer-events-none"
      style={{ left: x, top: y, backgroundColor: color }}
    />
  );
}

interface VisualEffectsProps {
  showHearts: boolean;
  heartPositions: Array<{ x: number; y: number }>;
  showConfetti: boolean;
  onConfettiComplete: () => void;
}

export default function VisualEffects({ showHearts, heartPositions, showConfetti, onConfettiComplete }: VisualEffectsProps) {
  const [confettiPieces, setConfettiPieces] = useState<Array<{ x: number; y: number; color: string }>>([]);

  useEffect(() => {
    if (showConfetti) {
      const colors = ['#FFB5C5', '#B5D8FF', '#B5FFD8', '#FFFEB5', '#E0B5FF'];
      const pieces = Array.from({ length: 50 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
      setConfettiPieces(pieces);
      
      const timer = setTimeout(() => {
        onConfettiComplete();
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, [showConfetti, onConfettiComplete]);

  return (
    <>
      <AnimatePresence>
        {showHearts && heartPositions.map((pos, i) => (
          <Heart key={i} x={pos.x} y={pos.y} />
        ))}
      </AnimatePresence>
      
      <AnimatePresence>
        {showConfetti && confettiPieces.map((piece, i) => (
          <Confetti key={i} x={piece.x} y={piece.y} color={piece.color} />
        ))}
      </AnimatePresence>
    </>
  );
}
