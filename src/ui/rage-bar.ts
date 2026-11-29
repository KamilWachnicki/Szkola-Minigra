import { state, subscribe } from "../core/store";
import { T } from "../data/texts.pl";

export function mountRageBar(host: HTMLElement): void {
  host.innerHTML = `
    <div class="rage" role="progressbar" aria-label="${T.rage}" aria-valuemin="0" aria-valuemax="100">
      <div class="rage-head"><span>${T.rage}</span><b class="rage-val"></b></div>
      <div class="rage-track"><div class="rage-fill"></div></div>
    </div>
  `;
  const bar = host.querySelector<HTMLElement>(".rage")!;
  const fill = host.querySelector<HTMLElement>(".rage-fill")!;
  const value = host.querySelector<HTMLElement>(".rage-val")!;

  const render = (): void => {
    const rage = Math.round(state.rage);
    fill.style.width = `${rage}%`;
    value.textContent = `${rage}%`;
    bar.setAttribute("aria-valuenow", String(rage));
    bar.classList.toggle("hot", rage >= 70);
    bar.classList.toggle("critical", rage >= 90);
  };

  subscribe(render);
  render();
}
