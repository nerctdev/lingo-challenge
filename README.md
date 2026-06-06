# 🌍 Lingo Challenge

Interactive language learning word game built with vanilla JavaScript and Vite.

## How It Works

1. **Pick a language** — Spanish, French, German, Japanese, or Italian
2. **Translate words** — See an English word, choose the correct translation from 4 options
3. **Race the clock** — 30 seconds per question, score time bonuses for speed
4. **Build streaks** — Consecutive correct answers multiply the fun
5. **Review stats** — See your score, accuracy, and best streak

## Features

- **200+ word vocabulary** across 5 languages
- **Timed mode** with 30s countdown per question
- **Streak counter** with 🔥 fire animation
- **Color feedback** — green flash for correct, red shake for wrong
- **Sound effects** via Web Audio API (correct/wrong/tick/complete)
- **Confetti particles** bursting on correct answers
- **Card-flip transitions** between questions
- **Gradient themes** that shift per language (Spanish sunset, French blue, German gold, Japanese crimson, Italian green)
- **Mobile-first responsive** design with 44px touch targets and `clamp()` typography
- **Session stats** with performance rating

## Quick Start

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
lingo-challenge/
├── index.html     # App shell with 3 screens
├── style.css      # Mobile-first responsive styles
├── app.js         # Game logic, vocabulary, audio, confetti
├── package.json   # Vite dev server config
├── meta.json      # Project metadata
└── README.md      # This file
```

## License

MIT

---

Built by [nerct.dev](https://nerct.dev)
