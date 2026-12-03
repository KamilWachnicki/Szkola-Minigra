import { state, subscribe } from "../core/store";
import { T } from "../data/texts.pl";
import { svgIcon } from "./icons";

export function mountRageBar(host: HTMLElement): void {
  host.innerHTML = `
    <div class="rage-wrap">
      <div class="rage" role="progressbar" aria-label="${T.rage}" aria-valuemin="0" aria-valuemax="100">
        <div class="rage-head"><span class="rage-label"></span><b class="rage-val"></b></div>
        <div class="rage-track"><div class="rage-fill"></div></div>
      </div>
      <div class="streak-badge" aria-live="polite" hidden></div>
      <div class="shield-badge" aria-live="polite" hidden></div>
    </div>
  `;
  const bar = host.querySelector<HTMLElement>(".rage")!;
  const fill = host.querySelector<HTMLElement>(".rage-fill")!;
  const value = host.querySelector<HTMLElement>(".rage-val")!;
  host
    .querySelector(".rage-label")!
    .append(svgIcon("snowflake", "ico ico-sm"), document.createTextNode(T.rage));
  const streakBadge = host.querySelector<HTMLElement>(".streak-badge")!;
  const streakText = document.createTextNode("");
  streakBadge.append(svgIcon("streak", "ico ico-sm"), streakText);
  const shieldBadge = host.querySelector<HTMLElement>(".shield-badge")!;
  shieldBadge.append(svgIcon("shield", "ico ico-sm"), document.createTextNode("Tarcza"));

  const render = (): void => {
    const rage = Math.round(state.rage);
    fill.style.width = `${rage}%`;
    value.textContent = `${rage}%`;
    bar.setAttribute("aria-valuenow", String(rage));
    bar.classList.toggle("hot", rage >= 70);
    bar.classList.toggle("critical", rage >= 90);
    streakBadge.hidden = state.streak < 2;
    streakText.textContent = `Seria ×${state.streak}`;
    shieldBadge.hidden = !state.shield;
  };

  subscribe(render);
  render();
}
