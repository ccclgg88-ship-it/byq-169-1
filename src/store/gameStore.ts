import { create } from 'zustand'
import type { WheelSector } from '@/data/sectors'

interface GameState {
  remainingSpins: number
  lastSpinDate: string
  currentResult: WheelSector | null
  isSpinning: boolean
  showResult: boolean
  initFromStorage: () => void
  decrementSpin: () => void
  setSpinning: (spinning: boolean) => void
  setResult: (result: WheelSector | null) => void
  setShowResult: (show: boolean) => void
}

const STORAGE_KEY = 'fate-wheel-state'
const DAILY_SPINS = 3

function getTodayStr(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export const useGameStore = create<GameState>((set, get) => ({
  remainingSpins: DAILY_SPINS,
  lastSpinDate: '',
  currentResult: null,
  isSpinning: false,
  showResult: false,

  initFromStorage: () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        const today = getTodayStr()
        if (parsed.lastSpinDate === today) {
          set({
            remainingSpins: parsed.remainingSpins ?? DAILY_SPINS,
            lastSpinDate: parsed.lastSpinDate,
          })
        } else {
          set({ remainingSpins: DAILY_SPINS, lastSpinDate: today })
        }
      } else {
        set({ remainingSpins: DAILY_SPINS, lastSpinDate: getTodayStr() })
      }
    } catch {
      set({ remainingSpins: DAILY_SPINS, lastSpinDate: getTodayStr() })
    }
  },

  decrementSpin: () => {
    const state = get()
    const newRemaining = Math.max(0, state.remainingSpins - 1)
    const today = getTodayStr()
    set({ remainingSpins: newRemaining, lastSpinDate: today })
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ remainingSpins: newRemaining, lastSpinDate: today }),
      )
    } catch {
      // ignore
    }
  },

  setSpinning: (spinning) => set({ isSpinning: spinning }),
  setResult: (result) => set({ currentResult: result }),
  setShowResult: (show) => set({ showResult: show }),
}))

export { DAILY_SPINS }
