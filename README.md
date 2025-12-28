# Imposter React App

A minimal Vite + React (JavaScript) app (single-page app style). Uses a `screens/` structure; `pages/` and `components/` were removed as redundant.

## Install (Windows PowerShell)

```powershell
npm install
```

## Run dev server

```powershell
npm run dev
```

## Build

```powershell
npm run build
```

## Preview build

```powershell
npm run preview
```

## Lint & Format

```powershell
npm run lint
npm run format
```

## Features

- Simple routing with `react-router-dom` (Lobby, Mode, Game, Vote, Leaderboard)

## Project structure

- `src/screens/` contains the app screens (Lobby, ModeVote, GameRound, Vote, Leaderboard, Header, Footer)
- `src/context/` contains `GameContext` for shared state
- `src/data/words.js` is the word bank (expand as needed)

After `npm install`, run `npm run dev` and open the shown URL in your browser.
