// Lightweight Web Audio API sound effects (no external audio assets required)
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.lastScratchAt = 0;
  }

  ensureContext() {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = muted;
  }

  playTone(freq, duration = 0.14, type = 'sine', volume = 0.08, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playSoftClick() {
    this.playTone(620, 0.06, 'sine', 0.06);
    this.playTone(880, 0.05, 'triangle', 0.04, 0.02);
  }

  playSealPop() {
    this.playTone(340, 0.09, 'sine', 0.09);
    this.playTone(523.25, 0.18, 'triangle', 0.07, 0.05);
    this.playTone(659.25, 0.22, 'sine', 0.06, 0.12);
    this.playTone(783.99, 0.3, 'sine', 0.05, 0.2);
  }

  playScratchTick() {
    const now = Date.now();
    if (now - this.lastScratchAt < 70) return;
    this.lastScratchAt = now;
    const freq = 950 + Math.random() * 450;
    this.playTone(freq, 0.035, 'triangle', 0.025);
  }

  playRevealChime() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.28, 'sine', 0.07, i * 0.07);
    });
  }

  playNoBoing() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(260, now + 0.12);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  playYesCelebration() {
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.35, 'triangle', 0.075, i * 0.065);
    });
  }

  playTicketPrint() {
    // Gentle rhythmic print ticks followed by a warm ding
    for (let i = 0; i < 8; i++) {
      this.playTone(280 + (i % 2) * 45, 0.04, 'square', 0.014, i * 0.14);
    }
    this.playTone(880, 0.25, 'sine', 0.07, 1.2);
    this.playTone(1174.66, 0.35, 'sine', 0.06, 1.32);
  }
}

export const soundEngine = new SoundEngine();
