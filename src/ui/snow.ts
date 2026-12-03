import { state, subscribe } from "../core/store";

type Flake = {
  x: number;
  y: number;
  depth: number;
  speed: number;
  phase: number;
  brightness: number;
};

const MAX_FLAKES = 710;
const EDGE = 96;

export function mountSnow(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = window.innerWidth;
  let height = window.innerHeight;
  const flakes: Flake[] = Array.from({ length: MAX_FLAKES }, () => {
    const depth = 0.24 + Math.random() ** 2 * 0.76;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      depth,
      speed: 0.68 + Math.random() * 0.66,
      phase: Math.random() * Math.PI * 2,
      brightness: 0.1 + depth * 0.46,
    };
  });
  let intensity = state.rage / 100;
  let frame = 0;
  let lastTime = performance.now();

  const render = (now: number, elapsed: number): void => {
    const stormProgress = Math.min(1, Math.max(0, (intensity - 0.6) / 0.35));
    const storm = stormProgress * stormProgress * (3 - 2 * stormProgress);
    const gust = 0.5 + 0.5 * Math.sin(now / 940);
    const density = Math.min(1, Math.max(0.52, (width * height) / 1_100_000));
    const count = density * (205 + 225 * intensity + storm * 280);
    const fadeBand = density * 140;
    const wind = 1.1 + gust * 0.45 + intensity * 3.5 + 4 * intensity ** 2 + storm * (7 + 8 * gust);
    const fall = 1.3 + intensity * 2.8 + storm * 1.8;
    const reducedMotion = motion.matches;

    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = "#d4eaff";
    ctx.lineCap = "round";

    for (let index = 0; index < flakes.length; index += 1) {
      const flake = flakes[index];
      const speed = flake.speed * flake.depth;
      const drift = (wind + Math.sin(now / 520 + flake.phase) * (0.34 + storm * 1.5)) * speed;
      const drop = fall * speed;
      flake.x += drift * elapsed;
      flake.y += drop * elapsed;

      if (flake.x > width + EDGE) flake.x -= width + EDGE * 2;
      if (flake.x < -EDGE) flake.x += width + EDGE * 2;
      if (flake.y > height + EDGE) flake.y -= height + EDGE * 2;

      // Only opacity changes when flakes join or leave the active snow.
      const fade = Math.min(1, Math.max(0, (count - index) / fadeBand));
      if (fade === 0) continue;
      const visibility = fade * fade * (3 - 2 * fade);

      // A round stroke goes from a speck to a streak as its tail lengthens.
      const tail = reducedMotion
        ? 0.01
        : 0.08 + intensity * 0.48 + storm * (0.45 + flake.depth * 1.6);
      ctx.globalAlpha = visibility * flake.brightness * (0.73 + intensity * 0.29);
      ctx.lineWidth = (1.04 + flake.depth * 2.96) / (1 + storm * 0.29);
      ctx.beginPath();
      ctx.moveTo(flake.x, flake.y);
      ctx.lineTo(flake.x - drift * tail, flake.y - drop * tail);
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
  };

  const resize = (): void => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const nextWidth = window.innerWidth;
    const nextHeight = window.innerHeight;
    const scaleX = nextWidth / Math.max(1, width);
    const scaleY = nextHeight / Math.max(1, height);
    for (const flake of flakes) {
      flake.x *= scaleX;
      flake.y *= scaleY;
    }
    width = nextWidth;
    height = nextHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    render(performance.now(), 0);
  };

  const tick = (now: number): void => {
    const elapsed = Math.min((now - lastTime) / 16.67, 2.5);
    lastTime = now;
    intensity += (state.rage / 100 - intensity) * (1 - 0.972 ** elapsed);
    render(now, elapsed);
    frame = requestAnimationFrame(tick);
  };

  const resetMotion = (): void => {
    cancelAnimationFrame(frame);
    intensity = state.rage / 100;
    lastTime = performance.now();
    render(lastTime, 0);
    if (!motion.matches) frame = requestAnimationFrame(tick);
  };

  resize();
  if (!motion.matches) frame = requestAnimationFrame(tick);
  window.addEventListener("resize", resize);
  motion.addEventListener("change", resetMotion);
  subscribe(() => {
    if (motion.matches && intensity !== state.rage / 100) resetMotion();
  });
}
