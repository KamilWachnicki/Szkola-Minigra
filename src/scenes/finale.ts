import { navigate, type Scene } from "../core/scene";
import { state, update } from "../core/store";
import { T } from "../data/texts.pl";
import { click } from "../audio/sfx";
import { santaSays } from "../ui/dialog";
import { button, el } from "../ui/dom";
import { diplomaScene } from "./diploma";

export function finaleScene(): Scene {
  return {
    mount(root) {
      const screen = el("section", "screen finale");
      const hero = el("div", "hero");
      hero.append(
        el("div", "art-row", "🎅🛷🎁"),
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
        el("span", "", `Błędy: ${state.mistakes}`),
        el("span", "", `Bonusy: ${state.bonuses}`),
        el("span", "", `Kawy: ${state.coffees}`),
        el("span", "", `Memy: ${state.memes}`),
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

      const submit = button("Odbierz dyplom 🎓", "btn primary", () => {
        const name = input.value.trim().slice(0, 20) || "Anonimowy Debugger";
        update({ name });
        click();
        navigate(diplomaScene());
      });

      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") submit.click();
      });

      const center = el("div", "center");
      center.append(submit);

      screen.append(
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
