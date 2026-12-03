import jingleBells from "../assets/jingle-bells.mp3";
import { state } from "../core/store";

let effects: { context: AudioContext; master: GainNode } | null = null;
let music: HTMLAudioElement | null = null;

function audio() {
  if (state.muted) return null;
  if (!effects) {
    const context = new AudioContext();
    const master = context.createGain();
    master.connect(context.destination);
    effects = { context, master };
  }
  if (effects.context.state === "suspended") void effects.context.resume().catch(() => {});
  return effects;
}

function tone(
  freq: number,
  duration = 0.12,
  type: OscillatorType = "square",
  delay = 0,
  volume = 0.04,
): void {
  const output = audio();
  if (!output) return;
  const { context: ac, master } = output;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  const start = ac.currentTime + delay;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(master);
  osc.start(start);
  osc.stop(start + duration);
}

export function click(): void {
  tone(520, 0.05);
}

export function good(): void {
  tone(660, 0.1);
  tone(880, 0.12, "square", 0.1);
  tone(1100, 0.16, "square", 0.22);
}

export function bad(): void {
  tone(200, 0.2, "sawtooth");
  tone(150, 0.25, "sawtooth", 0.18);
}

export function pickup(): void {
  tone(900, 0.06);
  tone(1200, 0.08, "square", 0.06);
}

export function jingle(): void {
  [523, 659, 784, 1047].forEach((freq, index) => tone(freq, 0.18, "triangle", index * 0.14, 0.05));
}

export function gameOverSound(): void {
  tone(392, 0.28, "triangle", 0, 0.12);
  tone(311, 0.3, "triangle", 0.16, 0.12);
  tone(233, 0.48, "triangle", 0.33, 0.14);
  tone(117, 0.55, "sine", 0.33, 0.1);
}

export function syncAudio(): void {
  if (effects) effects.master.gain.value = state.muted ? 0 : 1;
  if (state.muted) {
    music?.pause();
    return;
  }
  if (!music) {
    music = new Audio(jingleBells);
    music.loop = true;
    music.volume = 0.35;
  }
  void music.play().catch(() => {
    // When autoplay is blocked, the first click retries playback.
  });
}
