# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A React Three Fiber starter template for building a car game during an AI-assisted coding workshop.

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server at localhost:5173 |
| `npm run build` | TypeScript check + production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
| `npm run test` | Run Vitest (watch mode) |

## Architecture

**3D Rendering Stack:**
- `App.tsx` - Sets up the React Three Fiber `<Canvas>` with camera at [3, 3, 3]
- `components/Scene.tsx` - Contains 3D scene elements (lights, meshes, controls)
- Uses `useFrame` hook for per-frame animations (receives delta time)

**State Management:**
- `store/gameStore.ts` - Zustand store with `useGameStore` hook
- Pattern: `create<GameState>((set) => ({ ... }))`

## Code Style

- No semicolons
- Single quotes
- 2-space indentation
- Trailing commas (ES5 style)
