// All sound is synthesised, so there are no audio files to load.
const MUTE_KEY = 'net90-muted';
const readMuted = () => { try { return localStorage.getItem(MUTE_KEY) === '1'; } catch { return false; } };

let muted = readMuted();
let ctx = null;

export const isMuted = () => muted;
export function toggleMute() {
  muted = !muted;
  try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch { /* storage blocked: the setting lasts this visit */ }
  return muted;
}

function tone({ from, to = from, at = 0, length, volume, type = 'sine' }) {
  const start = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + length);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + length);
}

function noise({ at = 0, length, volume, pitch, q = 1 }) {
  const start = ctx.currentTime + at;
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
  buffer.getChannelData(0).forEach((_, i, data) => { data[i] = (Math.random() * 2 - 1) * (1 - i / data.length); });
  const src = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  src.buffer = buffer;
  filter.type = 'bandpass';
  filter.frequency.value = pitch;
  filter.Q.value = q;
  gain.gain.value = volume;
  src.connect(filter).connect(gain).connect(ctx.destination);
  src.start(start);
}

const SOUNDS = {
  paper: () => { noise({ length: 0.16, volume: 0.25, pitch: 3200 }); noise({ at: 0.07, length: 0.12, volume: 0.15, pitch: 4600 }); },
  flag: () => noise({ length: 0.13, volume: 0.35, pitch: 2100, q: 6 }),
  stamp: () => { tone({ from: 150, to: 42, length: 0.2, volume: 0.9 }); noise({ length: 0.07, volume: 0.9, pitch: 700 }); },
  cash: () => { tone({ from: 1320, length: 0.12, volume: 0.12, type: 'triangle' }); tone({ from: 1760, at: 0.09, length: 0.35, volume: 0.12, type: 'triangle' }); },
  ominous: () => { tone({ from: 196, to: 185, length: 0.5, volume: 0.25, type: 'triangle' }); tone({ from: 147, to: 139, at: 0.25, length: 0.7, volume: 0.25, type: 'triangle' }); },
  nope: () => tone({ from: 120, to: 90, length: 0.18, volume: 0.2, type: 'square' }),
};

export function play(name) {
  if (muted) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') ctx.resume();
    SOUNDS[name]?.();
  } catch (err) {
    console.warn('Sound is unavailable:', err.message);
  }
}
