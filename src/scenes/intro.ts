import heroWorkshop from "../assets/workshop-storybook.webp";
import { click } from "../audio/sfx";
import { navigate, type Scene } from "../core/scene";
import { tasks } from "../tasks";
import { santaSays } from "../ui/dialog";
import { button, el } from "../ui/dom";
import { svgIcon } from "../ui/icons";
import { taskScene } from "./task";

export function introScene(): Scene {
  return {
    mount(root) {
      const screen = el("section", "screen intro");
      const hero = el("div", "intro-hero");
      const copy = el("div", "intro-copy");
      const kicker = el("span", "kicker");
      kicker.append(
        svgIcon("snowflake", "ico ico-sm"),
        document.createTextNode("Świąteczny quiz programistyczny"),
      );

      const title = el("h1");
      title.append(document.createTextNode("Święty Kod "), el("em", "", "i Zbuntowane Renifery"));

      const start = button("", "btn primary btn-icon start-btn", () => {
        click();
        navigate(taskScene(0));
      });
      start.append(svgIcon("gift"), document.createTextNode("Rozpocznij quiz"));

      const facts = el("ul", "facts");
      const taskCount = el("li", "fact");
      taskCount.append(svgIcon("terminal"), document.createTextNode(`${tasks.length} zadań`));
      const duration = el("li", "fact");
      duration.append(svgIcon("clock"), document.createTextNode("5–10 minut"));
      facts.append(taskCount, duration);

      copy.append(
        kicker,
        title,
        el(
          "p",
          "intro-lead",
          "System rozdawania prezentów się zepsuł. Pomóż Mikołajowi naprawić kod i wyślij sanie w trasę, zanim nadejdzie świt.",
        ),
        start,
        facts,
      );

      const art = el("div", "intro-illustration");
      const frame = el("div", "art-frame");
      const img = el("img");
      img.src = heroWorkshop;
      img.alt = "Mikołaj i Rudolf przy komputerze w świątecznym warsztacie";
      frame.append(img);
      const star = svgIcon("sparkle", "art-star");
      const seal = el("div", "art-seal");
      seal.setAttribute("aria-hidden", "true");
      seal.append(svgIcon("gift"));
      art.append(frame, star, seal);

      const guide = el("aside", "intro-guide");
      guide.append(
        santaSays(
          "Im bardziej się wściekam, tym mocniej sypie śnieg. Kawa mnie uspokaja, a tarcza chroni przed karą za jeden błąd.",
          "Wiadomość od Mikołaja",
        ),
      );
      const bonuses = el("div", "guide-icons");
      bonuses.setAttribute("aria-hidden", "true");
      bonuses.append(svgIcon("coffee"), svgIcon("shield"));
      guide.append(bonuses);

      hero.append(copy, art);
      screen.append(hero, guide);
      root.append(screen);
    },
  };
}
