export type Stat = 'hunger' | 'happiness' | 'energy' | 'friendship';

export type Mood = 'happy' | 'sleepy' | 'angry' | 'sad' | 'excited' | 'shy' | 'lonely';

export type AccessoryType = 'hat' | 'glasses' | 'scarf' | 'crown';

export type Accessory = AccessoryType | null;

export interface PetStats {
  hunger: number;
  happiness: number;
  energy: number;
  friendship: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: Date;
}

export interface DiaryEntry {
  id: string;
  date: Date;
  content: string;
}

export interface GameState {
  username: string | null;
  stats: PetStats;
  mood: Mood;
  accessory: Accessory;
  achievements: Achievement[];
  diary: DiaryEntry[];
  lastLogin: Date | null;
  clickCount: number;
  totalFeeds: number;
  totalPats: number;
  totalPlays: number;
  totalSleeps: number;
  daysTogether: number;
  isOnboarded: boolean;
  isSleeping: boolean;
  wakeUpCount: number;
  isAngry: boolean;
  angerCooldown: Date | null;
}

export interface Dialogue {
  text: string;
  mood?: Mood;
  friendshipLevel?: 'low' | 'medium' | 'high';
}

export interface EasterEgg {
  clickThreshold: number;
  dialogues: string[];
}
