// Gentle, kid-friendly Web Audio API sound synthesizer with persistent Mute toggle.
// Zero external MP3 dependencies — works cleanly offline and degrades safely if blocked.

const MUTE_KEY = 'ipasquest_sound_muted';

let audioCtx: AudioContext | null = null;
let mutedCache: boolean | null = null;

export function isSoundMuted(): boolean {
  if (mutedCache !== null) return mutedCache;
  try {
    mutedCache = localStorage.getItem(MUTE_KEY) === 'true';
  } catch {
    mutedCache = false;
  }
  return mutedCache;
}

export function setSoundMuted(muted: boolean): void {
  mutedCache = muted;
  try {
    localStorage.setItem(MUTE_KEY, muted ? 'true' : 'false');
  } catch {
    // ignore storage errors
  }
}

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined' || isSoundMuted()) return null;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  peakGain = 0.14
): void {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const now = ctx.currentTime + startOffset;

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** Cheerful rising chime for correct answers */
export function playCorrectSound(): void {
  const ctx = getCtx();
  if (!ctx) return;
  playTone(ctx, 523.25, 0, 0.14, 'triangle', 0.14);     // C5
  playTone(ctx, 659.25, 0.08, 0.18, 'triangle', 0.15);  // E5
  playTone(ctx, 783.99, 0.16, 0.24, 'sine', 0.15);      // G5
}

/** Gentle, non-harsh downward boop for incorrect answers */
export function playWrongSound(): void {
  const ctx = getCtx();
  if (!ctx) return;
  playTone(ctx, 330, 0, 0.14, 'sine', 0.11);    // E4
  playTone(ctx, 261.63, 0.1, 0.2, 'sine', 0.1); // C4
}

/** Bright fanfare for Lab Quest completion, Daily Quest clear, or Quiz triumph */
export function playQuestClearSound(): void {
  const ctx = getCtx();
  if (!ctx) return;
  playTone(ctx, 523.25, 0, 0.13, 'triangle', 0.15);     // C5
  playTone(ctx, 659.25, 0.09, 0.13, 'triangle', 0.15);  // E5
  playTone(ctx, 783.99, 0.18, 0.15, 'triangle', 0.16);  // G5
  playTone(ctx, 1046.5, 0.27, 0.34, 'sine', 0.17);      // C6
}

/** Soft pop for interactive card taps */
export function playClickSound(): void {
  const ctx = getCtx();
  if (!ctx) return;
  playTone(ctx, 580, 0, 0.05, 'sine', 0.06);
}
