// Dreamy Web Audio API Romantic Music Box & Sound Effects Engine
// Synthesizes a soft celesta/music-box rendition of "Happy Birthday" + gentle romantic chords

type NoteEvent = {
  freq: number;
  duration: number; // beats
  harmony?: number;
};

// Frequencies in Hz (F Major gentle music-box range)
const NOTES = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
  REST: 0,
};

// Romantic slow music-box melody ("Happy Birthday" in dreamy waltz feel + tender interlude)
const MELODY: NoteEvent[] = [
  // "Happy birthday to you"
  { freq: NOTES.C5, duration: 0.75, harmony: NOTES.F4 },
  { freq: NOTES.C5, duration: 0.25 },
  { freq: NOTES.D5, duration: 1.0, harmony: NOTES.A4 },
  { freq: NOTES.C5, duration: 1.0, harmony: NOTES.F4 },
  { freq: NOTES.F5, duration: 1.0, harmony: NOTES.C4 },
  { freq: NOTES.E5, duration: 2.0, harmony: NOTES.C4 },

  // "Happy birthday to you"
  { freq: NOTES.C5, duration: 0.75, harmony: NOTES.G4 },
  { freq: NOTES.C5, duration: 0.25 },
  { freq: NOTES.D5, duration: 1.0, harmony: NOTES.Bb4 },
  { freq: NOTES.C5, duration: 1.0, harmony: NOTES.E4 },
  { freq: NOTES.G5, duration: 1.0, harmony: NOTES.C4 },
  { freq: NOTES.F5, duration: 2.0, harmony: NOTES.A4 },

  // "Happy birthday dear Shahmir"
  { freq: NOTES.C5, duration: 0.75, harmony: NOTES.F4 },
  { freq: NOTES.C5, duration: 0.25 },
  { freq: NOTES.A5, duration: 1.0, harmony: NOTES.F4 },
  { freq: NOTES.F5, duration: 1.0, harmony: NOTES.D4 },
  { freq: NOTES.E5, duration: 1.0, harmony: NOTES.Bb4 },
  { freq: NOTES.D5, duration: 1.5, harmony: NOTES.G4 },
  { freq: NOTES.REST, duration: 0.5 },

  // "Happy birthday to you"
  { freq: NOTES.Bb4, duration: 0.75, harmony: NOTES.D4 },
  { freq: NOTES.Bb4, duration: 0.25 },
  { freq: NOTES.A5, duration: 1.0, harmony: NOTES.C4 },
  { freq: NOTES.F5, duration: 1.0, harmony: NOTES.A4 },
  { freq: NOTES.G5, duration: 1.0, harmony: NOTES.E4 },
  { freq: NOTES.F5, duration: 2.5, harmony: NOTES.F4 },
  { freq: NOTES.REST, duration: 1.0 },
];

class RomanticMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private isMuted = false;
  private timerId: number | null = null;
  private stepIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.26;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playMusicBoxTone(freq: number, durationSec: number, gainPeak: number, isHarmony = false) {
    if (!this.ctx || !this.masterGain || freq <= 0) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const subOsc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = isHarmony ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    // Subtle shimmer harmonic for music-box bell warmth
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(freq * 2, now);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(isHarmony ? 0.05 : 0.14, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(durationSec * 1.4, 0.7));

    osc.connect(noteGain);
    subOsc.connect(subGain);
    subGain.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    subOsc.start(now);
    const stopAt = now + Math.max(durationSec * 1.45, 0.75);
    osc.stop(stopAt);
    subOsc.stop(stopAt);
  }

  private scheduleNextNote() {
    if (!this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const event = MELODY[this.stepIndex];
    const beatMs = 540; // ~111 BPM gentle waltz tempo
    const durationMs = event.duration * beatMs;

    if (!this.isMuted && event.freq > 0) {
      this.playMusicBoxTone(event.freq, durationMs / 1000, 0.22, false);
      if (event.harmony) {
        this.playMusicBoxTone(event.harmony, (durationMs / 1000) * 1.3, 0.11, true);
      }
    }

    this.stepIndex = (this.stepIndex + 1) % MELODY.length;
    this.timerId = window.setTimeout(() => {
      this.scheduleNextNote();
    }, durationMs);
  }

  public start(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (this.isPlaying) return true;
    this.isPlaying = true;
    this.scheduleNextNote();
    return true;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    const ctx = this.ensureContext();
    if (this.masterGain && ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.26, ctx.currentTime, 0.06);
    }
    if (!muted && !this.isPlaying) {
      this.start();
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  // Magical sparkle chime for calendar flip & phrase reveal
  public playSparkleChime() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const chimeNotes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    chimeNotes.forEach((freq, idx) => {
      window.setTimeout(() => {
        this.playMusicBoxTone(freq, 0.5, 0.16, false);
      }, idx * 80);
    });
  }

  // Cute satisfying pop for balloons
  public playBalloonPop() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(90, now + 0.09);

    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.12);

    // Follow with a sweet high sparkle note
    window.setTimeout(() => {
      this.playMusicBoxTone(880, 0.45, 0.14, false);
    }, 55);
  }

  // Playful boing for mischievous NO button
  public playPlayfulDodge() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(580, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.15);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  public dispose() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }
}

export const musicEngine = new RomanticMusicEngine();
