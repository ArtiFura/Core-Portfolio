import type { SoundCue } from '../types';

/**
 * Procedural Web Audio API synthesizer for subtle manga presentation SFX.
 * Zero external audio file dependencies; respects autoplay restrictions
 * by initializing AudioContext strictly on explicit user gesture.
 */
class MangaAudioController {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientOsc: OscillatorNode | null = null;
  private ambientGain: GainNode | null = null;
  private isMuted = false;
  private isInitialized = false;

  public init(): void {
    if (typeof window === 'undefined') return;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.isMuted ? 0 : 0.35;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      this.isInitialized = true;
    } catch {
      // Silently degrade if Web Audio is blocked or unavailable
    }
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.35, this.ctx.currentTime, 0.03);
    }
    if (muted) {
      this.stopAmbience();
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public startAmbience(): void {
    if (this.isMuted || !this.ctx || !this.masterGain || this.ambientOsc) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(110, now); // Warm low A2 drone

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(240, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.035, now + 1.4);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);

      this.ambientOsc = osc;
      this.ambientGain = gain;
    } catch {
      // Ignore audio errors
    }
  }

  public stopAmbience(): void {
    if (!this.ctx || !this.ambientOsc || !this.ambientGain) return;
    try {
      const now = this.ctx.currentTime;
      this.ambientGain.gain.setTargetAtTime(0.0001, now, 0.08);
      const oscRef = this.ambientOsc;
      setTimeout(() => {
        try {
          oscRef.stop();
          oscRef.disconnect();
        } catch {
          // ignore
        }
      }, 250);
    } catch {
      // ignore
    } finally {
      this.ambientOsc = null;
      this.ambientGain = null;
    }
  }

  public playCue(cue: SoundCue): void {
    if (this.isMuted || !this.isInitialized || !this.ctx || !this.masterGain) return;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    switch (cue) {
      case 'intro':
        this.playChord([220, 277.18, 329.63, 440], 0.65, 0.12);
        break;
      case 'slide':
        this.playPaperTurn();
        break;
      case 'panel':
        this.playTone(520, 340, 0.11, 'triangle', 0.14);
        break;
      case 'impact':
        this.playImpact();
        break;
      case 'uiActivate':
        this.playTone(440, 880, 0.18, 'sine', 0.11);
        setTimeout(() => this.playTone(659.25, 987.77, 0.22, 'sine', 0.08), 80);
        break;
      case 'chime':
        this.playChord([329.63, 440, 554.37, 659.25], 0.55, 0.09);
        break;
    }
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType,
    volume: number
  ): void {
    if (!this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // ignore
    }
  }

  private playChord(freqs: number[], duration: number, volumePerNote: number): void {
    freqs.forEach((f, idx) => {
      setTimeout(() => {
        this.playTone(f, f * 1.005, duration, 'sine', volumePerNote);
      }, idx * 45);
    });
  }

  private playPaperTurn(): void {
    if (!this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.16);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, now);
      filter.frequency.exponentialRampToValueAtTime(600, now + 0.15);
      filter.Q.value = 1.4;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      noise.start(now);
    } catch {
      // ignore
    }
  }

  private playImpact(): void {
    if (!this.ctx || !this.masterGain) return;
    this.playTone(130, 42, 0.28, 'sine', 0.28);
    this.playTone(220, 75, 0.18, 'triangle', 0.12);
  }

  public dispose(): void {
    this.stopAmbience();
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
      this.isInitialized = false;
    }
  }
}

export const audioController = new MangaAudioController();
