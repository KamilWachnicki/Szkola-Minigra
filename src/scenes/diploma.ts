import { navigate, type Scene } from "../core/scene";
import { resetRun, state } from "../core/store";
import { SCHOOL_URL, T } from "../data/texts.pl";
import { click } from "../audio/sfx";
import { button, el } from "../ui/dom";
import { introScene } from "./intro";

function titleFor(mistakes: number): string {
  if (mistakes <= 1) return "Junior Christmas Debugger";
  if (mistakes <= 4) return "Senior Panic Handler";
  return "Legenda Stack Overflow";
}

function drawDiploma(canvas: HTMLCanvasElement, name: string, title: string): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const W = canvas.width;
  const H = canvas.height;

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#0b1020");
  bg.addColorStop(1, "#141d33");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "rgba(255,255,255,0.3)";
  for (let i = 0; i < 70; i += 1) {
    const x = (i * 173) % W;
    const y = (i * 97) % H;
    const r = 1 + (i % 3);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "#f4c95d";
  ctx.lineWidth = 6;
  ctx.strokeRect(30, 30, W - 60, H - 60);
  ctx.strokeStyle = "rgba(244,201,93,0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(46, 46, W - 92, H - 92);

  ctx.textAlign = "center";
  ctx.fillStyle = "#93a4c3";
  ctx.font = "600 22px ui-monospace, monospace";
  ctx.fillText("MIKOŁAJSOFT · DZIAŁ IT", W / 2, 112);

  ctx.fillStyle = "#f4c95d";
  ctx.font = "700 54px ui-monospace, monospace";
  ctx.fillText("DYPLOM UKOŃCZENIA", W / 2, 186);

  ctx.fillStyle = "#e6edf7";
  ctx.font = "400 24px ui-monospace, monospace";
  ctx.fillText("Święty Kod i Zbuntowane Renifery", W / 2, 226);

  ctx.fillStyle = "#93a4c3";
  ctx.font = "400 20px ui-monospace, monospace";
  ctx.fillText("dla", W / 2, 290);

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 58px ui-monospace, monospace";
  ctx.fillText(name, W / 2, 356);

  ctx.strokeStyle = "#2a3a5a";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 250, 392);
  ctx.lineTo(W / 2 + 250, 392);
  ctx.stroke();

  ctx.fillStyle = "#22c55e";
  ctx.font = "700 30px ui-monospace, monospace";
  ctx.fillText(title, W / 2, 444);

  ctx.fillStyle = "#93a4c3";
  ctx.font = "400 20px ui-monospace, monospace";
  ctx.fillText("za naprawę 5 bugów przed rozdaniem prezentów", W / 2, 486);

  const date = new Date().toLocaleDateString("pl-PL");
  ctx.fillText(`Wydano: ${date}`, W / 2, 540);

  ctx.fillStyle = "#e6edf7";
  ctx.font = 'italic 40px "Segoe Script", "Comic Sans MS", cursive';
  ctx.fillText("Mikołaj", W / 2 + 250, 616);

  ctx.strokeStyle = "#93a4c3";
  ctx.beginPath();
  ctx.moveTo(W / 2 + 120, 636);
  ctx.lineTo(W / 2 + 380, 636);
  ctx.stroke();

  ctx.fillStyle = "#5b6b88";
  ctx.font = "400 16px ui-monospace, monospace";
  ctx.fillText("podpis Świętego", W / 2 + 250, 660);
  ctx.textAlign = "left";
  ctx.fillText("MikołajSoft v2.0", 66, H - 64);
  ctx.textAlign = "right";
  ctx.fillText("technik programista", W - 66, H - 64);
  ctx.textAlign = "center";
}

export function diplomaScene(): Scene {
  return {
    mount(root) {
      const name = state.name || "Anonimowy Debugger";
      const title = titleFor(state.mistakes);
      const screen = el("section", "screen diploma");

      const canvas = el("canvas");
      canvas.width = 1000;
      canvas.height = 700;
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", `Dyplom dla ${name}: ${title}`);
      drawDiploma(canvas, name, title);

      const wrap = el("div", "diploma-wrap");
      wrap.append(canvas);

      const download = button(T.download, "btn primary", () => {
        canvas.toBlob((blob) => {
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = `dyplom-${name.toLowerCase().replace(/[^a-z0-9]+/gi, "-")}.png`;
          link.click();
          window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        }, "image/png");
      });

      const replay = button(T.replay, "btn", () => {
        click();
        resetRun();
        navigate(introScene());
      });

      const center = el("div", "center");
      center.append(download, replay);

      const school = el("div", "school");
      school.append(el("span", "", T.schoolLabel));
      const link = el("a", "", T.schoolCta);
      link.href = SCHOOL_URL;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      school.append(link);

      screen.append(
        el("span", "kicker", "Dyplom gotowy"),
        wrap,
        center,
        school,
        el("p", "credit", T.credit),
      );
      root.append(screen);
    },
  };
}
