import { el } from "./dom";

export function codeView(
  lines: string[],
  title = "system-prezentow.ts",
  highlight?: number,
): HTMLElement {
  const win = el("div", "code-window");
  const bar = el("div", "code-bar");
  const dots = el("span", "dots", "● ● ●");
  dots.setAttribute("aria-hidden", "true");
  bar.append(dots, el("span", "code-title", title));

  const body = el("div", "code-body");
  lines.forEach((line, index) => {
    const row = el("div", "code-line");
    if (index === highlight) row.classList.add("gap");
    row.append(el("span", "ln", String(index + 1)), el("span", "code-text", line || " "));
    body.append(row);
  });

  win.append(bar, body);
  return win;
}
