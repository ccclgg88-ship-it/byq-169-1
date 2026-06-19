import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Copy, Check, Sparkles, ArrowRight, X, Unlock, Trophy, BookOpen } from 'lucide-react'
import type { WheelSector } from '@/data/sectors'

interface ResultModalProps {
  sector: WheelSector
  isNewUnlock?: boolean
  isMasterUnlocked?: boolean
  onClose: () => void
}

export default function ResultModal({
  sector,
  isNewUnlock = false,
  isMasterUnlocked = false,
  onClose,
}: ResultModalProps) {
  const navigate = useNavigate()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const textToCopy = `【今日人设】${sector.emoji} ${sector.persona}\n${sector.quote}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = textToCopy
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
  }

  const handleGoAssessment = () => {
    try {
      sessionStorage.setItem(
        'wheel-persona',
        JSON.stringify({ persona: sector.persona, emoji: sector.emoji, color: sector.color }),
      )
    } catch {
      // ignore
    }
    navigate('/assessment')
  }

  const handleGoCodex = () => {
    navigate('/codex')
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="absolute -inset-2 rounded-3xl opacity-60 blur-xl"
          style={{
            background: `radial-gradient(circle at center, ${sector.color}88, transparent 70%)`,
          }}
        />
        <div
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(160deg, #2D1B4E 0%, #1a0a2e 100%)',
            border: `2px solid ${sector.color}`,
            boxShadow: `0 0 40px ${sector.color}66, inset 0 0 40px rgba(0,0,0,0.3)`,
          }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white/80 hover:text-white"
          >
            <X size={18} />
          </button>

          {isMasterUnlocked && (
            <div className="relative z-10 flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-neon-gold/30 via-neon-pink/30 to-neon-gold/30 border-b border-neon-gold/40 animate-pop-in">
              <Trophy className="text-neon-gold animate-pulse" size={18} />
              <span className="text-sm font-bold text-neon-gold tracking-wide drop-shadow-[0_0_8px_rgba(255,215,0,0.6)]">
                ✦ 命运大师 成就解锁 ✦
              </span>
              <Trophy className="text-neon-gold animate-pulse" size={18} />
            </div>
          )}

          {isNewUnlock && !isMasterUnlocked && (
            <div className="relative z-10 flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-neon-blue/25 via-neon-pink/25 to-neon-blue/25 border-b border-neon-pink/40 animate-pop-in">
              <Unlock className="text-neon-blue" size={16} />
              <span className="text-sm font-bold bg-gradient-to-r from-neon-blue via-neon-pink to-neon-gold bg-clip-text text-transparent">
                ✦ 新角色解锁！已加入命运图鉴 ✦
              </span>
              <Unlock className="text-neon-pink" size={16} />
            </div>
          )}

          <div
            className="h-24 flex items-center justify-center relative overflow-hidden"
            style={{ background: `linear-gradient(135deg, ${sector.color}cc, ${sector.color}66)` }}
          >
            <Sparkles className="absolute top-3 left-4 text-white/40" size={16} />
            <Sparkles className="absolute bottom-3 right-8 text-white/40" size={14} />
            <div className={`text-7xl drop-shadow-lg ${isNewUnlock ? 'animate-pop-in' : ''}`}>
              {sector.emoji}
            </div>
          </div>

          <div className="p-6">
            <div className="text-center mb-4">
              <p className="text-xs font-medium text-white/50 tracking-widest uppercase mb-2">
                ✦ 你的今日人设 ✦
              </p>
              <h2
                className="text-3xl font-bold font-display"
                style={{ color: sector.color, textShadow: `0 0 20px ${sector.color}66` }}
              >
                {sector.persona}
              </h2>
            </div>

            <div className="bg-white/5 rounded-2xl p-4 mb-6 border border-white/10">
              <p className="text-white/90 text-center leading-relaxed italic">
                "{sector.quote}"
              </p>
            </div>

            {isMasterUnlocked && (
              <div className="mb-5 rounded-2xl p-4 border-2 border-neon-gold/40 bg-gradient-to-br from-neon-gold/10 to-neon-pink/10">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-neon-gold to-neon-pink">
                    <Trophy className="text-mystic-deep" size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-neon-gold mb-1">
                      成就：命运大师
                    </h3>
                    <p className="text-xs text-white/70 leading-relaxed">
                      恭喜你集齐全部 8 种人设！命运齿轮已完全为你转动——
                      你是真正的百变灵魂，未来可期，好运无穷 🌟
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 mb-3">
              <button
                onClick={handleCopy}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all duration-300 border-2"
                style={{
                  background: 'transparent',
                  borderColor: sector.color,
                  color: sector.color,
                }}
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
                {copied ? '已复制' : '复制结果'}
              </button>
              <button
                onClick={handleGoAssessment}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium text-white transition-all duration-300 hover:scale-105 active:scale-95"
                style={{
                  background: `linear-gradient(135deg, ${sector.color}, ${adjustColor(sector.color, -30)})`,
                  boxShadow: `0 4px 20px ${sector.color}66`,
                }}
              >
                去测评
                <ArrowRight size={18} />
              </button>
            </div>

            <button
              onClick={handleGoCodex}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-medium text-white/80 hover:text-white transition-all duration-300 border border-white/15 hover:border-neon-blue/40 bg-white/5 hover:bg-white/10"
            >
              <BookOpen size={16} />
              <span className="text-sm">查看命运图鉴</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function adjustColor(hex: string, amount: number): string {
  const num = parseInt(hex.replace('#', ''), 16)
  const r = Math.max(0, Math.min(255, (num >> 16) + amount))
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00ff) + amount))
  const b = Math.max(0, Math.min(255, (num & 0x0000ff) + amount))
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}
