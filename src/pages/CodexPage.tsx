import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Sparkles,
  Trophy,
  Clock,
  CalendarDays,
  History,
  BookOpen,
  Lock,
  Unlock,
  Layers,
} from 'lucide-react'
import { SECTORS, SECTOR_COUNT } from '@/data/sectors'
import { useGameStore } from '@/store/gameStore'
import type { HistoryRecord } from '@/store/gameStore'

export default function CodexPage() {
  const navigate = useNavigate()
  const {
    unlockedIds,
    history,
    hasMasterBadge,
    getHistoryByFilter,
    initFromStorage,
  } = useGameStore()

  const [filter, setFilter] = useState<'today' | 'all'>('all')

  useEffect(() => {
    initFromStorage()
  }, [initFromStorage])

  const unlockedCount = unlockedIds.length
  const progress = (unlockedCount / SECTOR_COUNT) * 100

  const filteredHistory = useMemo(
    () => getHistoryByFilter(filter),
    [filter, getHistoryByFilter],
  )

  const todayCount = useMemo(
    () => getHistoryByFilter('today').length,
    [getHistoryByFilter],
  )

  return (
    <div className="min-h-screen flex flex-col px-4 py-6 md:px-8 md:py-8 relative">
      <header className="max-w-5xl w-full mx-auto flex items-center justify-between mb-6 md:mb-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
        >
          <ArrowLeft size={18} />
          <span className="text-sm">返回转盘</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-neon-gold/20 text-neon-gold border border-neon-gold/40">
            {unlockedCount} / {SECTOR_COUNT}
          </span>
          {hasMasterBadge && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-neon-gold/20 to-neon-pink/20 border border-neon-gold/40 animate-glow">
              <Trophy className="text-neon-gold" size={14} />
              <span className="text-xs font-bold text-neon-gold">命运大师</span>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-5xl w-full mx-auto flex-1 flex flex-col gap-8 md:gap-10">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <BookOpen className="text-neon-pink" size={22} />
            <h1 className="text-3xl md:text-4xl font-bold font-display bg-gradient-to-r from-neon-pink via-neon-gold to-neon-blue bg-clip-text text-transparent">
              命运图鉴
            </h1>
            <Layers className="text-neon-blue" size={22} />
          </div>
          <p className="text-white/60 text-sm md:text-base mb-6">
            记录你每一次与命运的邂逅
          </p>

          <div className="max-w-md mx-auto">
            <div className="flex items-center justify-between mb-2 text-xs text-white/60">
              <span>收集进度</span>
              <span className="font-bold text-neon-gold">
                {unlockedCount} / {SECTOR_COUNT} · {Math.round(progress)}%
              </span>
            </div>
            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden border border-white/10">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out relative"
                style={{
                  width: `${progress}%`,
                  background:
                    'linear-gradient(90deg, #FF2D95, #FFD700, #00F0FF)',
                  boxShadow:
                    unlockedCount > 0
                      ? '0 0 15px rgba(255,215,0,0.5)'
                      : 'none',
                }}
              >
                {unlockedCount === SECTOR_COUNT && (
                  <span className="absolute inset-0 bg-white/30 animate-pulse rounded-full" />
                )}
              </div>
            </div>
          </div>
        </div>

        {hasMasterBadge && (
          <MasterAchievementSection totalSpins={history.length} />
        )}

        <section>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="text-neon-gold" size={18} />
            <h2 className="text-lg md:text-xl font-bold text-white">
              图鉴墙
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
            {SECTORS.map((sector) => {
              const unlocked = unlockedIds.includes(sector.id)
              return (
                <CodexCard key={sector.id} sector={sector} unlocked={unlocked} />
              )
            })}
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <History className="text-neon-blue" size={18} />
              <h2 className="text-lg md:text-xl font-bold text-white">
                抽取历史
              </h2>
              <span className="text-xs text-white/50 ml-1">
                共 {history.length} 次
              </span>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10">
              <button
                onClick={() => setFilter('today')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  filter === 'today'
                    ? 'bg-neon-blue/20 text-neon-blue border border-neon-blue/40'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <CalendarDays size={13} />
                今日 · {todayCount}
              </button>
              <button
                onClick={() => setFilter('all')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  filter === 'all'
                    ? 'bg-neon-pink/20 text-neon-pink border border-neon-pink/40'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <Clock size={13} />
                全部 · {history.length}
              </button>
            </div>
          </div>

          {filteredHistory.length === 0 ? (
            <EmptyHistory filter={filter} onGoSpin={() => navigate('/')} />
          ) : (
            <div className="relative">
              <div className="absolute left-[17px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-neon-pink/60 via-neon-gold/60 to-neon-blue/60 rounded-full" />
              <div className="space-y-3">
                {filteredHistory.map((record, idx) => (
                  <HistoryItem
                    key={record.id}
                    record={record}
                    isLast={idx === filteredHistory.length - 1}
                  />
                ))}
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="mt-10 text-center">
        <p className="text-white/20 text-xs">© 2026 命运实验室 · 仅供娱乐</p>
      </footer>
    </div>
  )
}

function MasterAchievementSection({ totalSpins }: { totalSpins: number }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border-2 border-neon-gold/50 p-5 md:p-7 bg-gradient-to-br from-neon-gold/10 via-neon-pink/10 to-neon-blue/10">
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-neon-gold/20 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-neon-pink/20 blur-3xl" />
      <div className="relative flex flex-col sm:flex-row items-center gap-4 md:gap-6">
        <div className="flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-neon-gold via-neon-pink to-neon-blue flex items-center justify-center shadow-[0_0_40px_rgba(255,215,0,0.5)] animate-glow">
          <div className="w-[88%] h-[88%] rounded-full bg-gradient-to-br from-mystic-purple to-mystic-deep flex items-center justify-center">
            <Trophy className="text-neon-gold" size={36} />
          </div>
        </div>
        <div className="text-center sm:text-left flex-1">
          <p className="text-xs font-bold tracking-widest mb-1 bg-gradient-to-r from-neon-gold via-neon-pink to-neon-blue bg-clip-text text-transparent">
            ✦ 成就达成 ✦ ACHIEVEMENT UNLOCKED ✦
          </p>
          <h3 className="text-2xl md:text-3xl font-bold font-display text-neon-gold mb-2 drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]">
            命运大师 Fate Master
          </h3>
          <p className="text-sm md:text-base text-white/80 leading-relaxed mb-2">
            恭喜你集齐全部 {SECTOR_COUNT} 种人设，解锁命运图鉴终极成就！
          </p>
          <p className="text-xs text-white/60 italic">
            「经过 {totalSpins} 次与命运的碰撞，你已洞悉所有灵魂的形态——
            愿你带着这份智慧，继续在人生的转盘中乘风破浪。」
          </p>
        </div>
      </div>
    </div>
  )
}

function CodexCard({
  sector,
  unlocked,
}: {
  sector: (typeof SECTORS)[number]
  unlocked: boolean
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border transition-all duration-500 group ${
        unlocked
          ? 'hover:scale-[1.03] hover:-translate-y-1 cursor-default'
          : 'opacity-85'
      }`}
      style={{
        background: unlocked
          ? `linear-gradient(160deg, ${sector.color}33 0%, #2D1B4E 100%)`
          : 'linear-gradient(160deg, #2a2038 0%, #1a1028 100%)',
        borderColor: unlocked ? `${sector.color}66` : 'rgba(255,255,255,0.08)',
        boxShadow: unlocked
          ? `0 4px 25px ${sector.color}33, inset 0 0 30px ${sector.color}11`
          : '0 2px 12px rgba(0,0,0,0.3)',
      }}
    >
      {unlocked && (
        <div
          className="absolute top-0 inset-x-0 h-0.5 opacity-70"
          style={{ background: sector.color }}
        />
      )}

      <div className="p-3 md:p-4">
        <div className="flex items-center justify-between mb-2">
          <span
            className={`text-xs font-bold px-1.5 py-0.5 rounded-md ${
              unlocked
                ? 'text-white flex items-center gap-1'
                : 'bg-white/5 text-white/40 flex items-center gap-1'
            }`}
            style={
              unlocked
                ? { background: `${sector.color}55`, color: sector.color }
                : undefined
            }
          >
            {unlocked ? <Unlock size={10} /> : <Lock size={10} />}
            {unlocked ? '已解锁' : '未解锁'}
          </span>
          <span className="text-[10px] text-white/30">#{String(sector.id).padStart(2, '0')}</span>
        </div>

        <div
          className="w-full aspect-square rounded-xl mb-2.5 flex items-center justify-center relative overflow-hidden"
          style={{
            background: unlocked
              ? `linear-gradient(135deg, ${sector.color}66, ${sector.color}22)`
              : 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
          }}
        >
          {unlocked ? (
            <span className="text-4xl md:text-5xl drop-shadow-lg group-hover:scale-110 transition-transform duration-500">
              {sector.emoji}
            </span>
          ) : (
            <div className="flex flex-col items-center gap-1">
              <span className="text-3xl md:text-4xl opacity-40 grayscale blur-[0.5px]">
                ❓
              </span>
            </div>
          )}
        </div>

        <h3
          className={`text-sm md:text-base font-bold mb-1 truncate text-center ${
            unlocked ? '' : 'text-white/30'
          }`}
          style={unlocked ? { color: sector.color } : undefined}
        >
          {unlocked ? sector.persona : '???'}
        </h3>

        <p
          className={`text-[11px] md:text-xs leading-snug line-clamp-2 text-center min-h-[2.4em] ${
            unlocked ? 'text-white/75 italic' : 'text-white/20 italic'
          }`}
        >
          {unlocked ? `「${sector.quote}」` : '「尚未邂逅...」'}
        </p>
      </div>
    </div>
  )
}

function HistoryItem({
  record,
  isLast,
}: {
  record: HistoryRecord
  isLast: boolean
}) {
  const timeStr = useMemo(() => formatTime(record.timestamp), [record.timestamp])
  const dateStr = useMemo(() => formatDate(record.timestamp), [record.timestamp])

  return (
    <div className="relative pl-10">
      <div
        className="absolute left-0 top-3 w-[34px] h-[34px] rounded-full border-2 flex items-center justify-center z-10"
        style={{
          background: `linear-gradient(135deg, ${record.color}55, #1a0a2e)`,
          borderColor: `${record.color}99`,
          boxShadow: `0 0 12px ${record.color}44`,
        }}
      >
        <span className="text-sm leading-none">{record.emoji}</span>
      </div>

      <div
        className="rounded-2xl p-3 md:p-4 border transition-all hover:scale-[1.005]"
        style={{
          background: `linear-gradient(135deg, ${record.color}11, rgba(255,255,255,0.02))`,
          borderColor: `${record.color}33`,
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2">
            <span
              className="font-bold text-sm md:text-base"
              style={{ color: record.color }}
            >
              {record.persona}
            </span>
          </div>
          <div className="flex items-center gap-2 text-[11px] md:text-xs text-white/50">
            <CalendarDays size={11} />
            {dateStr}
            <Clock size={11} className="ml-1" />
            {timeStr}
          </div>
        </div>
        <p className="text-xs md:text-sm text-white/70 italic leading-snug">
          "{record.quote}"
        </p>
      </div>
      {!isLast && <div className="h-3" />}
    </div>
  )
}

function EmptyHistory({
  filter,
  onGoSpin,
}: {
  filter: 'today' | 'all'
  onGoSpin: () => void
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/3 p-8 md:p-10 text-center">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
        <Clock className="text-white/30" size={28} />
      </div>
      <h3 className="text-white/60 font-medium mb-1">
        {filter === 'today' ? '今日尚无抽取记录' : '还没有抽取记录'}
      </h3>
      <p className="text-white/40 text-sm mb-5">
        {filter === 'today'
          ? '明天再来看看，或者现在就去转盘试试手气！'
          : '现在就转动转盘，开启你与命运的第一次邂逅吧 ✨'}
      </p>
      <button
        onClick={onGoSpin}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white transition-all hover:scale-105 active:scale-95"
        style={{
          background: 'linear-gradient(135deg, #FF2D95, #9B59B6, #00F0FF)',
          boxShadow: '0 4px 20px rgba(255,45,149,0.4)',
        }}
      >
        去转动命运转盘
      </button>
    </div>
  )
}

function formatTime(ts: number): string {
  const d = new Date(ts)
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

function formatDate(ts: number): string {
  const d = new Date(ts)
  const today = new Date()
  const isToday =
    d.getFullYear() === today.getFullYear() &&
    d.getMonth() === today.getMonth() &&
    d.getDate() === today.getDate()
  if (isToday) return '今天'
  const yesterday = new Date(today.getTime() - 86400000)
  const isYesterday =
    d.getFullYear() === yesterday.getFullYear() &&
    d.getMonth() === yesterday.getMonth() &&
    d.getDate() === yesterday.getDate()
  if (isYesterday) return '昨天'
  return `${d.getMonth() + 1}月${d.getDate()}日`
}
