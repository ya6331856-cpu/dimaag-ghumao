# Dimaag Ghumao 🧠

A mobile-first Hindi puzzle game designed as an offline-first Android app.

## Included in this starter
- Home screen, current puzzle screen, level map and settings
- Supplied Level 14 riddle (🛺)
- Starting state from the supplied game file: Level 14 and 170 coins
- Local progress and coin saving on the device
- Optional generated sound effects and small UI animations
- PWA manifest and service-worker shell caching
- Capacitor configuration for a later Android wrapper
- GitHub Actions production build check on pushes to `main`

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

## Android build (next release stage)
```bash
npx cap add android
npm run build
npx cap sync android
npx cap open android
```

Android signing, app bundle generation and Play Store release configuration are not included yet.

## Puzzle content status
The uploaded source contains the Level 14 riddle only. The level map is sized for 2,000 levels, but the other puzzle texts and verified answers still need to be added. Earlier levels are represented as completed to match the supplied Level 14 starting point; their original question text was not present in the upload.

## Backend
Supabase is not used in this version. Coins and progress are stored locally on the device. Cloud backup, accounts and online leaderboards can be considered later.
