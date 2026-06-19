import { GameState, PetStats, Achievement, DiaryEntry, Accessory, Mood } from './types';

const STORAGE_KEY = 'paws-and-diary-state';

const defaultStats: PetStats = {
  hunger: 50,
  happiness: 50,
  energy: 50,
  friendship: 0,
};

const defaultAchievements: Achievement[] = [
  { id: 'first-feed', name: 'First Feed', description: 'Feed Momo for the first time', unlocked: false },
  { id: 'first-pat', name: 'First Pat', description: 'Pat Momo for the first time', unlocked: false },
  { id: 'first-play', name: 'First Play', description: 'Play with Momo for the first time', unlocked: false },
  { id: 'first-sleep', name: 'First Sleep', description: 'Put Momo to sleep for the first time', unlocked: false },
  { id: 'best-friend', name: 'Best Friend', description: 'Reach 100 friendship', unlocked: false },
  { id: '7-days', name: '7 Days Together', description: 'Visit Momo for 7 days', unlocked: false },
  { id: 'night-visitor', name: 'Night Visitor', description: 'Visit Momo at night', unlocked: false },
  { id: '100-pats', name: '100 Pets', description: 'Pat Momo 100 times', unlocked: false },
  { id: 'play-master', name: 'Play Master', description: 'Play with Momo 50 times', unlocked: false },
  { id: 'feed-master', name: 'Feed Master', description: 'Feed Momo 100 times', unlocked: false },
];

const defaultState: GameState = {
  username: null,
  stats: defaultStats,
  mood: 'happy',
  accessory: null,
  achievements: defaultAchievements,
  diary: [],
  lastLogin: null,
  clickCount: 0,
  totalFeeds: 0,
  totalPats: 0,
  totalPlays: 0,
  totalSleeps: 0,
  daysTogether: 0,
  isOnboarded: false,
  isSleeping: false,
  wakeUpCount: 0,
  isAngry: false,
  angerCooldown: null,
};

export const loadState = (): GameState => {
  if (typeof window === 'undefined') return defaultState;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Convert date strings back to Date objects
      parsed.lastLogin = parsed.lastLogin ? new Date(parsed.lastLogin) : null;
      parsed.diary = parsed.diary.map((entry: DiaryEntry) => ({
        ...entry,
        date: new Date(entry.date),
      }));
      parsed.achievements = parsed.achievements.map((achievement: Achievement) => ({
        ...achievement,
        unlockedAt: achievement.unlockedAt ? new Date(achievement.unlockedAt) : undefined,
      }));
      parsed.angerCooldown = parsed.angerCooldown ? new Date(parsed.angerCooldown) : null;
      
      // Ensure new fields exist for backward compatibility
      if (parsed.isSleeping === undefined) parsed.isSleeping = false;
      if (parsed.wakeUpCount === undefined) parsed.wakeUpCount = 0;
      if (parsed.isAngry === undefined) parsed.isAngry = false;
      if (parsed.angerCooldown === undefined) parsed.angerCooldown = null;
      
      return parsed;
    }
  } catch (error) {
    console.error('Error loading state:', error);
  }
  
  return defaultState;
};

export const saveState = (state: GameState): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Error saving state:', error);
  }
};

export const resetState = (): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error resetting state:', error);
  }
};

export const calculateMood = (stats: PetStats, isAngry: boolean = false): Mood => {
  if (isAngry) return 'angry';
  
  const { hunger, happiness, energy, friendship } = stats;
  
  if (energy < 30) return 'sleepy';
  if (happiness < 20) return 'lonely';
  if (happiness < 30 || hunger < 30) return 'sad';
  if (friendship < 20 && happiness < 50) return 'shy';
  if (friendship > 70 && happiness > 70) return 'excited';
  return 'happy';
};

export const addDiaryEntry = (state: GameState, content: string): GameState => {
  const newEntry: DiaryEntry = {
    id: Date.now().toString(),
    date: new Date(),
    content,
  };
  
  return {
    ...state,
    diary: [newEntry, ...state.diary].slice(0, 50), // Keep only last 50 entries
  };
};

export const checkAchievements = (state: GameState): GameState => {
  const updatedAchievements = state.achievements.map(achievement => {
    if (achievement.unlocked) return achievement;
    
    let unlocked = false;
    
    switch (achievement.id) {
      case 'first-feed':
        unlocked = state.totalFeeds >= 1;
        break;
      case 'first-pat':
        unlocked = state.totalPats >= 1;
        break;
      case 'first-play':
        unlocked = state.totalPlays >= 1;
        break;
      case 'first-sleep':
        unlocked = state.totalSleeps >= 1;
        break;
      case 'best-friend':
        unlocked = state.stats.friendship >= 100;
        break;
      case '7-days':
        unlocked = state.daysTogether >= 7;
        break;
      case 'night-visitor':
        unlocked = new Date().getHours() >= 20 || new Date().getHours() < 6;
        break;
      case '100-pats':
        unlocked = state.totalPats >= 100;
        break;
      case 'play-master':
        unlocked = state.totalPlays >= 50;
        break;
      case 'feed-master':
        unlocked = state.totalFeeds >= 100;
        break;
    }
    
    return unlocked ? { ...achievement, unlocked: true, unlockedAt: new Date() } : achievement;
  });
  
  return { ...state, achievements: updatedAchievements };
};

export const getUnlockedAccessories = (friendship: number): Accessory[] => {
  const accessories: Accessory[] = [];
  
  if (friendship >= 20) accessories.push('hat');
  if (friendship >= 40) accessories.push('glasses');
  if (friendship >= 60) accessories.push('scarf');
  if (friendship >= 100) accessories.push('crown');
  
  return accessories;
};
