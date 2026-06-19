import { useRef, useEffect, useCallback } from 'react'
import { SECTORS, SECTOR_COUNT, SECTOR_ANGLE } from '@/data/sectors'
import type { WheelSector } from '@/data/sectors'

interface WheelProps {
  spinKey: number
  size?: number
  onStart?: () => void
  onComplete?: (sector: WheelSector) => void
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

export default function Wheel({ spinKey, size = 480, onStart, onComplete }: WheelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number | null>(null)
  const currentAngleRef = useRef(0)

  const draw = useCallback(
    (angle: number) => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const dpr = window.devicePixelRatio || 1
      const w = size
      const h = size
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr
        canvas.height = h * dpr
        canvas.style.width = `${w}px`
        canvas.style.height = `${h}px`
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      const cx = w / 2
      const cy = h / 2
      const radius = Math.min(w, h) / 2 - 8
      const innerRadius = radius * 0.22

      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate((angle * Math.PI) / 180)

      for (let i = 0; i < SECTOR_COUNT; i++) {
        const sector = SECTORS[i]
        const startAngle = ((i * SECTOR_ANGLE - 90 - SECTOR_ANGLE / 2) * Math.PI) / 180
        const endAngle = (((i + 1) * SECTOR_ANGLE - 90 - SECTOR_ANGLE / 2) * Math.PI) / 180

        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.arc(0, 0, radius, startAngle, endAngle)
        ctx.closePath()

        const gradient = ctx.createRadialGradient(0, 0, innerRadius, 0, 0, radius)
        gradient.addColorStop(0, lightenColor(sector.color, 15))
        gradient.addColorStop(1, sector.color)
        ctx.fillStyle = gradient
        ctx.fill()

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)'
        ctx.lineWidth = 2
        ctx.stroke()

        const midAngle = startAngle + (endAngle - startAngle) / 2
        const textRadius = radius * 0.62
        const tx = Math.cos(midAngle) * textRadius
        const ty = Math.sin(midAngle) * textRadius

        ctx.save()
        ctx.translate(tx, ty)
        ctx.rotate(midAngle + Math.PI / 2)

        ctx.font = 'bold 22px "Noto Sans SC", sans-serif'
        ctx.fillStyle = sector.textColor
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(sector.emoji, 0, -14)

        ctx.font = '600 14px "Noto Sans SC", sans-serif'
        ctx.fillText(sector.persona, 0, 14)

        ctx.restore()
      }

      ctx.beginPath()
      ctx.arc(0, 0, innerRadius, 0, Math.PI * 2)
      const centerGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, innerRadius)
      centerGradient.addColorStop(0, '#ffffff')
      centerGradient.addColorStop(0.5, '#FFD700')
      centerGradient.addColorStop(1, '#B8860B')
      ctx.fillStyle = centerGradient
      ctx.fill()
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = 4
      ctx.stroke()

      ctx.font = 'bold 28px "Cinzel Decorative", serif'
      ctx.fillStyle = '#2D1B4E'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('FATE', 0, 0)

      ctx.restore()

      ctx.beginPath()
      ctx.arc(cx, cy, radius + 4, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(255, 215, 0, 0.5)'
      ctx.lineWidth = 4
      ctx.stroke()
    },
    [size],
  )

  useEffect(() => {
    draw(currentAngleRef.current)
  }, [draw])

  useEffect(() => {
    if (spinKey === 0) return
    if (onStart) onStart()

    const start = performance.now()
    const duration = 4500
    const startAngle = currentAngleRef.current
    const extraTurns = 5 + Math.floor(Math.random() * 4)
    const targetIndex = Math.floor(Math.random() * SECTOR_COUNT)
    const targetSectorAngle = targetIndex * SECTOR_ANGLE
    const finalAngle = startAngle + extraTurns * 360 + (360 - targetSectorAngle)

    const animate = (now: number) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / duration)
      const eased = easeOutCubic(t)
      const angle = startAngle + (finalAngle - startAngle) * eased
      currentAngleRef.current = angle
      draw(angle)
      if (t < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        const sector: WheelSector = SECTORS[targetIndex]
        if (onComplete) onComplete(sector)
      }
    }
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [spinKey, draw, onStart, onComplete])

  return (
    <div className="relative inline-block" style={{ width: size, height: size }}>
      <div
        className="absolute inset-0 rounded-full opacity-70 blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,45,149,0.35) 0%, rgba(0,240,255,0.25) 50%, transparent 70%)',
        }}
      />
      <canvas
        ref={canvasRef}
        className="relative z-10 drop-shadow-[0_0_30px_rgba(255,215,0,0.4)]"
      />
      <Pointer />
    </div>
  )
}

function Pointer() {
  return (
    <div className="absolute left-1/2 -translate-x-1/2 -top-2 z-20 animate-float">
      <svg width="48" height="68" viewBox="0 0 48 68" fill="none">
        <defs>
          <linearGradient id="pointerGrad" x1="24" y1="0" x2="24" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE66D" />
            <stop offset="50%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#B8860B" />
          </linearGradient>
          <filter id="pointerGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M24 68 L6 24 C6 14 14 6 24 6 C34 6 42 14 42 24 L24 68 Z"
          fill="url(#pointerGrad)"
          stroke="#fff"
          strokeWidth="2.5"
          filter="url(#pointerGlow)"
        />
        <circle cx="24" cy="24" r="7" fill="#2D1B4E" stroke="#fff" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="3" fill="#FFD700" />
      </svg>
    </div>
  )
}

function lightenColor(hex: string, percent: number): string {
  const num = parseInt(hex.replace('#', ''), 16)
  const r = Math.min(255, (num >> 16) + percent)
  const g = Math.min(255, ((num >> 8) & 0x00ff) + percent)
  const b = Math.min(255, (num & 0x0000ff) + percent)
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}
