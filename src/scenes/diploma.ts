import { navigate, type Scene } from "../core/scene";
import { resetRun, state } from "../core/store";
import { SCHOOL_URL, T } from "../data/texts.pl";
import { tasks } from "../tasks";
import { click } from "../audio/sfx";
import { button, el } from "../ui/dom";
import { introScene } from "./intro";

function titleFor(mistakes: number): string {
  if (mistakes <= 2) return "Junior Christmas Debugger";
  if (mistakes <= 5) return "Senior Panic Handler";
  return "Legenda Stack Overflow";
}

function drawSeal(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.save();
  ctx.fillStyle = "#a93030";
  ctx.beginPath();
  for (let i = 0; i < 16; i += 1) {
    const angle = (i * Math.PI) / 8;
    const r = i % 2 === 0 ? 34 : 29;
    const px = x + Math.cos(angle) * r;
    const py = y + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#e9c88c";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(x, y, 22, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(245,196,81,0.7)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#ffe4ac";
  ctx.font = "700 13px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("100%", x, y - 5);
  ctx.font = "600 9px ui-monospace, monospace";
  ctx.fillText("OK", x, y + 8);
  ctx.restore();
}

function drawDiploma(canvas: HTMLCanvasElement, name: string, title: string): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const W = canvas.width;
  const H = canvas.height;

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#284b3c");
  bg.addColorStop(1, "#122921");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W / 2, 190, 20, W / 2, 190, 360);
  glow.addColorStop(0, "rgba(240, 212, 150, 0.12)");
  glow.addColorStop(1, "rgba(240, 212, 150, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "rgba(255,255,255,0.32)";
  for (let i = 0; i < 70; i += 1) {
    const x = (i * 173) % W;
    const y = (i * 97) % H;
    const r = 1 + (i % 3);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "#e9c88c";
  ctx.lineWidth = 6;
  ctx.strokeRect(30, 30, W - 60, H - 60);
  ctx.strokeStyle = "rgba(245,196,81,0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(46, 46, W - 92, H - 92);

  // Festive corner ornaments
  const corners: Array<[number, number]> = [
    [46, 46],
    [W - 46, 46],
    [46, H - 46],
    [W - 46, H - 46],
  ];
  corners.forEach(([cx, cy], idx) => {
    ctx.fillStyle = idx % 2 === 0 ? "#af3735" : "#648f70";
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#e9c88c";
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  ctx.textAlign = "center";
  ctx.fillStyle = "#d5e0cd";
  ctx.font = "600 20px ui-monospace, monospace";
  ctx.fillText("MIKOŁAJSOFT · DZIAŁ IT", W / 2, 98);

  ctx.fillStyle = "#f0d496";
  ctx.font = '700 51px "Noto Serif", Georgia, serif';
  ctx.fillText("DYPLOM UKOŃCZENIA", W / 2, 166);

  ctx.fillStyle = "#fff6e2";
  ctx.font = "400 23px system-ui, sans-serif";
  ctx.fillText("Święty Kod i Zbuntowane Renifery", W / 2, 206);

  ctx.fillStyle = "#d5e0cd";
  ctx.font = "400 20px system-ui, sans-serif";
  ctx.fillText("dla", W / 2, 266);

  ctx.fillStyle = "#fff6e2";
  ctx.font = '700 59px "Noto Serif", Georgia, serif';
  ctx.fillText(name, W / 2, 332, W - 158);

  ctx.strokeStyle = "rgba(240, 212, 150, 0.55)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 250, 362);
  ctx.lineTo(W / 2 + 250, 362);
  ctx.stroke();

  ctx.fillStyle = "#f0d496";
  ctx.font = "700 27px system-ui, sans-serif";
  ctx.fillText(title, W / 2, 412);

  ctx.fillStyle = "#d5e0cd";
  ctx.font = "400 19px system-ui, sans-serif";
  ctx.fillText(`za naprawę ${tasks.length} bugów przed rozdaniem prezentów`, W / 2, 452);

  const date = new Date().toLocaleDateString("pl-PL");
  ctx.fillText(`Wydano: ${date}`, W / 2, 496);

  drawSeal(ctx, 190, 580);

  ctx.fillStyle = "#fff6e2";
  ctx.font = 'italic 38px "Noto Serif", Georgia, serif';
  ctx.fillText("Mikołaj", W / 2 + 230, 574);

  ctx.strokeStyle = "rgba(240, 212, 150, 0.6)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(W / 2 + 110, 592);
  ctx.lineTo(W / 2 + 350, 592);
  ctx.stroke();

  ctx.fillStyle = "#d5e0cd";
  ctx.font = "400 16px system-ui, sans-serif";
  ctx.fillText("podpis Świętego", W / 2 + 230, 616);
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
          const fileName = name
            .toLowerCase()
            .replace(/[^\p{L}\p{N}]+/gu, "-")
            .replace(/^-|-$/g, "");
          link.download = fileName ? `dyplom-${fileName}.png` : "dyplom.png";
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

      screen.append(el("h1", "", "Twój dyplom"), wrap, center, school);
      root.append(screen);
    },
  };
}
