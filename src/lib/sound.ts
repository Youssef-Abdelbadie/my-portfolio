"use client";

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  private getContext(): AudioContext | null {
    if (typeof window === "undefined" || !this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setEnabled(val: boolean) {
    this.enabled = val;
  }

  public isEnabled() {
    return this.enabled;
  }

  /**
   * Synthesizes a tactile mechanical pull-cord switch click + subtle relay snap.
   */
  public playSwitchClick(turningOn: boolean) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Sharp mechanical transient click
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(turningOn ? 1100 : 780, now);
    osc.frequency.exponentialRampToValueAtTime(turningOn ? 240 : 140, now + 0.045);

    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);

    // 2. Subtle high-frequency spring snap (delayed 18ms)
    const snapOsc = ctx.createOscillator();
    const snapGain = ctx.createGain();
    snapOsc.type = "sine";
    snapOsc.frequency.setValueAtTime(turningOn ? 2200 : 1400, now + 0.018);
    snapOsc.frequency.exponentialRampToValueAtTime(600, now + 0.05);

    snapGain.gain.setValueAtTime(0.0001, now);
    snapGain.gain.setValueAtTime(0.12, now + 0.018);
    snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

    snapOsc.connect(snapGain);
    snapGain.connect(ctx.destination);
    snapOsc.start(now + 0.018);
    snapOsc.stop(now + 0.06);

    // 3. Soft warm hum bloom when turning lights ON
    if (turningOn) {
      const humOsc = ctx.createOscillator();
      const humGain = ctx.createGain();
      humOsc.type = "sine";
      humOsc.frequency.setValueAtTime(180, now + 0.03);
      humOsc.frequency.exponentialRampToValueAtTime(220, now + 0.25);

      humGain.gain.setValueAtTime(0.0001, now + 0.03);
      humGain.gain.linearRampToValueAtTime(0.05, now + 0.09);
      humGain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

      humOsc.connect(humGain);
      humGain.connect(ctx.destination);
      humOsc.start(now + 0.03);
      humOsc.stop(now + 0.34);
    }
  }

  /**
   * Subtle UI hover / interaction tick.
   */
  public playTick(pitch = 900) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.5, now + 0.02);

    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.03);
  }
}

export const soundEngine = new SoundEngine();
