'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WelcomeScreen from '@/components/WelcomeScreen';
import Momo from '@/components/Momo';
import StatBar from '@/components/StatBar';
import ActionButtons from '@/components/ActionButtons';
import DialogueBox from '@/components/DialogueBox';
import Diary from '@/components/Diary';
import Achievements from '@/components/Achievements';
import Accessories from '@/components/Accessories';
import VisualEffects from '@/components/VisualEffects';
import { GameState, PetStats, Mood, Accessory } from '@/lib/types';
import { loadState, saveState, calculateMood, addDiaryEntry, checkAchievements, getUnlockedAccessories } from '@/lib/storage';
import { getRandomItem, getTimeOfDay, getDaysBetween } from '@/lib/utils';
import { dialogues, timeBasedGreetings, returnMessages, easterEggs, wakeUpDialogues } from '@/lib/dialogues';

export default function Home() {
  const [state, setState] = useState<GameState | null>(null);
  const [dialogue, setDialogue] = useState('');
  const [showDiary, setShowDiary] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showAccessories, setShowAccessories] = useState(false);
  const [newlyUnlocked, setNewlyUnlocked] = useState<string | null>(null);
  const [heartPositions, setHeartPositions] = useState<Array<{ x: number; y: number }>>([]);
  const [showHearts, setShowHearts] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    const loadedState = loadState();
    setState(loadedState);

    if (loadedState.isOnboarded && loadedState.username) {
      handleWelcomeBack(loadedState);
    }

    // Check for anger cooldown
    if (loadedState.isAngry && loadedState.angerCooldown) {
      const now = new Date();
      if (now > loadedState.angerCooldown) {
        // Calm down automatically
        const newState = {
          ...loadedState,
          isAngry: false,
          angerCooldown: null,
          wakeUpCount: 0,
        };
        setState(newState);
        saveState(newState);
      }
    }
  }, []);

  const handleWelcomeBack = (loadedState: GameState) => {
    setShowIntro(true);
    const timeOfDay = getTimeOfDay();
    const greeting = getRandomItem(timeBasedGreetings[timeOfDay]);
    
    let message = greeting;
    
    if (loadedState.lastLogin) {
      const daysSince = getDaysBetween(new Date(), loadedState.lastLogin);
      if (daysSince > 1) {
        message = getRandomItem(returnMessages);
      }
    }
    
    setDialogue(message);
    
    setTimeout(() => {
      setShowIntro(false);
    }, 3000);
  };

  const handleOnboarding = (username: string) => {
    const newState: GameState = {
      ...loadState(),
      username,
      isOnboarded: true,
      lastLogin: new Date(),
      daysTogether: 1,
    };
    setState(newState);
    saveState(newState);
    
    setDialogue(`Hi ${username} 👋\nI'm Momo.\nI'll be here whenever you need a little company.`);
  };

  const updateState = (updates: Partial<GameState>) => {
    if (!state) return;
    
    const newState = { ...state, ...updates };
    const newMood = calculateMood(newState.stats, newState.isAngry);
    newState.mood = newMood;
    
    const checkedState = checkAchievements(newState);
    
    // Check for newly unlocked achievements
    const newlyUnlockedAchievement = checkedState.achievements.find(
      (a, i) => a.unlocked && !state.achievements[i].unlocked
    );
    
    if (newlyUnlockedAchievement) {
      setNewlyUnlocked(newlyUnlockedAchievement.id);
      setShowConfetti(true);
    }
    
    setState(checkedState);
    saveState(checkedState);
  };

  const generateDialogue = (action: string) => {
    if (!state) return;
    
    const moodDialogues = dialogues.filter(d => !d.mood || d.mood === state.mood);
    const randomDialogue = getRandomItem(moodDialogues);
    setDialogue(randomDialogue.text);
  };

  const handleFeed = () => {
    if (!state || state.isSleeping) return;
    
    const newStats: PetStats = {
      ...state.stats,
      hunger: Math.min(100, state.stats.hunger + 15),
      happiness: Math.min(100, state.stats.happiness + 5),
    };
    
    const diaryEntry = addDiaryEntry(state, `Today ${state.username} fed me. I love food!`);
    
    updateState({
      stats: newStats,
      totalFeeds: state.totalFeeds + 1,
      diary: diaryEntry.diary,
    });
    
    generateDialogue('feed');
  };

  const handlePat = () => {
    if (!state || state.isSleeping) return;
    
    const newStats: PetStats = {
      ...state.stats,
      happiness: Math.min(100, state.stats.happiness + 10),
      friendship: Math.min(100, state.stats.friendship + 2),
    };
    
    // Add heart particles
    const hearts = Array.from({ length: 5 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
    }));
    setHeartPositions(hearts);
    setShowHearts(true);
    setTimeout(() => setShowHearts(false), 1000);
    
    const diaryEntry = addDiaryEntry(state, `${state.username} gave me pets. I feel so loved!`);
    
    updateState({
      stats: newStats,
      totalPats: state.totalPats + 1,
      diary: diaryEntry.diary,
    });
    
    generateDialogue('pat');
  };

  const handlePlay = () => {
    if (!state || state.isSleeping) return;
    
    const newStats: PetStats = {
      ...state.stats,
      happiness: Math.min(100, state.stats.happiness + 15),
      energy: Math.max(0, state.stats.energy - 10),
      friendship: Math.min(100, state.stats.friendship + 5),
    };
    
    const diaryEntry = addDiaryEntry(state, `We played together today! It was so fun!`);
    
    updateState({
      stats: newStats,
      totalPlays: state.totalPlays + 1,
      diary: diaryEntry.diary,
    });
    
    generateDialogue('play');
  };

  const handleSleep = () => {
    if (!state) return;
    
    updateState({
      isSleeping: true,
      wakeUpCount: 0,
      isAngry: false,
    });
    setDialogue('zzz...');
  };

  const handleWakeUp = () => {
    if (!state || !state.isSleeping) return;
    
    const newWakeUpCount = state.wakeUpCount + 1;
    const resistanceThreshold = 3; // Momo resists 3 times before waking up
    
    // Get wake-up dialogue based on count
    const dialogueIndex = Math.min(newWakeUpCount - 1, wakeUpDialogues.length - 1);
    setDialogue(wakeUpDialogues[dialogueIndex]);
    
    if (newWakeUpCount < resistanceThreshold) {
      // Momo resists, stays sleeping, becomes angry
      updateState({
        wakeUpCount: newWakeUpCount,
        isAngry: true,
        angerCooldown: new Date(Date.now() + 60000), // 1 minute cooldown
      });
    } else {
      // Momo finally wakes up
      const newStats: PetStats = {
        ...state.stats,
        energy: Math.min(100, state.stats.energy + 30),
        happiness: Math.max(0, state.stats.happiness - 5),
      };
      
      const diaryEntry = addDiaryEntry(state, `${state.username} woke me up. I'm not happy about this...`);
      
      updateState({
        stats: newStats,
        isSleeping: false,
        wakeUpCount: 0,
        isAngry: true,
        angerCooldown: new Date(Date.now() + 60000), // 1 minute cooldown
        totalSleeps: state.totalSleeps + 1,
        diary: diaryEntry.diary,
      });
    }
  };

  const handleMomoClick = () => {
    if (!state) return;
    
    const newClickCount = clickCount + 1;
    setClickCount(newClickCount);
    
    // Check for easter eggs
    const easterEgg = easterEggs.find(e => newClickCount === e.clickThreshold);
    if (easterEgg) {
      setDialogue(getRandomItem(easterEgg.dialogues));
    } else if (newClickCount % 20 === 0 && newClickCount > 0) {
      setDialogue('you really like clicking me, huh?');
    }
    
    updateState({ clickCount: newClickCount });
  };

  const handleAccessorySelect = (accessory: Accessory) => {
    if (!state) return;
    
    updateState({ accessory });
    setShowAccessories(false);
  };

  const handleConfettiComplete = () => {
    setShowConfetti(false);
    setNewlyUnlocked(null);
  };

  if (!state) {
    return <div className="min-h-screen bg-cream-50 flex items-center justify-center">Loading...</div>;
  }

  if (!state.isOnboarded) {
    return <WelcomeScreen onComplete={handleOnboarding} />;
  }

  const unlockedAccessories = getUnlockedAccessories(state.stats.friendship);

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-beige-100 to-cream-200 flex flex-col">
      <VisualEffects
        showHearts={showHearts}
        heartPositions={heartPositions}
        showConfetti={showConfetti}
        onConfettiComplete={handleConfettiComplete}
      />
      
      <Achievements
        achievements={state.achievements}
        isOpen={showAchievements}
        onClose={() => setShowAchievements(false)}
        newlyUnlocked={newlyUnlocked}
      />
      
      <Diary
        entries={state.diary}
        isOpen={showDiary}
        onClose={() => setShowDiary(false)}
      />
      
      <Accessories
        currentAccessory={state.accessory}
        unlockedAccessories={unlockedAccessories}
        isOpen={showAccessories}
        onClose={() => setShowAccessories(false)}
        onSelect={handleAccessorySelect}
      />
      
      {/* Main content area - scrollable */}
      <main className="flex-1 overflow-y-auto px-4 py-6 pb-40">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-6"
        >
          <div>
            <h1 className="text-2xl font-bold text-brown-500">Paws & Diary</h1>
            <p className="text-brown-400 text-sm">Day {state.daysTogether} together</p>
          </div>
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowDiary(true)}
              className="glass rounded-xl p-3 text-2xl"
              title="Diary"
            >
              📖
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAchievements(true)}
              className="glass rounded-xl p-3 text-2xl"
              title="Achievements"
            >
              🏆
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAccessories(true)}
              className="glass rounded-xl p-3 text-2xl"
              title="Accessories"
            >
              👗
            </motion.button>
          </div>
        </motion.div>

        {/* Momo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-6"
        >
          <Momo
            mood={state.mood}
            accessory={state.accessory}
            isSleeping={state.isSleeping}
            isAngry={state.isAngry}
            onClick={handleMomoClick}
          />
        </motion.div>

        {/* Dialogue */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <DialogueBox dialogue={dialogue} username={state.username} />
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-2xl p-5 shadow-soft mb-6"
        >
          <h2 className="text-lg font-bold text-brown-500 mb-4">Momo&apos;s Stats</h2>
          <div className="grid grid-cols-2 gap-4">
            <StatBar
              label="Hunger"
              value={state.stats.hunger}
              icon="🍖"
              color="bg-orange-400"
            />
            <StatBar
              label="Happiness"
              value={state.stats.happiness}
              icon="😊"
              color="bg-pink-400"
            />
            <StatBar
              label="Energy"
              value={state.stats.energy}
              icon="⚡"
              color="bg-yellow-400"
            />
            <StatBar
              label="Friendship"
              value={state.stats.friendship}
              icon="💕"
              color="bg-purple-400"
            />
          </div>
        </motion.div>

        {/* Mood indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mb-24"
        >
          <p className="text-brown-400 text-sm">
            Mood: <span className="font-medium text-brown-500 capitalize">{state.mood}</span>
          </p>
        </motion.div>
      </main>

      {/* Fixed bottom action buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-cream-100 via-cream-100 to-transparent pt-6 pb-6 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <ActionButtons
            onFeed={handleFeed}
            onPat={handlePat}
            onPlay={handlePlay}
            onSleep={handleSleep}
            onWakeUp={handleWakeUp}
            isSleeping={state.isSleeping}
          />
        </motion.div>
      </div>
    </div>
  );
}
