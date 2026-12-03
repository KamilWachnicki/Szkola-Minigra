import { gameOverSound } from "../audio/sfx";
import { navigate, type Scene } from "../core/scene";
import { state, update } from "../core/store";
import { tasks } from "../tasks";
import { T } from "../data/texts.pl";
import { button, el } from "../ui/dom";
import { svgIcon } from "../ui/icons";
import { taskScene } from "./task";

export function gameOverScene(): Scene {
  return {
    mount(root) {
      const task = tasks[state.taskIndex];
      const screen = el("section", "screen bsod");
      const sad = svgIcon("crash", "sad-ico");
      const title = el("h1", "", "Sanie wstrzymane");
      const msg = el("p", "", "Wściekłość Świętego osiągnęła 100%. Prezenty wstrzymane.");
      const err = el("pre", "");
      err.textContent = [
        "ERROR: SANTA_PATIENCE_EXCEEDED",
        `TASK: ${task.title}`,
        `MISTAKES: ${state.mistakes}`,
        "",
        "> renifery_panikuja()",
        "> choinka_placze()",
        "> kawa_pusta()",
        "",
        "Bez paniki. W pracy też się zdarza. Wracasz do tego samego zadania.",
      ].join("\n");

      const retry = button(T.retry, "btn primary", () => {
        update({ rage: 60, shield: false });
        navigate(taskScene(state.taskIndex));
      });

      const center = el("div", "center");
      center.append(retry);
      screen.append(sad, title, msg, err, center);
      root.append(screen);
      gameOverSound();
    },
  };
}
