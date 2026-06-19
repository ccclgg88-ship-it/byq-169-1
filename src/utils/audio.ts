let audioContext: AudioContext | null = null

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume()
  }
  return audioContext
}

export function playSpinStartSound() {
  try {
    const ctx = getAudioContext()
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.type = 'square'
    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    const now = ctx.currentTime
    oscillator.frequency.setValueAtTime(200, now)
    oscillator.frequency.exponentialRampToValueAtTime(600, now + 0.15)

    gainNode.gain.setValueAtTime(0.15, now)
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.15)

    oscillator.start(now)
    oscillator.stop(now + 0.15)
  } catch (e) {
    // ignore audio errors
  }
}

export function playSpinStopSound() {
  try {
    const ctx = getAudioContext()
    const now = ctx.currentTime

    const osc1 = ctx.createOscillator()
    const gain1 = ctx.createGain()
    osc1.type = 'sine'
    osc1.frequency.setValueAtTime(880, now)
    osc1.connect(gain1)
    gain1.connect(ctx.destination)
    gain1.gain.setValueAtTime(0.25, now)
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.5)
    osc1.start(now)
    osc1.stop(now + 0.5)

    const osc2 = ctx.createOscillator()
    const gain2 = ctx.createGain()
    osc2.type = 'sine'
    osc2.frequency.setValueAtTime(1320, now + 0.05)
    osc2.connect(gain2)
    gain2.connect(ctx.destination)
    gain2.gain.setValueAtTime(0.12, now + 0.05)
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.4)
    osc2.start(now + 0.05)
    osc2.stop(now + 0.45)

    const osc3 = ctx.createOscillator()
    const gain3 = ctx.createGain()
    osc3.type = 'triangle'
    osc3.frequency.setValueAtTime(1760, now + 0.1)
    osc3.connect(gain3)
    gain3.connect(ctx.destination)
    gain3.gain.setValueAtTime(0.08, now + 0.1)
    gain3.gain.exponentialRampToValueAtTime(0.001, now + 0.35)
    osc3.start(now + 0.1)
    osc3.stop(now + 0.4)
  } catch (e) {
    // ignore audio errors
  }
}
