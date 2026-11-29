import { navigate, type Scene } from "../core/scene";
import { state } from "../core/store";
import { tasks } from "../tasks";
import { T } from "../data/texts.pl";
import { santaSays } from "../ui/dialog";
import { button, el } from "../ui/dom";
import { svgIcon } from "../ui/icons";
import { finaleScene } from "./finale";
import { taskScene } from "./task";

export function resultScene(index: number): Scene {
  return {
    mount(root) {
      const task = tasks[index];
      const screen = el("section", "screen result");
      const kicker = el("span", "kicker");
      kicker.append(
        svgIcon("check", "ico ico-sm"),
        document.createTextNode(`Zadanie ${index + 1} ukończone`),
      );

      screen.append(
        kicker,
        el("h1", "", "Bug naprawiony"),
        santaSays(
          `„${task.title}” — naprawione. Mikołaj jeszcze nie dziękuje, ale już nie krzyczy.`,
        ),
      );

      const fact = el("div", "funfact");
      fact.append(el("span", "", "Tak wygląda to w pracy programisty"), el("p", "", task.funFact));

      const stats = el("div", "stats");
      stats.append(
        el("span", "", `Seria: ${state.streak} (rekord: ${state.bestStreak})`),
        el("span", "", `Błędy: ${state.mistakes}`),
        el("span", "", `Kawy: ${state.coffees}`),
        el("span", "", `Tarcze: ${state.memes}`),
      );

      const next = button(
        index + 1 < tasks.length ? "Następne zadanie →" : "Finał →",
        "btn primary",
        () => {
          navigate(index + 1 < tasks.length ? taskScene(index + 1) : finaleScene());
        },
      );

      const center = el("div", "center");
      center.append(next);
      screen.append(fact, stats, center, el("p", "credit", T.credit));
      root.append(screen);
    },
  };
}
