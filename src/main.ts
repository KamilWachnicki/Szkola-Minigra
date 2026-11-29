import "./styles/main.css";
import { click, toggleMusic } from "./audio/sfx";
import { initSceneManager, navigate } from "./core/scene";
import { state, subscribe, update } from "./core/store";
import { T } from "./data/texts.pl";
import { introScene } from "./scenes/intro";
import { mountRageBar } from "./ui/rage-bar";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("Brak elementu #app");

app.innerHTML = `
  <header class="topbar">
    <span class="brand">🎅 ${T.brand} <small>${T.version}</small></span>
    <div id="rage-slot"></div>
    <button id="mute-btn" class="icon-btn" type="button"></button>
  </header>
  <main id="scene"></main>
`;

const muteBtn = app.querySelector<HTMLButtonElement>("#mute-btn")!;
const renderMute = (): void => {
  muteBtn.textContent = state.muted ? "🔇" : "🔊";
  muteBtn.title = state.muted ? T.muteOn : T.muteOff;
  muteBtn.setAttribute("aria-label", state.muted ? T.muteOn : T.muteOff);
};
muteBtn.addEventListener("click", () => {
  update({ muted: !state.muted });
  toggleMusic();
  click();
});
subscribe(renderMute);
renderMute();

mountRageBar(app.querySelector<HTMLElement>("#rage-slot")!);
initSceneManager(app.querySelector<HTMLElement>("#scene")!);
navigate(introScene());
