import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  Loader2,
  Unlock,
  Lock,
} from 'lucide-react'
import PersonaBadge from '@/components/PersonaBadge'
import { useGameStore } from '@/store/gameStore'
import { SECTORS } from '@/data/sectors'

interface PersonaData {
  persona: string
  emoji: string
  color: string
}

const QUESTIONS = [
  {
    id: 1,
    question: '周末早上醒来，你的第一反应是？',
    options: [
      'A. 再睡五分钟，就五分钟',
      'B. 立刻起床去晨跑',
      'C. 拿起手机刷半小时',
      'D. 思考人生的意义',
    ],
  },
  {
    id: 2,
    question: '朋友约你聚餐，你会？',
    options: [
      'A. 第一个到，顺便点菜',
      'B. 找借口推脱，想在家躺着',
      'C. 迟到半小时但带了奶茶',
      'D. 全程在拍照发朋友圈',
    ],
  },
  {
    id: 3,
    question: '面对突发的工作任务，你的心态是？',
    options: [
      'A. 立刻开干，效率拉满',
      'B. 先摸鱼一小时再说',
      'C. 焦虑到无法开始',
      'D. 找同事一起分担',
    ],
  },
]

export default function AssessmentPage() {
  const navigate = useNavigate()
  const { isUnlocked, initFromStorage } = useGameStore()

  const [persona, setPersona] = useState<PersonaData | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    initFromStorage()
  }, [initFromStorage])

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('wheel-persona')
      if (raw) {
        setPersona(JSON.parse(raw))
      }
    } catch {
      // ignore
    }
  }, [])

  const personaId = SECTORS.find((s) => s.persona === persona?.persona)?.id
  const personaUnlocked = personaId ? isUnlocked(personaId) : false

  const handleSelect = (optionIndex: number) => {
    if (submitted) return
    const newAnswers = [...answers]
    newAnswers[currentStep] = optionIndex
    setAnswers(newAnswers)

    setTimeout(() => {
      if (currentStep < QUESTIONS.length - 1) {
        setCurrentStep((s) => s + 1)
      } else {
        handleSubmit()
      }
    }, 400)
  }

  const handleSubmit = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1800)
  }

  const progress = ((currentStep + (submitted ? 1 : 0)) / QUESTIONS.length) * 100

  return (
    <div className="min-h-screen flex flex-col px-4 py-6 relative">
      <header className="max-w-2xl w-full mx-auto flex items-center justify-between mb-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
        >
          <ArrowLeft size={18} />
          <span className="text-sm">返回转盘</span>
        </button>

        {persona && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/50">今日人设</span>
            <div className="flex flex-col items-end gap-1">
              <PersonaBadge
                emoji={persona.emoji}
                persona={persona.persona}
                color={persona.color}
              />
              <span
                className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border ${
                  personaUnlocked
                    ? 'text-neon-blue border-neon-blue/40 bg-neon-blue/10'
                    : 'text-white/40 border-white/15 bg-white/5'
                }`}
              >
                {personaUnlocked ? (
                  <>
                    <Unlock size={9} />
                    图鉴中已解锁
                  </>
                ) : (
                  <>
                    <Lock size={9} />
                    尚未收录至图鉴
                  </>
                )}
              </span>
            </div>
          </div>
        )}
      </header>

      <main className="max-w-2xl w-full mx-auto flex-1 flex flex-col">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles className="text-neon-pink" size={20} />
            <h1 className="text-2xl md:text-3xl font-bold font-display text-white">
              完整人格测评
            </h1>
            <Sparkles className="text-neon-blue" size={20} />
          </div>
          <p className="text-white/50 text-sm">
            回答几个小问题，看看你的专属人格画像
          </p>
        </div>

        <div className="w-full bg-white/10 rounded-full h-1.5 mb-10 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #FF2D95, #FFD700, #00F0FF)',
            }}
          />
        </div>

        {!submitted ? (
          loading ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-4 py-16">
              <Loader2 className="text-neon-gold animate-spin" size={48} />
              <p className="text-white/70">AI 正在分析你的回答...</p>
            </div>
          ) : (
            <div className="flex-1">
              <div className="mb-8">
                <p className="text-xs text-white/40 tracking-widest uppercase mb-3">
                  Question {currentStep + 1} / {QUESTIONS.length}
                </p>
                <h2 className="text-xl md:text-2xl font-medium text-white leading-relaxed">
                  {QUESTIONS[currentStep].question}
                </h2>
              </div>

              <div className="space-y-3">
                {QUESTIONS[currentStep].options.map((opt, idx) => {
                  const isSelected = answers[currentStep] === idx
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelect(idx)}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                        isSelected
                          ? 'bg-white/15 border-neon-pink shadow-[0_0_20px_rgba(255,45,149,0.3)] scale-[1.02]'
                          : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                      }`}
                    >
                      <span className="text-white/90">{opt}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        ) : (
          <div className="flex-1 flex flex-col items-center">
            <div className="rounded-3xl p-8 md:p-10 w-full bg-gradient-to-br from-mystic-purple to-mystic-deep border border-white/10 text-center">
              <div className="mb-6">
                <CheckCircle2 className="mx-auto text-neon-gold mb-4" size={56} />
                <h2 className="text-2xl md:text-3xl font-bold font-display text-white mb-2">
                  测评完成！
                </h2>
                {persona && (
                  <div className="flex flex-col items-center gap-2">
                    <p className="text-white/60 text-sm">
                      彩蛋人设「{persona.emoji} {persona.persona}」已同步展示 ✨
                    </p>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full border ${
                        personaUnlocked
                          ? 'text-neon-blue border-neon-blue/40 bg-neon-blue/10'
                          : 'text-white/40 border-white/15 bg-white/5'
                      }`}
                    >
                      {personaUnlocked ? (
                        <>
                          <Unlock size={10} />
                          该人设已在图鉴中解锁
                        </>
                      ) : (
                        <>
                          <Lock size={10} />
                          该人设尚未收录至图鉴（返回转盘可解锁）
                        </>
                      )}
                    </span>
                  </div>
                )}
              </div>

              <div className="bg-white/5 rounded-2xl p-6 mb-8 border border-white/10">
                <p className="text-white/50 text-xs tracking-widest uppercase mb-3">
                  Your Result
                </p>
                <h3 className="text-3xl font-bold mb-3 bg-gradient-to-r from-neon-pink via-neon-gold to-neon-blue bg-clip-text text-transparent">
                  「深度有趣灵魂」
                </h3>
                <p className="text-white/70 leading-relaxed">
                  你是一个充满矛盾与魅力的个体——时而慵懒躺平，时而爆发力惊人。
                  在人群中你可能不是最显眼的那个，但你的内在世界远比想象中丰富多彩。
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => navigate('/')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-white transition-all duration-300 hover:scale-105 active:scale-95"
                  style={{
                    background: 'linear-gradient(135deg, #FF2D95, #9B59B6, #00F0FF)',
                    boxShadow: '0 4px 20px rgba(255,45,149,0.4)',
                  }}
                >
                  <ArrowLeft size={18} />
                  再抽一次转盘
                </button>
                <button
                  onClick={() => navigate('/codex')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-white/90 hover:text-white transition-all duration-300 border border-white/20 hover:border-neon-gold/40 bg-white/5 hover:bg-white/10"
                >
                  <Unlock size={16} />
                  查看命运图鉴
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-8 text-center">
        <p className="text-white/20 text-xs">© 2026 命运实验室 · 仅供娱乐</p>
      </footer>
    </div>
  )
}
