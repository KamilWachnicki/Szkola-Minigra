import { el } from "./dom";

const TOKEN_RE =
  /(\/\/.*$|#.*$|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\b(?:const|let|var|export|function|return|true|false|null|delete|if|else|for|while|git|npm)\b|\b\d+\b|___)/g;

function highlightLine(line: string): DocumentFragment {
  const frag = document.createDocumentFragment();
  if (!line) {
    frag.append(document.createTextNode(" "));
    return frag;
  }

  let last = 0;
  for (const match of line.matchAll(TOKEN_RE)) {
    const idx = match.index ?? 0;
    if (idx > last) {
      frag.append(document.createTextNode(line.slice(last, idx)));
    }
    const token = match[0];
    let cls = "tok-kw";
    if (token.startsWith("//") || token.startsWith("#")) cls = "tok-com";
    else if (token.startsWith('"') || token.startsWith("'")) cls = "tok-str";
    else if (token === "___") cls = "tok-gap";
    else if (/^\d+$/.test(token)) cls = "tok-num";

    frag.append(el("span", cls, token));
    last = idx + token.length;
  }

  if (last < line.length) {
    frag.append(document.createTextNode(line.slice(last)));
  }
  return frag;
}

export function codeView(
  lines: string[],
  title = "system-prezentow.ts",
  highlight?: number,
): HTMLElement {
  const win = el("div", "code-window");
  const bar = el("div", "code-bar");
  const dots = el("span", "dots");
  dots.setAttribute("aria-hidden", "true");
  dots.append(el("span", "dot red"), el("span", "dot gold"), el("span", "dot green"));
  bar.append(dots, el("span", "code-title", title));

  const body = el("div", "code-body");
  lines.forEach((line, index) => {
    const row = el("div", "code-line");
    if (index === highlight) row.classList.add("gap");
    const codeText = el("span", "code-text");
    codeText.append(highlightLine(line));
    const lineNumber = el("span", "ln", String(index + 1));
    lineNumber.setAttribute("aria-hidden", "true");
    row.append(lineNumber, codeText);
    body.append(row);
  });

  win.append(bar, body);
  return win;
}
