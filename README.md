# Dimaag Ghumao 🧠

An illustrated, touch-first trick puzzle game for Android and the web.

## Game screen
- Opens directly into a full-screen puzzle scene
- Wooden frame and lined notebook-paper visual style
- Level title, prompt, hint lightbulb, coins and bottom action controls
- Original SVG cartoon scenes and interactive objects
- Local coins, level completion, and in-progress puzzle state

## Included playable sample puzzles
- Level 322 — Light up all the numbers (tap six buttons)
- Level 378 — Make her younger (remove the 9 candle)
- Level 432 — Help the freezing family (close the window, then add logs)
- Level 521 — Calm the angry fruits (tap each fruit)
- Level 552 — Choose the correct maths answer (40)
- Level 571 — Help the drummer (tap the bird, then a drum)

The level framework is prepared for 2,000 levels, but only these six sample puzzles currently have complete scene art and interaction logic. More level-specific art, puzzles and verified answers must be added before a full 2,000-level release.

## Run locally
```bash
npm install
npm run dev
```

## Production web build
```bash
npm run build
npm run preview
```

## Android test build
The repository includes a GitHub Actions workflow that builds a debug APK and uploads it as a workflow artifact. The debug APK is for installation testing only. A signed release AAB, Play Store assets, privacy policy and final testing are still required before publishing.

## Backend
No Supabase is required for this offline-first build. Coins, completed levels and puzzle interactions are saved on the device. Cloud backup, login and global leaderboards can be added later if needed.
