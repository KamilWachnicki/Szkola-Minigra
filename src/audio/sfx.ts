import { state } from "../core/store";

let ctx: AudioContext | null = null;
let music: HTMLAudioElement | null = null;

function audio(): AudioContext | null {
  if (state.muted) return null;
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(
  freq: number,
  duration = 0.12,
  type: OscillatorType = "square",
  delay = 0,
  volume = 0.04,
): void {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  const start = ac.currentTime + delay;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(ac.destination);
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

export function toggleMusic(): void {
  if (state.muted) {
    music?.pause();
    return;
  }
  if (!music) {
    music = new Audio("./audio/jingle-bells.mp3");
    music.loop = true;
    music.volume = 0.35;
  }
  void music.play().catch(() => {
    // Autoplay blocked: music starts on the next click that unmutes.
  });
}
