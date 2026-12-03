import { state, subscribe } from "../core/store";
import { el } from "./dom";

const COLORS = ["red", "gold", "green", "ice", "gold"] as const;

export function mountLights(host: HTMLElement): void {
  for (let index = 0; index < 28; index += 1) {
    const bulb = el("span", `bulb bulb-${COLORS[index % COLORS.length]}`);
    bulb.style.setProperty("--bulb-index", String(index));
    bulb.append(el("span", "bulb-glass"));
    host.append(bulb);
  }

  const updateSpeed = (): void => {
    const rate = 0.65 + (state.rage / 100) * 2.35;
    for (const animation of host.getAnimations({ subtree: true })) {
      animation.updatePlaybackRate(rate);
    }
  };

  let rage = state.rage;
  subscribe(() => {
    if (rage === state.rage) return;
    rage = state.rage;
    updateSpeed();
  });

  // CSS can recreate the bulb animations when visibility or motion preferences change.
  for (const query of ["(max-width: 670px)", "(prefers-reduced-motion: reduce)"]) {
    window.matchMedia(query).addEventListener("change", () => requestAnimationFrame(updateSpeed));
  }
  updateSpeed();
}
