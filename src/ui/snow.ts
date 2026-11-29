import { state } from "../core/store";

type Flake = {
  x: number;
  y: number;
  r: number;
  speed: number;
  phase: number;
  alpha: number;
};

const MAX_FLAKES = 210;

export function mountSnow(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const flakes: Flake[] = [];

  const resize = (): void => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const resetFlake = (flake: Flake, randomY = false): void => {
    flake.x = Math.random() * width;
    flake.y = randomY ? Math.random() * height : -10 - Math.random() * 40;
    flake.r = 1.1 + Math.random() * 2.8;
    flake.speed = 0.6 + Math.random() * 1.3;
    flake.phase = Math.random() * Math.PI * 2;
    flake.alpha = 0.28 + Math.random() * 0.55;
  };

  resize();
  for (let i = 0; i < MAX_FLAKES; i += 1) {
    const flake: Flake = { x: 0, y: 0, r: 2, speed: 1, phase: 0, alpha: 0.5 };
    resetFlake(flake, true);
    flakes.push(flake);
  }
  window.addEventListener("resize", resize);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let smoothIntensity = state.rage / 100;
  let lastTime = performance.now();

  const drawFrame = (now: number): void => {
    const dt = Math.min((now - lastTime) / 16.67, 3);
    lastTime = now;

    const target = Math.max(0, Math.min(1, state.rage / 100));
    smoothIntensity += (target - smoothIntensity) * 0.04;

    ctx.clearRect(0, 0, width, height);

    const activeCount = Math.round(50 + smoothIntensity * (MAX_FLAKES - 50));
    const fallMult = 0.85 + smoothIntensity * 3.8;
    const windX = 0.25 + smoothIntensity * 4.4;
    const streak = smoothIntensity > 0.45 ? (smoothIntensity - 0.45) * 10 : 0;

    for (let i = 0; i < activeCount; i += 1) {
      const f = flakes[i];
      if (!reduced) {
        f.phase += 0.02 * dt;
        f.y += f.speed * fallMult * dt;
        f.x += (windX * f.speed + Math.sin(f.phase) * (0.5 + smoothIntensity * 0.8)) * dt;

        if (f.y > height + 16) {
          resetFlake(f, false);
        } else if (f.x > width + 16) {
          f.x = -12;
        } else if (f.x < -16) {
          f.x = width + 12;
        }
      }

      const alpha = Math.min(0.95, f.alpha * (0.75 + smoothIntensity * 0.45));
      ctx.fillStyle = `rgba(224, 242, 254, ${alpha.toFixed(2)})`;

      if (streak > 1) {
        ctx.strokeStyle = `rgba(224, 242, 254, ${(alpha * 0.85).toFixed(2)})`;
        ctx.lineWidth = Math.max(1, f.r * 0.75);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(f.x, f.y);
        ctx.lineTo(f.x - windX * streak * 0.25, f.y - f.speed * streak * 0.45);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (!reduced) {
      requestAnimationFrame(drawFrame);
    }
  };

  requestAnimationFrame(drawFrame);
}
