'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Mood } from '@/lib/types';

interface MochiProps {
  mood: Mood;
  isSleeping: boolean;
  isAngry: boolean;
  onClick: () => void;
  onPat?: () => void;
}

export default function Mochi({ mood, isSleeping, isAngry, onClick, onPat }: MochiProps) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [isLookingAround, setIsLookingAround] = useState(false);
  const [isYawning, setIsYawning] = useState(false);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });

  // Random blinking
  useEffect(() => {
    if (isSleeping) return;
    
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 3000 + Math.random() * 2000);

    return () => clearInterval(blinkInterval);
  }, [isSleeping]);

  // Random looking around
  useEffect(() => {
    if (isSleeping || isAngry) return;
    
    const lookInterval = setInterval(() => {
      setIsLookingAround(true);
      const directions = [
        { x: -3, y: 0 },
        { x: 3, y: 0 },
        { x: 0, y: -2 },
        { x: 0, y: 2 },
      ];
      setEyeOffset(directions[Math.floor(Math.random() * directions.length)]);
      
      setTimeout(() => {
        setIsLookingAround(false);
        setEyeOffset({ x: 0, y: 0 });
      }, 500);
    }, 5000 + Math.random() * 3000);

    return () => clearInterval(lookInterval);
  }, [isSleeping, isAngry]);

  // Yawning when sleepy
  useEffect(() => {
    if (mood !== 'sleepy' || isSleeping) return;
    
    const yawnInterval = setInterval(() => {
      setIsYawning(true);
      setTimeout(() => setIsYawning(false), 1000);
    }, 8000 + Math.random() * 4000);

    return () => clearInterval(yawnInterval);
  }, [mood, isSleeping]);

  const getEyePath = () => {
    if (isSleeping) {
      return 'M 35 45 Q 50 50 65 45'; // Closed eyes
    }
    
    if (isBlinking) {
      return 'M 35 45 Q 50 50 65 45'; // Blinking
    }

    switch (mood) {
      case 'happy':
        return 'M 32 45 Q 42 38 50 45 Q 58 38 68 45'; // Happy curved eyes
      case 'angry':
        return 'M 32 40 Q 50 50 68 40'; // Angry slanted eyes
      case 'sad':
        return 'M 32 50 Q 50 40 68 50'; // Sad droopy eyes
      case 'excited':
        return 'M 30 42 Q 42 32 50 42 Q 58 32 70 42'; // Excited wide eyes
      case 'shy':
        return 'M 35 46 Q 42 44 50 46 Q 58 44 65 46'; // Shy small eyes
      case 'lonely':
        return 'M 34 47 Q 50 43 66 47'; // Lonely flat eyes
      default:
        return 'M 34 45 Q 42 41 50 45 Q 58 41 66 45'; // Default
    }
  };

  const getMouthPath = () => {
    if (isYawning) {
      return 'M 38 62 Q 50 78 62 62'; // Yawning
    }

    if (isSleeping) {
      return 'M 45 66 Q 50 68 55 66'; // Small sleeping mouth
    }

    switch (mood) {
      case 'happy':
        return 'M 38 64 Q 50 74 62 64'; // Happy smile
      case 'angry':
        return 'M 40 70 Q 50 62 60 70'; // Angry frown
      case 'sad':
        return 'M 40 70 Q 50 64 60 70'; // Sad frown
      case 'excited':
        return 'M 35 60 Q 50 78 65 60'; // Excited big smile
      case 'shy':
        return 'M 44 66 Q 50 69 56 66'; // Shy small mouth
      case 'lonely':
        return 'M 40 68 Q 50 66 60 68'; // Lonely flat mouth
      default:
        return 'M 40 67 Q 50 71 60 67'; // Default
    }
  };

  const getCheekColor = () => {
    if (isSleeping) return '#FFB5C540';
    switch (mood) {
      case 'happy':
      case 'excited':
        return '#FFB5C5';
      case 'shy':
        return '#FFB5C5';
      case 'angry':
        return '#FF6B6B60';
      default:
        return '#FFB5C540';
    }
  };

  const getPupilOffset = () => {
    if (isSleeping || isBlinking) return { x: 0, y: 0 };
    
    switch (mood) {
      case 'excited':
        return { x: 0, y: -2 };
      case 'shy':
        return { x: -1, y: 1 };
      case 'angry':
        return { x: 0, y: 1 };
      default:
        return { x: 0, y: 0 };
    }
  };

  const getEyebrowPath = () => {
    if (isSleeping) return '';
    
    switch (mood) {
      case 'happy':
        return 'M 30 38 Q 50 32 70 38';
      case 'angry':
        return 'M 30 35 Q 50 38 70 35';
      case 'sad':
        return 'M 30 38 Q 50 42 70 38';
      case 'excited':
        return 'M 28 35 Q 50 28 72 35';
      case 'shy':
        return 'M 35 40 Q 50 38 65 40';
      case 'lonely':
        return 'M 32 39 Q 50 41 68 39';
      default:
        return 'M 32 38 Q 50 35 68 38';
    }
  };

  const getBodyAnimation = () => {
    if (isSleeping) {
      return {
        y: [0, 3, 0],
        scale: [1, 1.02, 1],
      };
    }
    
    if (isAngry) {
      return {
        rotate: [0, -2, 2, 0],
        scale: [1, 1.05, 1],
      };
    }

    switch (mood) {
      case 'excited':
        return {
          y: [0, -8, 0],
          scale: [1, 1.05, 1],
        };
      case 'happy':
        return {
          y: [0, -5, 0],
        };
      case 'sad':
      case 'lonely':
        return {
          y: [0, 2, 0],
        };
      default:
        return {
          y: [0, -3, 0],
        };
    }
  };

  return (
    <div className="relative cursor-pointer select-none" onClick={onClick}>
      <motion.div
        animate={getBodyAnimation()}
        transition={{
          duration: isSleeping ? 3 : isAngry ? 0.5 : 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative"
      >
        {/* Main body - soft blob shape */}
        <svg width="200" height="200" viewBox="0 0 100 100" className="drop-shadow-lg w-48 h-48 md:w-64 md:h-64">
          {/* Body */}
          <motion.path
            d="M 50 12 
               C 28 12 12 28 12 50 
               C 12 72 28 88 50 88 
               C 72 88 88 72 88 50 
               C 88 28 72 12 50 12 Z"
            fill="#FFFFFF"
            stroke="#E8E8E8"
            strokeWidth="2"
            animate={{
              d: isAngry 
                ? [
                    'M 50 12 C 28 12 12 28 12 50 C 12 72 28 88 50 88 C 72 88 88 72 88 50 C 88 28 72 12 50 12 Z',
                    'M 50 11 C 27 11 11 27 11 50 C 11 73 27 89 50 89 C 73 89 89 73 89 50 C 89 27 73 11 50 11 Z',
                    'M 50 12 C 28 12 12 28 12 50 C 12 72 28 88 50 88 C 72 88 88 72 88 50 C 88 28 72 12 50 12 Z',
                  ]
                : undefined,
            }}
            transition={{ duration: 0.5, repeat: isAngry ? Infinity : 0 }}
          />

          {/* Eyebrows */}
          {!isSleeping && !isBlinking && getEyebrowPath() && (
            <motion.path
              d={getEyebrowPath()}
              stroke="#333333"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              opacity="0.7"
            />
          )}

          {/* Cheeks */}
          <motion.ellipse
            cx="28"
            cy="56"
            rx="10"
            ry="6"
            fill={getCheekColor()}
            animate={{
              opacity: mood === 'happy' || mood === 'excited' || mood === 'shy' ? [0.4, 0.7, 0.4] : 0.4,
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.ellipse
            cx="72"
            cy="56"
            rx="10"
            ry="6"
            fill={getCheekColor()}
            animate={{
              opacity: mood === 'happy' || mood === 'excited' || mood === 'shy' ? [0.4, 0.7, 0.4] : 0.4,
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />

          {/* Eyes */}
          <motion.g
            animate={{
              x: eyeOffset.x,
              y: eyeOffset.y,
            }}
            transition={{ duration: 0.3 }}
          >
            {/* Left eye */}
            <g>
              <motion.path
                d={getEyePath()}
                stroke="#333333"
                strokeWidth="3.5"
                fill="none"
                strokeLinecap="round"
                animate={{
                  strokeWidth: isBlinking ? 2.5 : 3.5,
                }}
              />
              {/* Pupil */}
              {!isSleeping && !isBlinking && (
                <motion.circle
                  cx="50"
                  cy="45"
                  r="4"
                  fill="#333333"
                  animate={{
                    cx: 50 + getPupilOffset().x,
                    cy: 45 + getPupilOffset().y,
                  }}
                />
              )}
            </g>
            
            {/* Right eye */}
            <g>
              <motion.path
                d={getEyePath().replace('M 32', 'M 68').replace('68 45', '32 45').replace('68 40', '32 40').replace('68 50', '32 50').replace('68 42', '32 42').replace('68 70', '32 70').replace('70 42', '30 42').replace('66 47', '34 47')}
                stroke="#333333"
                strokeWidth="3.5"
                fill="none"
                strokeLinecap="round"
                animate={{
                  strokeWidth: isBlinking ? 2.5 : 3.5,
                }}
              />
              {/* Pupil */}
              {!isSleeping && !isBlinking && (
                <motion.circle
                  cx="50"
                  cy="45"
                  r="4"
                  fill="#333333"
                  animate={{
                    cx: 50 + getPupilOffset().x,
                    cy: 45 + getPupilOffset().y,
                  }}
                />
              )}
            </g>
          </motion.g>

          {/* Mouth */}
          <motion.path
            d={getMouthPath()}
            stroke="#333333"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            animate={{
              d: isYawning 
                ? [
                    getMouthPath(),
                    'M 38 62 Q 50 78 62 62',
                    getMouthPath(),
                  ]
                : undefined,
            }}
            transition={{ duration: 1, repeat: isYawning ? Infinity : 0 }}
          />

          {/* Angry stress symbol */}
          <AnimatePresence>
            {isAngry && (
              <motion.g
                initial={{ opacity: 0, scale: 0, rotate: -180 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0, rotate: 180 }}
                transition={{ duration: 0.3 }}
              >
                <text x="75" y="18" fontSize="14" fill="#FF6B6B" fontWeight="bold">
                  💢
                </text>
              </motion.g>
            )}
          </AnimatePresence>
        </svg>
      </motion.div>

      {/* ZZZ particles when sleeping */}
      <AnimatePresence>
        {isSleeping && (
          <>
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 0, x: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  y: [0, -30 - i * 15, -60 - i * 30],
                  x: [0, 10 + i * 5, 20 + i * 10],
                }}
                transition={{
                  duration: 2 + i * 0.5,
                  repeat: Infinity,
                  delay: i * 0.7,
                  ease: 'easeOut',
                }}
                className="absolute text-2xl font-bold text-brown-400"
                style={{ right: '20px', top: '30px' }}
              >
                Z
              </motion.div>
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Glow effect */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 bg-pastel-pink rounded-full blur-3xl -z-10"
        style={{ width: '200px', height: '200px', left: '-50px', top: '-50px' }}
      />

      {/* Floating particles */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          opacity: [0, 1, 0],
        }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        className="absolute -top-4 -left-4 text-xl"
      >
        ✨
      </motion.div>

      <motion.div
        animate={{
          y: [0, -15, 0],
          opacity: [0, 1, 0],
        }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
        className="absolute -top-2 -right-4 text-lg"
      >
        ✨
      </motion.div>
    </div>
  );
}
