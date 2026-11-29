import { navigate, type Scene } from "../core/scene";
import { addRage, state, update } from "../core/store";
import type { Effect, Option } from "../core/types";
import { tasks } from "../tasks";
import { bad, click, good, jingle, pickup } from "../audio/sfx";
import { T } from "../data/texts.pl";
import { codeView } from "../ui/code-view";
import { santaSays } from "../ui/dialog";
import { button, el } from "../ui/dom";
import { startPickups } from "../ui/pickups";
import { gameOverScene } from "./game-over";
import { resultScene } from "./result";

export function taskScene(index: number): Scene {
  let timers: number[] = [];
  let idle = 0;
  let stopPickups: (() => void) | null = null;

  return {
    mount(root) {
      const task = tasks[index];
      update({ taskIndex: index });

      let done = false;
      let over = false;

      const screen = el("section", "screen task");
      screen.innerHTML = `
        <div class="task-head">
          <div>
            <span class="kicker"></span>
            <h1></h1>
          </div>
          <div class="art" aria-hidden="true"></div>
        </div>
        <div class="dialog-slot"></div>
        <div class="panel">
          <p class="prompt"></p>
          <div class="code-slot"></div>
          <div class="interact"></div>
        </div>
        <div class="feedback" aria-live="polite"></div>
        <div class="effects" aria-hidden="true"></div>
      `;
      screen.querySelector(".kicker")!.textContent = T.taskCounter(index + 1, tasks.length);
      screen.querySelector("h1")!.textContent = task.title;
      screen.querySelector(".art")!.textContent = task.art;
      screen.querySelector(".dialog-slot")!.append(santaSays(task.santa));
      screen.querySelector(".prompt")!.textContent = task.prompt;

      const gapIndex =
        task.kind === "fill-gap" ? task.code.findIndex((l) => l.includes("___")) : -1;
      screen.querySelector(".code-slot")!.append(codeView(task.code, task.codeTitle, gapIndex));

      const interact = screen.querySelector<HTMLElement>(".interact")!;
      const feedback = screen.querySelector<HTMLElement>(".feedback")!;
      const effects = screen.querySelector<HTMLElement>(".effects")!;

      const later = (fn: () => void, ms: number): void => {
        timers.push(window.setTimeout(fn, ms));
      };

      const setFeedback = (text: string, tone: "ok" | "bad" | "info" = "info"): void => {
        feedback.className = `feedback ${tone}`;
        feedback.textContent = text;
      };

      const lock = (): void => {
        interact.querySelectorAll<HTMLButtonElement>("button").forEach((b) => {
          b.disabled = true;
        });
      };

      const showEffect = (effect: Effect): void => {
        if (effect === "blue-screen") return;
        const text =
          effect === "xmas-loop"
            ? "🎄 La la la... choinka śpiewa w pętli nieskończonej! 🎶"
            : "🦌💃 Renifery tańczą makarenę. W pracy. W poniedziałek.";
        const bubble = el("div", "effect-bubble", text);
        effects.append(bubble);
        later(() => bubble.remove(), 3200);
      };

      const checkOver = (): void => {
        if (over || state.rage < 100) return;
        over = true;
        later(() => navigate(gameOverScene()), 1200);
      };

      const complete = (message: string): void => {
        if (done) return;
        done = true;
        lock();
        jingle();
        setFeedback(message, "ok");
        later(() => navigate(resultScene(index)), 1500);
      };

      const penalize = (rage: number, reaction: string): void => {
        if (state.shield) {
          update({ shield: false });
          setFeedback(`${T.shield} ${reaction}`, "ok");
          return;
        }
        bad();
        update({ mistakes: state.mistakes + 1 });
        addRage(rage);
        setFeedback(reaction, "bad");
        checkOver();
      };

      const pick = (opt: Option, node: HTMLButtonElement, onCorrect: () => void): void => {
        if (done || over) return;
        if (opt.correct) {
          node.classList.add("chosen");
          good();
          onCorrect();
          return;
        }
        node.disabled = true;
        node.classList.add("wrong");
        if (opt.effect) showEffect(opt.effect);
        penalize(opt.rage, opt.reaction);
      };

      const renderOptions = (options: Option[], onCorrect: () => void): void => {
        const wrap = el("div", "options");
        options.forEach((opt) => {
          const node = button(opt.label, "btn option");
          node.addEventListener("click", () => pick(opt, node, onCorrect));
          wrap.append(node);
        });
        interact.append(wrap);
      };

      if (task.kind === "choice" || task.kind === "fill-gap") {
        renderOptions(task.options, () => complete("Dobrze! Mikołaj kiwa głową. To dobry znak."));
      }

      if (task.kind === "sort") {
        let itemIndex = 0;
        const showItem = (): void => {
          if (done || over) return;
          if (itemIndex >= task.items.length) {
            complete("Wszystkie komentarze przejrzane. System oddycha.");
            return;
          }
          const item = task.items[itemIndex];
          interact.innerHTML = "";
          const card = el("div", "comment-card");
          card.append(el("code", "", item.text));
          const row = el("div", "row");
          const keep = button("Zostaw ✅", "btn keep");
          const remove = button("Usuń 🗑️", "btn danger");
          const decide = (keepIt: boolean): void => {
            keep.disabled = true;
            remove.disabled = true;
            if (keepIt === item.keep) {
              good();
              setFeedback(item.reaction, "ok");
            } else {
              penalize(15, item.reaction);
            }
            itemIndex += 1;
            later(showItem, 550);
          };
          keep.addEventListener("click", () => decide(true));
          remove.addEventListener("click", () => decide(false));
          row.append(keep, remove);
          card.append(row);
          interact.append(card);
        };
        showItem();
      }

      if (task.kind === "search") {
        let questionShown = false;
        const explorer = el("div", "explorer");
        const list = el("div", "file-list");
        const body = el("div", "file-body", "Wybierz plik z listy.");
        const showQuestion = (): void => {
          if (done || over) return;
          const question = el("div", "question");
          question.append(el("p", "prompt", task.question));
          interact.append(question);
          renderOptions(task.options, () =>
            complete("Hasło bezpieczne. Mikołaj wreszcie przestał dzwonić."),
          );
        };
        task.files.forEach((file) => {
          const node = button(file.name, "btn file");
          node.addEventListener("click", () => {
            if (done || over) return;
            click();
            list.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
            node.classList.add("active");
            body.innerHTML = "";
            const pre = el("pre", "file-content");
            pre.textContent = file.content.join("\n");
            body.append(pre);
            setFeedback(file.reaction, "info");
            if (file.password && !questionShown) {
              questionShown = true;
              later(showQuestion, 900);
            }
          });
          list.append(node);
        });
        explorer.append(list, body);
        interact.append(explorer);
      }

      if (task.kind === "order") {
        const picked: string[] = [];
        const sequence = el("ol", "sequence");
        const cards = el("div", "cards");
        const checkOrder = (): void => {
          const correct = task.cards.map((card) => card.id);
          if (picked.every((id, i) => id === correct[i])) {
            good();
            complete("Hotfix wdrożony. Prezenty lecą. Mikołaj płacze ze szczęścia.");
            return;
          }
          bad();
          update({ mistakes: state.mistakes + 1 });
          addRage(20);
          setFeedback("Zła kolejność. System wysłał prezenty... do zeszłego roku.", "bad");
          over = true;
          later(() => navigate(gameOverScene()), 1400);
        };
        task.cards.forEach((card) => {
          const node = button(card.label, "btn card");
          node.addEventListener("click", () => {
            if (done || over || node.disabled) return;
            click();
            node.disabled = true;
            picked.push(card.id);
            sequence.append(el("li", "", card.label));
            if (picked.length === task.cards.length) later(checkOrder, 400);
          });
          cards.append(node);
        });
        const grid = el("div", "order-grid");
        grid.append(cards, sequence);
        interact.append(grid);
      }

      root.append(screen);

      stopPickups = startPickups(screen, (kind) => {
        if (done || over) return;
        pickup();
        update({ bonuses: state.bonuses + 1 });
        if (kind === "coffee") {
          update({ coffees: state.coffees + 1 });
          addRage(-15);
          setFeedback(T.coffee, "ok");
        } else {
          update({ shield: true, memes: state.memes + 1 });
          setFeedback(T.meme, "ok");
        }
      });

      idle = window.setInterval(() => {
        if (done || over) return;
        addRage(1);
        checkOver();
      }, 6000);
    },

    unmount() {
      timers.forEach((timer) => clearTimeout(timer));
      timers = [];
      clearInterval(idle);
      stopPickups?.();
      stopPickups = null;
    },
  };
}
