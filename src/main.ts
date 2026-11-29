import "./styles/main.css";
import { click, toggleMusic } from "./audio/sfx";
import { initSceneManager, navigate } from "./core/scene";
import { state, subscribe, update } from "./core/store";
import { T } from "./data/texts.pl";
import { introScene } from "./scenes/intro";
import { svgIcon } from "./ui/icons";
import { mountRageBar } from "./ui/rage-bar";
import { mountSnow } from "./ui/snow";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("Brak elementu #app");

app.innerHTML = `
  <canvas class="snow-canvas" aria-hidden="true"></canvas>
  <header class="topbar">
    <span class="brand"></span>
    <div id="rage-slot"></div>
    <button id="mute-btn" class="icon-btn" type="button"></button>
    <div class="lights" aria-hidden="true"></div>
  </header>
  <main id="scene"></main>
`;

const brand = app.querySelector<HTMLElement>(".brand")!;
brand.append(
  svgIcon("brandTree", "ico brand-ico"),
  document.createTextNode(`${T.brand} `),
  (() => {
    const s = document.createElement("small");
    s.textContent = T.version;
    return s;
  })(),
);

const muteBtn = app.querySelector<HTMLButtonElement>("#mute-btn")!;
const renderMute = (): void => {
  muteBtn.replaceChildren(svgIcon(state.muted ? "soundOff" : "soundOn", "ico"));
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

const lights = app.querySelector<HTMLElement>(".lights")!;
const bulbColors = ["red", "gold", "green", "ice"] as const;
for (let i = 0; i < 24; i += 1) {
  const bulb = document.createElement("span");
  bulb.className = `bulb bulb-${bulbColors[i % bulbColors.length]}`;
  lights.append(bulb);
}

mountSnow(app.querySelector<HTMLCanvasElement>(".snow-canvas")!);
mountRageBar(app.querySelector<HTMLElement>("#rage-slot")!);
initSceneManager(app.querySelector<HTMLElement>("#scene")!);
navigate(introScene());
