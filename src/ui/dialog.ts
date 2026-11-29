import { el } from "./dom";

export function santaSays(text: string, who = "Mikołaj"): HTMLElement {
  const wrap = el("div", "dialog");
  const avatar = el("div", "avatar", "🎅");
  avatar.setAttribute("aria-hidden", "true");
  const bubble = el("div", "bubble");
  const name = el("span", "who", who);
  const line = el("p", "", text);
  bubble.append(name, line);
  wrap.append(avatar, bubble);
  return wrap;
}
