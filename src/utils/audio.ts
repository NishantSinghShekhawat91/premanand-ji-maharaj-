// Gentle Web Audio API synthesized devotional chimes and feedback

class SadhanaAudioEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;
  private radhaDataUrl: string | null = null;
  private radhaBuffer: AudioBuffer | null = null;
  private radhaFetchPromise: Promise<void> | null = null;
  private activeVoiceSource: AudioBufferSourceNode | null = null;
  private activeVoiceElement: HTMLAudioElement | null = null;

  // Serene pentatonic scale frequencies (C4, D4, E4, G4, A4, C5, D5, E5)
  private readonly ragaNotes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) {
      if (this.activeVoiceSource) {
        try {
          this.activeVoiceSource.stop();
        } catch {
          // ignore
        }
        this.activeVoiceSource = null;
      }
      if (this.activeVoiceElement) {
        this.activeVoiceElement.pause();
        this.activeVoiceElement = null;
      }
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private getContext(ignoreMute = false): AudioContext | null {
    if ((!ignoreMute && this.muted) || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public async preloadNaamVoice(): Promise<void> {
    if (this.radhaDataUrl) return;
    if (this.radhaFetchPromise) return this.radhaFetchPromise;

    this.radhaFetchPromise = (async () => {
      try {
        const res = await fetch('/api/wisdom/naam-jap-voice');
        if (!res.ok) return;
        const data = await res.json();
        if (!data?.audioBase64) return;
        const mime = data.mimeType || 'audio/wav';
        this.radhaDataUrl = `data:${mime};base64,${data.audioBase64}`;

        const rawBin = atob(data.audioBase64);
        const bytes = new Uint8Array(rawBin.length);
        for (let i = 0; i < rawBin.length; i++) {
          bytes[i] = rawBin.charCodeAt(i);
        }
        const ctx = this.getContext(true);
        if (ctx) {
          this.radhaBuffer = await ctx.decodeAudioData(bytes.buffer.slice(0));
        }
      } catch {
        // Fallback gently to chime if offline or key unavailable
      } finally {
        this.radhaFetchPromise = null;
      }
    })();

    return this.radhaFetchPromise;
  }

  private playWithSaintlyEq(ctx: AudioContext, buffer: AudioBuffer, gainVal: number, rate: number) {
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.playbackRate.value = rate;

    // Warm chest resonance (210 Hz)
    const warmthLow = ctx.createBiquadFilter();
    warmthLow.type = 'lowshelf';
    warmthLow.frequency.setValueAtTime(220, ctx.currentTime);
    warmthLow.gain.setValueAtTime(2.8, ctx.currentTime);

    // Intimate Braj Satsang mic vocal presence (1.35 kHz)
    const presenceMid = ctx.createBiquadFilter();
    presenceMid.type = 'peaking';
    presenceMid.frequency.setValueAtTime(1350, ctx.currentTime);
    presenceMid.Q.setValueAtTime(1.1, ctx.currentTime);
    presenceMid.gain.setValueAtTime(3.2, ctx.currentTime);

    // Gentle high-end softening (> 5.2 kHz) to remove synthetic digital hiss
    const softHigh = ctx.createBiquadFilter();
    softHigh.type = 'highshelf';
    softHigh.frequency.setValueAtTime(5200, ctx.currentTime);
    softHigh.gain.setValueAtTime(-4.5, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(gainVal, ctx.currentTime);

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.setValueAtTime(-16, ctx.currentTime);
    comp.ratio.setValueAtTime(3.5, ctx.currentTime);

    src.connect(warmthLow);
    warmthLow.connect(presenceMid);
    presenceMid.connect(softHigh);
    softHigh.connect(gain);
    gain.connect(comp);
    comp.connect(ctx.destination);

    src.onended = () => {
      if (this.activeVoiceSource === src) {
        this.activeVoiceSource = null;
      }
    };
    this.activeVoiceSource = src;
    src.start(0);
  }

  private eqAttachedElements = new WeakSet<HTMLAudioElement>();

  public unlockAudio() {
    const ctx = this.getContext(true);
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  public attachSaintlyEqToAudioElement(audioEl: HTMLAudioElement) {
    try {
      if (this.eqAttachedElements.has(audioEl)) return;
      const ctx = this.getContext(true);
      if (!ctx || ctx.state !== 'running') {
        if (ctx && ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
        return;
      }
      const src = ctx.createMediaElementSource(audioEl);
      this.eqAttachedElements.add(audioEl);
      const warmthLow = ctx.createBiquadFilter();
      warmthLow.type = 'lowshelf';
      warmthLow.frequency.setValueAtTime(220, ctx.currentTime);
      warmthLow.gain.setValueAtTime(2.6, ctx.currentTime);

      const presenceMid = ctx.createBiquadFilter();
      presenceMid.type = 'peaking';
      presenceMid.frequency.setValueAtTime(1350, ctx.currentTime);
      presenceMid.Q.setValueAtTime(1.1, ctx.currentTime);
      presenceMid.gain.setValueAtTime(2.8, ctx.currentTime);

      const softHigh = ctx.createBiquadFilter();
      softHigh.type = 'highshelf';
      softHigh.frequency.setValueAtTime(5200, ctx.currentTime);
      softHigh.gain.setValueAtTime(-4.0, ctx.currentTime);

      src.connect(warmthLow);
      warmthLow.connect(presenceMid);
      presenceMid.connect(softHigh);
      softHigh.connect(ctx.destination);
    } catch {
      // Safe fallback to dry audio playback
    }
  }

  public playMaharajNaamVoice(streak: number = 0) {
    if (this.muted) return;

    const ctx = this.getContext();
    if (ctx && this.radhaBuffer) {
      if (this.activeVoiceSource) {
        try {
          this.activeVoiceSource.stop();
        } catch {
          // ignore
        }
      }
      this.playWithSaintlyEq(ctx, this.radhaBuffer, 1.55, 1.04);
      return;
    }

    if (this.radhaDataUrl) {
      if (this.activeVoiceElement) {
        this.activeVoiceElement.pause();
      }
      const el = new Audio(this.radhaDataUrl);
      el.playbackRate = 1.04;
      this.activeVoiceElement = el;
      el.play().catch(() => {});
      return;
    }

    // Immediate chime + spoken fallback while Maharaj Ji's voice finishes preloading on first tap
    this.playNaamChime(streak);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        if (!window.speechSynthesis.speaking) {
          const utter = new SpeechSynthesisUtterance('राधा');
          utter.lang = 'hi-IN';
          utter.rate = 1.06;
          utter.pitch = 0.94;
          window.speechSynthesis.speak(utter);
        }
      } catch {
        // ignore
      }
    }
    void this.preloadNaamVoice().then(() => {
      if (!this.muted && this.radhaBuffer && !this.activeVoiceSource) {
        const c = this.getContext();
        if (c && this.radhaBuffer) {
          this.playWithSaintlyEq(c, this.radhaBuffer, 1.55, 1.04);
        }
      } else if (!this.muted && this.radhaDataUrl && !this.activeVoiceElement) {
        const el = new Audio(this.radhaDataUrl);
        el.playbackRate = 1.04;
        this.activeVoiceElement = el;
        el.play().catch(() => {});
      }
    });
  }

  public playNaamChime(streak: number = 0) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const note = this.ragaNotes[streak % this.ragaNotes.length];

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(note, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(note * 1.5, now); // soft fifth shimmer

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.025, now);
    harmonicGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 0.58);
    harmonic.stop(now + 0.45);
  }

  public playGhanti() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [528, 1056, 1588];

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);

      const peak = 0.07 / (idx + 1);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (1.1 - idx * 0.25));

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.15);
    });
  }

  public playWisdomChord() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const chord = [261.63, 329.63, 392.0, 523.25];

    chord.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const start = now + i * 0.06;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.05, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.1);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 1.15);
    });
  }

  public playDistractionThud() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(82, now + 0.22);

    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  public playVictoryAarti() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const melody = [261.63, 329.63, 392.0, 523.25, 659.25];
    melody.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const start = now + i * 0.11;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.065, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 1.35);
    });
  }
}

export const sadhanaAudio = new SadhanaAudioEngine();
