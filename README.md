# Velocity — Typing Speed Test

A modern typing speed test platform built with React and Vite.

## Features

- **4 Test Modes** — Time, Words, Quote, Code
- **Live Stats** — Real-time WPM, accuracy, and timer while you type
- **Grading System** — Get a grade (S / A+ / A / B+ / B / C+ / C / D) after each test
- **Speed Chart** — See how your WPM changed throughout the test
- **Keyboard Heatmap** — Visual breakdown of per-key accuracy
- **Performance Analysis** — Personalized tips based on your weak areas
- **Stats Page** — Track your progress over multiple tests
- **Settings** — Font size, live WPM toggle, theme selection, and more
- **Tab to Restart** — Press Tab anytime to reset the test

---

## Setup & Run

### Requirements

- **Node.js v18 or newer** — Download from [nodejs.org](https://nodejs.org)

### Steps

1. Extract the zip file anywhere on your computer

2. Open **VS Code**, then go to **File → Open Folder** and select the `velocity-typing` folder

3. Open the terminal in VS Code:
   - `Terminal → New Terminal` or press `` Ctrl + ` ``

4. Install dependencies:
   ```bash
   npm install
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Open your browser and go to: `http://localhost:5173`

---

## Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
velocity-typing/
├── src/
│   ├── components/
│   │   ├── Header.jsx            Navigation bar with page routing
│   │   ├── ModeSelector.jsx      Mode and time/word count picker
│   │   ├── LiveStats.jsx         WPM / Accuracy / Timer cards
│   │   ├── TypingArea.jsx        Main typing display and input handler
│   │   ├── ResultsScreen.jsx     Results with chart, heatmap, and advice
│   │   ├── KeyboardHeatmap.jsx   Key-level accuracy visualization
│   │   ├── StatsPage.jsx         Historical stats and progress charts
│   │   └── SettingsPage.jsx      User preferences and settings
│   ├── hooks/
│   │   └── useTypingTest.js      Core typing logic, timers, and state
│   ├── utils/
│   │   └── grading.js            Grade calculation, advice engine, heatmap data
│   ├── data/
│   │   └── words.js              Word lists, quotes, and code snippets
│   ├── App.jsx                   Root component with navigation state
│   ├── main.jsx                  Entry point
│   └── index.css                 Global styles and CSS variables
├── index.html
├── vite.config.js
└── package.json
```

---

## Grading Scale

| Grade | Label        | Score (WPM × Accuracy) |
|-------|-------------|------------------------|
| S     | Legendary   | 120+                   |
| A+    | Expert      | 90+                    |
| A     | Advanced    | 70+                    |
| B+    | Proficient  | 55+                    |
| B     | Intermediate| 40+                    |
| C+    | Developing  | 28+                    |
| C     | Beginner    | 18+                    |
| D     | Novice      | below 18               |

Score = WPM × (Accuracy / 100)
