import { T } from "../data/texts.pl";
import { el } from "./dom";

export type PickupKind = "coffee" | "meme";

// Max 2 pickups per task, each visible for 4 s. Shortcut: a single timer loop, enough for 5 tasks.
export function startPickups(host: HTMLElement, onCollect: (kind: PickupKind) => void): () => void {
  const timers: number[] = [];
  let spawned = 0;

  const spawn = (): void => {
    if (spawned >= 2) return;
    spawned += 1;
    const kind: PickupKind = Math.random() < 0.6 ? "coffee" : "meme";
    const node = el("button", "pickup", kind === "coffee" ? "☕" : "🐸");
    node.type = "button";
    node.setAttribute("aria-label", kind === "coffee" ? T.coffee : T.meme);
    node.style.left = `${8 + Math.random() * 72}%`;
    node.style.top = `${18 + Math.random() * 62}%`;
    node.addEventListener("click", () => {
      onCollect(kind);
      node.remove();
    });
    host.append(node);
    timers.push(window.setTimeout(() => node.remove(), 4000));
  };

  const loop = (): void => {
    spawn();
    if (spawned < 2) timers.push(window.setTimeout(loop, 5000 + Math.random() * 4000));
  };

  timers.push(window.setTimeout(loop, 3000));

  return () => {
    timers.forEach((timer) => clearTimeout(timer));
    host.querySelectorAll(".pickup").forEach((node) => node.remove());
  };
}
