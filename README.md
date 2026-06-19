# Paws & Diary 🐾

A cute, interactive virtual pet web application designed to create emotional attachment between you and a digital companion named "Momo".

## Features

### Core Gameplay
- **Animated Pet**: Momo with idle animations, floating effects, and mood-based expressions
- **Pet Stats**: Hunger, Happiness, Energy, and Friendship with animated progress bars
- **User Actions**: Feed, Pat, Play, and Sleep with unique animations and dialogues
- **Mood System**: Pet mood changes based on stats (Happy, Sleepy, Sad, Excited)

### Dialogue System
- **150+ Randomized Dialogues**: Context-aware cute dialogues based on mood, friendship level, and time of day
- **Time-Based Greetings**: Different messages for morning, afternoon, and night
- **Return Messages**: Special dialogues when returning after several days

### Progression Systems
- **Diary System**: Auto-generated diary entries based on interactions
- **Achievement System**: 10 unlockable achievements with notification animations
- **Accessories**: Unlockable cosmetic items (Hat, Glasses, Scarf, Crown) based on friendship
- **Daily Login Rewards**: Track days together with your pet

### Secret Features
- **Easter Eggs**: 20+ hidden interactions triggered by clicking Momo multiple times
- **Visual Effects**: Heart particles, confetti on achievements, floating particles, and soft glow effects

### Technical Features
- **LocalStorage Persistence**: All progress saved locally
- **Responsive Design**: Works perfectly on desktop and mobile
- **Smooth Animations**: Built with Framer Motion for premium feel
- **Modern UI**: Apple-quality design with glassmorphism and soft shadows

## Tech Stack

- **Next.js 15** with App Router
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **LocalStorage** for persistence

## Installation

1. Install Node.js (if not already installed)

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Building for Production

```bash
npm run build
npm start
```

## Game Mechanics

### Stats
- **Hunger**: Decreases over time, increased by feeding
- **Happiness**: Decreases over time, increased by patting and playing
- **Energy**: Decreases with activity, restored by sleeping
- **Friendship**: Increases with all positive interactions

### Mood System
- **Happy**: Default mood when stats are balanced
- **Sleepy**: Triggered when energy is low
- **Sad**: Triggered when happiness or hunger is low
- **Excited**: Triggered when friendship and happiness are high

### Accessories Unlock Requirements
- **Hat**: 20 friendship
- **Glasses**: 40 friendship
- **Scarf**: 60 friendship
- **Crown**: 100 friendship

### Achievements
- First Feed, First Pat, First Play, First Sleep
- Best Friend (100 friendship)
- 7 Days Together
- Night Visitor (visit at night)
- 100 Pets
- Play Master (50 plays)
- Feed Master (100 feeds)

## Easter Eggs

Click Momo multiple times to unlock secret dialogues:
- 20 clicks: "hey what are you doing"
- 50 clicks: "okay this is getting suspicious"
- 100 clicks: "fine, we're best friends now"
- And many more!

## Design Philosophy

Paws & Diary is designed to feel:
- **Cozy**: Warm colors and soft animations
- **Cute**: Adorable pet and wholesome interactions
- **Modern**: Premium UI with smooth transitions
- **Emotional**: Creates attachment through consistent interaction

The goal is to make users smile, keep interacting, and feel genuinely attached to their virtual pet.

## License

This project is open source and available for personal use.
