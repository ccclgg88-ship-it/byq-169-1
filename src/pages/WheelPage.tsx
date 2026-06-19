import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, AlertCircle } from 'lucide-react'
import Wheel from '@/components/Wheel'
import ResultModal from '@/components/ResultModal'
import { useGameStore, DAILY_SPINS } from '@/store/gameStore'
import type { WheelSector } from '@/data/sectors'
import { playSpinStartSound, playSpinStopSound } from '@/utils/audio'

export default function WheelPage() {
  const navigate = useNavigate()
  const {
    remainingSpins,
    isSpinning,
    currentResult,
    showResult,
    initFromStorage,
    decrementSpin,
    setSpinning,
    setResult,
    setShowResult,
  } = useGameStore()

  const [spinKey, setSpinKey] = useState(0)
  const [showFlash, setShowFlash] = useState(false)
  const [wheelSize, setWheelSize] = useState(480)

  useEffect(() => {
    initFromStorage()
  }, [initFromStorage])

  useEffect(() => {
    const handleResize = () => {
      setWheelSize(window.innerWidth < 500 ? 320 : 480)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleSpinStart = useCallback(() => {
    playSpinStartSound()
    decrementSpin()
    setSpinning(true)
  }, [decrementSpin, setSpinning])

  const handleSpinComplete = useCallback(
    (sector: WheelSector) => {
      playSpinStopSound()
      setShowFlash(true)
      setTimeout(() => setShowFlash(false), 600)
      setResult(sector)
      setSpinning(false)
      setShowResult(true)
    },
    [setResult, setSpinning, setShowResult],
  )

  const handleClick = () => {
    if (isSpinning || remainingSpins <= 0) return
    setSpinKey((k) => k + 1)
  }

  const hasNoSpins = remainingSpins <= 0 && !isSpinning

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative">
      {showFlash && (
        <div className="fixed inset-0 z-[60] bg-white pointer-events-none animate-flash" />
      )}

      <header className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Sparkles className="text-neon-gold" size={24} />
          <h1 className="text-4xl md:text-5xl font-bold font-display bg-gradient-to-r from-neon-pink via-neon-gold to-neon-blue bg-clip-text text-transparent drop-shadow-lg">
            命运转盘
          </h1>
          <Sparkles className="text-neon-gold" size={24} />
        </div>
        <p className="text-white/60 text-sm md:text-base tracking-wide">
          ✦ 等不及 AI 生成？先抽一把过过瘾 ✦
        </p>
      </header>

      <div className="mb-8 flex-shrink-0">
        <Wheel
          spinKey={spinKey}
          size={wheelSize}
          onStart={handleSpinStart}
          onComplete={handleSpinComplete}
        />
      </div>

      <div className="flex flex-col items-center gap-4 w-full max-w-sm">
        <button
          onClick={handleClick}
          disabled={isSpinning || remainingSpins <= 0}
          className={`relative w-full py-4 px-8 rounded-full font-bold text-lg text-white transition-all duration-300 ${
            isSpinning
              ? 'scale-95'
              : remainingSpins > 0
              ? 'hover:scale-105 active:scale-95 hover:shadow-[0_0_40px_rgba(255,45,149,0.6)]'
              : ''
          }`}
          style={{
            background: isSpinning
              ? 'linear-gradient(135deg, #666, #444)'
              : hasNoSpins
              ? 'linear-gradient(135deg, #555, #333)'
              : 'linear-gradient(135deg, #FF2D95, #9B59B6, #00F0FF)',
            boxShadow: isSpinning
              ? 'none'
              : hasNoSpins
              ? 'none'
              : '0 4px 30px rgba(255,45,149,0.4), 0 0 60px rgba(0,240,255,0.2)',
          }}
        >
          {isSpinning ? (
            <span className="flex items-center justify-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-white animate-pulse" />
              命运抉择中...
              <span className="inline-block w-2 h-2 rounded-full bg-white animate-pulse" />
            </span>
          ) : hasNoSpins ? (
            '今日次数已用完'
          ) : (
            '开始转动'
          )}
        </button>

        <div className="text-center">
          {hasNoSpins ? (
            <button
              onClick={() => navigate('/assessment')}
              className="text-neon-blue hover:text-neon-pink transition-colors text-sm underline underline-offset-4 decoration-dashed"
            >
              去做完整测评 →
            </button>
          ) : (
            <p className="text-white/50 text-sm flex items-center justify-center gap-1.5">
              <AlertCircle size={14} />
              今日免费机会：
              <span className="text-neon-gold font-bold text-base">
                {remainingSpins} / {DAILY_SPINS}
              </span>
            </p>
          )}
        </div>
      </div>

      <footer className="mt-12 text-center">
        <p className="text-white/30 text-xs">
          抽到的人设可以带入测评页做彩蛋哦 ✨
        </p>
      </footer>

      {showResult && currentResult && (
        <ResultModal
          sector={currentResult}
          onClose={() => setShowResult(false)}
        />
      )}
    </div>
  )
}
