import "./styles/main.css";
import { click, syncAudio } from "./audio/sfx";
import { initSceneManager, navigate } from "./core/scene";
import { state, subscribe, update } from "./core/store";
import { T } from "./data/texts.pl";
import { introScene } from "./scenes/intro";
import { svgIcon } from "./ui/icons";
import { mountLights } from "./ui/lights";
import { mountRageBar } from "./ui/rage-bar";
import { mountSnow } from "./ui/snow";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("Brak elementu #app");

app.innerHTML = `
  <canvas class="snow-canvas" aria-hidden="true"></canvas>
  <header class="topbar">
    <div class="topbar-inner">
      <span class="brand"></span>
      <div id="rage-slot"></div>
      <button id="mute-btn" class="icon-btn" type="button"></button>
    </div>
    <div class="lights" aria-hidden="true"></div>
  </header>
  <main id="scene"></main>
  <footer class="footer">
    <span class="offline"></span>
    <span class="credit"></span>
  </footer>
`;

const brand = app.querySelector<HTMLElement>(".brand")!;
brand.append(svgIcon("brandTree", "brand-ico"), document.createTextNode(T.brand));

const muteBtn = app.querySelector<HTMLButtonElement>("#mute-btn")!;
const renderMute = (): void => {
  muteBtn.replaceChildren(
    svgIcon(state.muted ? "soundOff" : "soundOn", "ico ico-sm"),
    document.createTextNode(state.muted ? "Dźwięk wyłączony" : "Dźwięk włączony"),
  );
  muteBtn.title = state.muted ? T.muteOn : T.muteOff;
  muteBtn.setAttribute("aria-label", state.muted ? T.muteOn : T.muteOff);
};
muteBtn.addEventListener("click", () => {
  update({ muted: !state.muted });
  syncAudio();
  click();
});
let muted = state.muted;
subscribe(() => {
  if (state.muted === muted) return;
  muted = state.muted;
  renderMute();
});
renderMute();
syncAudio();
app.addEventListener("click", syncAudio, { once: true });

mountLights(app.querySelector<HTMLElement>(".lights")!);

app
  .querySelector(".offline")!
  .append(svgIcon("offline", "ico ico-sm"), document.createTextNode("Działa offline"));
const license = document.createElement("a");
license.href = "https://creativecommons.org/licenses/by/4.0/";
license.target = "_blank";
license.rel = "noopener noreferrer";
license.textContent = "CC BY 4.0";
app.querySelector(".credit")!.append(document.createTextNode(`${T.credit} · `), license);

mountSnow(app.querySelector<HTMLCanvasElement>(".snow-canvas")!);
mountRageBar(app.querySelector<HTMLElement>("#rage-slot")!);
initSceneManager(app.querySelector<HTMLElement>("#scene")!);
navigate(introScene());
