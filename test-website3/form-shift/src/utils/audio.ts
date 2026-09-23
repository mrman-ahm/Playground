// Web Audio API generative ambient soundscape for FORM SHIFT
// Generates a subtle, warm, atmospheric drone reminiscent of Kraftwerk Berlin's resonant concrete nave.
// Zero external audio files, 100% deterministic, opt-in only.

class AmbientSoundEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private osc1: OscillatorNode | null = null
  private osc2: OscillatorNode | null = null
  private filter: BiquadFilterNode | null = null
  private lfo: OscillatorNode | null = null
  private lfoGain: GainNode | null = null
  private isPlaying = false

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop()
      return false
    } else {
      this.start()
      return true
    }
  }

  public getStatus(): boolean {
    return this.isPlaying
  }

  public start() {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return

      if (!this.ctx) {
        this.ctx = new AudioCtx()
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume()
      }

      const now = this.ctx.currentTime

      // Master Gain with gentle fade in
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.setValueAtTime(0.0001, now)
      this.masterGain.gain.exponentialRampToValueAtTime(0.12, now + 2.5)
      this.masterGain.connect(this.ctx.destination)

      // Resonant Lowpass Filter
      this.filter = this.ctx.createBiquadFilter()
      this.filter.type = 'lowpass'
      this.filter.frequency.setValueAtTime(140, now)
      this.filter.Q.setValueAtTime(4.0, now)
      this.filter.connect(this.masterGain)

      // Primary Sub Bass Drone (A1 = 55Hz)
      this.osc1 = this.ctx.createOscillator()
      this.osc1.type = 'sawtooth'
      this.osc1.frequency.setValueAtTime(55, now)

      // Harmonic Warmth Drone (E2 = 82.4Hz)
      this.osc2 = this.ctx.createOscillator()
      this.osc2.type = 'sine'
      this.osc2.frequency.setValueAtTime(82.4, now)

      // LFO for slow breathing filter cutoff (0.08 Hz)
      this.lfo = this.ctx.createOscillator()
      this.lfo.frequency.setValueAtTime(0.08, now)
      this.lfoGain = this.ctx.createGain()
      this.lfoGain.gain.setValueAtTime(80, now)
      this.lfo.connect(this.lfoGain)
      this.lfoGain.connect(this.filter.frequency)

      // Route oscillators through filter
      this.osc1.connect(this.filter)
      this.osc2.connect(this.filter)

      this.osc1.start(now)
      this.osc2.start(now)
      this.lfo.start(now)

      this.isPlaying = true
    } catch {
      // AudioContext policy fallback
      this.isPlaying = false
    }
  }

  public stop() {
    if (!this.ctx || !this.masterGain) return
    const now = this.ctx.currentTime
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now)
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2)
    setTimeout(() => {
      try {
        this.osc1?.stop()
        this.osc2?.stop()
        this.lfo?.stop()
        this.osc1?.disconnect()
        this.osc2?.disconnect()
        this.filter?.disconnect()
        this.masterGain?.disconnect()
      } catch {
        // cleanup safe
      }
      this.isPlaying = false
    }, 1250)
  }

  public triggerTick() {
    if (!this.isPlaying || !this.ctx) return
    try {
      const now = this.ctx.currentTime
      const tickOsc = this.ctx.createOscillator()
      const tickGain = this.ctx.createGain()
      tickOsc.type = 'sine'
      tickOsc.frequency.setValueAtTime(880, now)
      tickOsc.frequency.exponentialRampToValueAtTime(220, now + 0.05)
      tickGain.gain.setValueAtTime(0.04, now)
      tickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05)
      tickOsc.connect(tickGain)
      tickGain.connect(this.ctx.destination)
      tickOsc.start(now)
      tickOsc.stop(now + 0.06)
    } catch {
      // safe
    }
  }
}

export const audioEngine = new AmbientSoundEngine()
