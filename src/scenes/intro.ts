import { navigate, type Scene } from "../core/scene";
import { T } from "../data/texts.pl";
import { click } from "../audio/sfx";
import { santaSays } from "../ui/dialog";
import { button, el } from "../ui/dom";
import { taskScene } from "./task";

export function introScene(): Scene {
  return {
    mount(root) {
      const screen = el("section", "screen intro");
      const hero = el("div", "hero");
      hero.append(
        el("div", "art-row", "🎅🦌🎄"),
        el("span", "kicker", "Minigra o zawodzie technik programista"),
        el("h1", "", "Święty Kod i Zbuntowane Renifery"),
        el(
          "p",
          "",
          "Mikołaj zamówił System Dystrybucji Prezentów 2.0. Programista przypadkiem wgrał do kodu memy, koty i komentarze z internetu. Napraw 5 bugów, zanim skończy się cierpliwość Świętego.",
        ),
      );

      const facts = el("div", "facts");
      ["5 zadań", "5–8 minut", "Bez instalacji", "Działa offline"].forEach((text) => {
        facts.append(el("span", "fact", text));
      });

      const start = button("Zaczynam debugować →", "btn primary", () => {
        click();
        navigate(taskScene(0));
      });
      const center = el("div", "center");
      center.append(start);

      screen.append(
        hero,
        facts,
        santaSays(
          "Pamiętaj: zły wybór podnosi moją wściekłość. Kawa ją obniża, a mem daje tarczę na jeden błąd. Dźwięk włączysz przyciskiem w prawym górnym rogu.",
        ),
        center,
        el("p", "credit", `MikołajSoft ${T.version} · ${T.credit}`),
      );
      root.append(screen);
    },
  };
}
