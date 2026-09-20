import type { VehicleState } from './VehiclePhysics.ts';

export function calculateFlatSixFrequency(rpm: number): number {
  // 4-stroke 6-cylinder engine fires 3 times per revolution: (RPM / 60) * 3 = RPM / 20
  return rpm / 20;
}

export function calculateTireScreechGain(slip: number, isDrifting: boolean, speedKmh: number): number {
  if (speedKmh < 8) return 0;
  const absSlip = Math.abs(slip);
  if (!isDrifting && absSlip < 0.08) return 0;

  const baseGain = isDrifting ? 0.22 : 0.0;
  const slipContribution = Math.min(0.3, absSlip * 0.45);
  return Math.min(0.5, baseGain + slipContribution);
}

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private engineGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;
  private osc3: OscillatorNode | null = null;

  private tireNoiseSource: AudioBufferSourceNode | null = null;
  private tireGain: GainNode | null = null;

  private isRunning = false;
  private muted = false;
  private lastGear = 1;

  constructor() {
    // Web Audio is lazy-started on first user interaction
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(this.muted ? 0 : 0.75, now + 0.05);
    }
    return this.muted;
  }

  public start(): void {
    if (this.isRunning || typeof window === 'undefined') return;

    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;

      this.ctx = new AudioContextClass();
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      // Master output node
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : 0.75, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // Lowpass filter for engine induction roar
      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.setValueAtTime(450, this.ctx.currentTime);
      this.filter.Q.setValueAtTime(2.5, this.ctx.currentTime);

      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      this.filter.connect(this.engineGain);
      this.engineGain.connect(this.masterGain);

      // 3 Oscillators for complex Flat-Six Harmonics
      this.osc1 = this.ctx.createOscillator();
      this.osc1.type = 'sawtooth'; // Fundamental firing tone
      this.osc1.frequency.setValueAtTime(45, this.ctx.currentTime);
      this.osc1.connect(this.filter);
      this.osc1.start();

      this.osc2 = this.ctx.createOscillator();
      this.osc2.type = 'triangle'; // 2nd harmonic richness
      this.osc2.frequency.setValueAtTime(90, this.ctx.currentTime);
      this.osc2.connect(this.filter);
      this.osc2.start();

      this.osc3 = this.ctx.createOscillator();
      this.osc3.type = 'sawtooth'; // 3rd harmonic intake rasp
      this.osc3.frequency.setValueAtTime(135, this.ctx.currentTime);
      this.osc3.connect(this.filter);
      this.osc3.start();

      // Tire Screech Synthesizer (Filtered looped white noise)
      this.setupTireScreech();

      this.isRunning = true;
    } catch {
      // AudioContext unavailable or blocked by autoplay policy
    }
  }

  private setupTireScreech(): void {
    if (!this.ctx || !this.masterGain) return;

    // 1-second white noise buffer
    const bufferSize = this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    this.tireNoiseSource = this.ctx.createBufferSource();
    this.tireNoiseSource.buffer = noiseBuffer;
    this.tireNoiseSource.loop = true;

    // Bandpass filter centered at 1400 Hz for authentic rubber friction screech
    const bandpass = this.ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(1400, this.ctx.currentTime);
    bandpass.Q.setValueAtTime(3.2, this.ctx.currentTime);

    this.tireGain = this.ctx.createGain();
    this.tireGain.gain.setValueAtTime(0, this.ctx.currentTime);

    this.tireNoiseSource.connect(bandpass);
    bandpass.connect(this.tireGain);
    this.tireGain.connect(this.masterGain);

    this.tireNoiseSource.start();
  }

  public update(state: VehicleState): void {
    if (!this.isRunning || !this.ctx) return;

    const now = this.ctx.currentTime;
    const fundamental = calculateFlatSixFrequency(state.rpm);

    // Update engine harmonic frequencies
    if (this.osc1 && this.osc2 && this.osc3) {
      this.osc1.frequency.setTargetAtTime(fundamental, now, 0.02);
      this.osc2.frequency.setTargetAtTime(fundamental * 2.0, now, 0.02);
      this.osc3.frequency.setTargetAtTime(fundamental * 3.0, now, 0.02);
    }

    // Dynamic Filter opening based on throttle and RPM (naturally aspirated throttle response)
    if (this.filter && this.engineGain) {
      const throttleFactor = Math.max(0.2, state.throttle);
      const rpmFactor = (state.rpm - 950) / (9200 - 950);
      const targetCutoff = 400 + throttleFactor * 3200 + rpmFactor * 1800;
      this.filter.frequency.setTargetAtTime(targetCutoff, now, 0.03);

      // Gear shift ignition cut / brief volume dip
      let vol = 0.25 + throttleFactor * 0.35 + rpmFactor * 0.2;
      if (state.gear !== this.lastGear) {
        vol *= 0.3; // brief shift pop dip
        this.lastGear = state.gear;
      }
      this.engineGain.gain.setTargetAtTime(vol, now, 0.04);
    }

    // Tire Screech Gain
    if (this.tireGain) {
      const screechGain = calculateTireScreechGain(state.slipAngle, state.isDrifting, state.speedKmh);
      this.tireGain.gain.setTargetAtTime(screechGain, now, 0.03);
    }
  }

  public stop(): void {
    if (this.ctx) {
      this.ctx.close();
      this.ctx = null;
      this.isRunning = false;
    }
  }
}
