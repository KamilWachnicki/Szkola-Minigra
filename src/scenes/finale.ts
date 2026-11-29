import { navigate, type Scene } from "../core/scene";
import { state, update } from "../core/store";
import { T } from "../data/texts.pl";
import { click } from "../audio/sfx";
import { santaSays } from "../ui/dialog";
import { button, el } from "../ui/dom";
import { svgIcon } from "../ui/icons";
import { diplomaScene } from "./diploma";

function buildConfetti(): HTMLElement {
  const wrap = el("div", "confetti");
  wrap.setAttribute("aria-hidden", "true");
  const colors = ["#f5c451", "#ef4444", "#22c55e", "#bae6fd"];
  for (let i = 0; i < 28; i += 1) {
    const piece = el("span", "confetti-piece");
    piece.style.left = `${(i * 3.6 + (i % 3)) % 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${(i % 7) * 0.14}s`;
    piece.style.animationDuration = `${2.6 + (i % 4) * 0.45}s`;
    wrap.append(piece);
  }
  return wrap;
}

export function finaleScene(): Scene {
  return {
    mount(root) {
      const screen = el("section", "screen finale");
      const hero = el("div", "hero");

      const artFrame = el("div", "hero-art");
      const img = document.createElement("img");
      img.src = "/art/finale-sleigh.jpg";
      img.alt = "Sanie Świętego Mikołaja lecące nad zaśnieżonymi dachami";
      artFrame.append(img);

      hero.append(
        artFrame,
        el("span", "kicker", "System Dystrybucji Prezentów 2.0 — online"),
        el("h1", "", "Prezenty dostarczone!"),
        el(
          "p",
          "",
          "Mikołaj dziękuje. Renifery wróciły do latania, choinka świeci poprawnie, a w kodzie nie ma już ani jednego mema. Prawie.",
        ),
      );

      const stats = el("div", "stats");
      stats.append(
        el("span", "", `Najlepsza seria: ${state.bestStreak}`),
        el("span", "", `Błędy: ${state.mistakes}`),
        el("span", "", `Kawy: ${state.coffees}`),
        el("span", "", `Tarcze: ${state.memes}`),
      );

      const field = el("div", "field");
      const label = el("label", "", T.nameLabel);
      label.htmlFor = "player-name";
      const input = el("input");
      input.id = "player-name";
      input.maxLength = 20;
      input.placeholder = T.namePlaceholder;
      input.autocomplete = "off";
      field.append(label, input);

      const submit = button("", "btn primary btn-icon", () => {
        const name = input.value.trim().slice(0, 20) || "Anonimowy Debugger";
        update({ name });
        click();
        navigate(diplomaScene());
      });
      submit.append(document.createTextNode("Odbierz dyplom "), svgIcon("diploma", "ico ico-sm"));

      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") submit.click();
      });

      const center = el("div", "center");
      center.append(submit);

      screen.append(
        buildConfetti(),
        hero,
        stats,
        santaSays(
          "Jeszcze jedno: wpisz imię, a wygeneruję dyplom. Nigdzie go nie zapisuję, obiecuję.",
        ),
        field,
        center,
        el("p", "credit", T.credit),
      );
      root.append(screen);
      input.focus();
    },
  };
}
