# Dimaag Ghumao 🧠

An offline-first Hindi brain-puzzle game. The starter build uses React + Vite and stores coins and level progress on the player's device.

## Current starter build
- Game title: Dimaag Ghumao
- Supplied puzzle: Level 14 of 2,000
- Starting coins: 170
- Device-local progress using `localStorage`
- No login or Supabase dependency
- Mobile-first layout prepared for a future Android wrapper with Capacitor

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Android wrapper (later build step)
```bash
npm install
npx cap add android
npm run build
npx cap sync android
npx cap open android
```

Android signing and Play Store release setup will be added after gameplay and level content are ready.

## Content status
The uploaded source file contains the Level 14 riddle only. The app structure can support 2,000 levels, but missing levels have not been invented or filled with placeholder questions.
