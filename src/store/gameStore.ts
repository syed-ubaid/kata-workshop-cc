import { create } from 'zustand'

interface GameState {
  score: number
  isPlaying: boolean
  increaseScore: (amount: number) => void
  startGame: () => void
  resetGame: () => void
}

export const useGameStore = create<GameState>((set) => ({
  score: 0,
  isPlaying: false,
  increaseScore: (amount) => set((state) => ({ score: state.score + amount })),
  startGame: () => set({ isPlaying: true }),
  resetGame: () => set({ score: 0, isPlaying: false }),
}))
