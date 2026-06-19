import { create } from 'zustand'
import type { WheelSector } from '@/data/sectors'
import { SECTOR_COUNT, SECTORS } from '@/data/sectors'

export interface HistoryRecord {
  id: string
  personaId: number
  persona: string
  emoji: string
  quote: string
  color: string
  timestamp: number
  dateStr: string
}

interface GameState {
  remainingSpins: number
  lastSpinDate: string
  currentResult: WheelSector | null
  isSpinning: boolean
  showResult: boolean
  lastUnlockNew: number | null
  unlockedIds: number[]
  history: HistoryRecord[]
  hasMasterBadge: boolean

  initFromStorage: () => void
  decrementSpin: () => void
  setSpinning: (spinning: boolean) => void
  setResult: (result: WheelSector | null) => void
  setShowResult: (show: boolean) => void
  clearLastUnlockNew: () => void
  recordSpinResult: (sector: WheelSector) => { isNewUnlock: boolean; isMasterUnlocked: boolean }
  isUnlocked: (personaId: number) => boolean
  getUnlockedCount: () => number
  getHistoryByFilter: (filter: 'today' | 'all') => HistoryRecord[]
}

const STORAGE_KEY = 'fate-wheel-state-v2'
const DAILY_SPINS = 3

function getTodayStr(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function formatDateStr(ts: number): string {
  const d = new Date(ts)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function genId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

const defaultState = {
  remainingSpins: DAILY_SPINS,
  lastSpinDate: '',
  currentResult: null as WheelSector | null,
  isSpinning: false,
  showResult: false,
  lastUnlockNew: null as number | null,
  unlockedIds: [] as number[],
  history: [] as HistoryRecord[],
  hasMasterBadge: false,
}

function persist(state: Partial<typeof defaultState>) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const prev = raw ? JSON.parse(raw) : {}
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...prev, ...state }))
  } catch {
    // ignore
  }
}

export const useGameStore = create<GameState>((set, get) => ({
  ...defaultState,

  initFromStorage: () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) {
        const today = getTodayStr()
        set({ remainingSpins: DAILY_SPINS, lastSpinDate: today })
        return
      }
      const parsed = JSON.parse(raw)
      const today = getTodayStr()
      const remainingSpins =
        parsed.lastSpinDate === today ? (parsed.remainingSpins ?? DAILY_SPINS) : DAILY_SPINS
      const lastSpinDate =
        parsed.lastSpinDate === today ? parsed.lastSpinDate : today

      // 检查成就：之前没集齐但现在已集齐
      const unlockedIds: number[] = parsed.unlockedIds ?? []
      const wasMaster = !!parsed.hasMasterBadge
      const nowIsMaster = unlockedIds.length >= SECTOR_COUNT
      const hasMasterBadge = wasMaster || nowIsMaster

      set({
        remainingSpins,
        lastSpinDate,
        unlockedIds,
        history: parsed.history ?? [],
        hasMasterBadge,
      })

      // 若日期跨天，更新持久化中的剩余次数
      if (parsed.lastSpinDate !== today) {
        persist({ lastSpinDate: today, remainingSpins: DAILY_SPINS })
      }
    } catch {
      const today = getTodayStr()
      set({ remainingSpins: DAILY_SPINS, lastSpinDate: today })
    }
  },

  decrementSpin: () => {
    const state = get()
    const newRemaining = Math.max(0, state.remainingSpins - 1)
    const today = getTodayStr()
    set({ remainingSpins: newRemaining, lastSpinDate: today })
    persist({ remainingSpins: newRemaining, lastSpinDate: today })
  },

  setSpinning: (spinning) => set({ isSpinning: spinning }),
  setResult: (result) => set({ currentResult: result }),
  setShowResult: (show) => set({ showResult: show }),
  clearLastUnlockNew: () => set({ lastUnlockNew: null }),

  recordSpinResult: (sector: WheelSector) => {
    const state = get()
    const now = Date.now()
    const isNewUnlock = !state.unlockedIds.includes(sector.id)
    const newUnlockedIds = isNewUnlock
      ? [...state.unlockedIds, sector.id]
      : state.unlockedIds
    const isMasterUnlocked = !state.hasMasterBadge && newUnlockedIds.length >= SECTOR_COUNT
    const hasMasterBadge = state.hasMasterBadge || isMasterUnlocked

    const record: HistoryRecord = {
      id: genId(),
      personaId: sector.id,
      persona: sector.persona,
      emoji: sector.emoji,
      quote: sector.quote,
      color: sector.color,
      timestamp: now,
      dateStr: formatDateStr(now),
    }

    const newHistory = [record, ...state.history]

    set({
      unlockedIds: newUnlockedIds,
      history: newHistory,
      hasMasterBadge,
      lastUnlockNew: isNewUnlock ? sector.id : null,
    })

    persist({
      unlockedIds: newUnlockedIds,
      history: newHistory,
      hasMasterBadge,
    })

    return { isNewUnlock, isMasterUnlocked }
  },

  isUnlocked: (personaId: number) => get().unlockedIds.includes(personaId),

  getUnlockedCount: () => get().unlockedIds.length,

  getHistoryByFilter: (filter) => {
    const history = get().history
    if (filter === 'all') return history
    const today = getTodayStr()
    return history.filter((r) => r.dateStr === today)
  },
}))

export { DAILY_SPINS, SECTORS, SECTOR_COUNT }
