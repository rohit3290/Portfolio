// Zero-dependency procedural Web Audio sci-fi micro-UI synthesizer
// Stays silent until explicitly enabled by the user.

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  init() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
    if (this.enabled) {
      this.init();
      this.playChord();
    }
  }

  playTone(freq = 520, duration = 0.08, type = 'sine', gainPeak = 0.045, slideTo = null) {
    if (!this.enabled) return;
    const ctx = this.init();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  hover() {
    this.playTone(760, 0.04, 'triangle', 0.016, 980);
  }

  click() {
    this.playTone(460, 0.09, 'sine', 0.035, 880);
  }

  pulse() {
    this.playTone(135, 0.48, 'sine', 0.09, 36);
    this.playTone(620, 0.24, 'triangle', 0.022, 180);
  }

  playChord() {
    const notes = [330, 495, 660];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.24, 'sine', 0.024, n * 1.02), idx * 45);
    });
  }
}

export const sound = new SoundEngine();
