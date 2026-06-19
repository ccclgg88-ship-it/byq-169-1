import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Copy, Check, Sparkles, ArrowRight, X } from 'lucide-react'
import type { WheelSector } from '@/data/sectors'

interface ResultModalProps {
  sector: WheelSector
  onClose: () => void
}

export default function ResultModal({ sector, onClose }: ResultModalProps) {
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

          <div
            className="h-24 flex items-center justify-center relative overflow-hidden"
            style={{ background: `linear-gradient(135deg, ${sector.color}cc, ${sector.color}66)` }}
          >
            <Sparkles className="absolute top-3 left-4 text-white/40" size={16} />
            <Sparkles className="absolute bottom-3 right-8 text-white/40" size={14} />
            <div className="text-7xl drop-shadow-lg">{sector.emoji}</div>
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

            <div className="grid grid-cols-2 gap-3">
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
