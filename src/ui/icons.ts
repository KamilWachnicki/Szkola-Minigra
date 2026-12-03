const ICONS = {
  brandTree: `
    <path d="M12 2.8v4m-2-2h4M7.5 9.5 4 13l3.5 3.5m9-7L20 13l-3.5 3.5M14 9l-4 8.5M8 21h8"/>
  `,
  soundOn: `
    <path d="M3 9h3.5l4.8-4v14l-4.8-4H3z" fill="currentColor" fill-opacity=".12"/>
    <path d="M15 8.5a5 5 0 0 1 0 7m2.8-9.8a9 9 0 0 1 0 12.6"/>
  `,
  soundOff: `
    <path d="M3 9h3.5l4.8-4v14l-4.8-4H3z" fill="currentColor" fill-opacity=".12"/>
    <path d="m15.4 9.2 5.6 5.6m0-5.6-5.6 5.6"/>
  `,
  shield: `
    <path d="M12 2.8c2.4 1.5 5 2.3 7 2.6v5.1c0 4.5-2.8 8-7 10.5-4.2-2.5-7-6-7-10.5V5.4c2-.3 4.6-1.1 7-2.6Z" fill="currentColor" fill-opacity=".12"/>
    <path d="M12 7.5v7m-3-5.3 6 3.6m0-3.6-6 3.6"/>
  `,
  coffee: `
    <path d="M5 10h12v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="currentColor" fill-opacity=".14"/>
    <path d="M17 11h1.5a2.8 2.8 0 0 1 0 5.6h-1.8M3 21h17M8 7c1.4-1.2-1.4-2.4 0-3.6M12.5 7c1.4-1.2-1.4-2.4 0-3.6"/>
  `,
  check: `
    <path d="M12 2.7 14.8 5l3.5.1 1 3.4 2.2 2.7-1.8 3 .1 3.5-3.4 1-2.8 2.2-3-1.7-3.5.1-1.1-3.4-2.4-2.6 1.5-3.2-.1-3.4 3.4-1.2z" fill="currentColor" fill-opacity=".12"/>
    <path d="m8.7 11.8 2.2 2.2 4.4-4.4"/>
  `,
  diploma: `
    <path d="M3.3 18V5.8a2 2 0 0 1 2-2h13.4a2 2 0 0 1 2 2V12M13 18H5.3a2 2 0 0 1-2-2m4.2-7.5h9m-9 4.3h4"/>
    <circle cx="17.5" cy="15.3" r="2.8" fill="currentColor" fill-opacity=".2"/>
    <path d="m16 17.8-1 3.5 2.5-1.4 2.5 1.4-1-3.5"/>
  `,
  crash: `
    <rect x="4" y="6" width="40" height="28" rx="5" fill="currentColor" fill-opacity=".08"/>
    <path d="M24 34v7m-9 0h18m-9-28v9m0 5v.1M8 11h5m-5 5h2"/>
  `,
  sparkle: `
    <path d="M12 2.5 14.15 9.85 21.5 12l-7.35 2.15L12 21.5l-2.15-7.35L2.5 12l7.35-2.15z" fill="currentColor" fill-opacity=".8" stroke-width="1"/>
    <path d="M19.5 3.3v3.4m-1.7-1.7h3.4" stroke-width="1.2"/>
  `,
  streak: `
    <path d="M13.8 2.7 5.5 13h5.3l-.9 8.3 8.6-10.9h-5.1z" fill="currentColor" fill-opacity=".22"/>
  `,
  snowflake: `
    <path d="M12 2.8v18.4M4 7.4l16 9.2M4 16.6l16-9.2M9.3 4.5 12 7.2l2.7-2.7M9.3 19.5l2.7-2.7 2.7 2.7M4.6 10.5l3.65-1-1-3.65m9.5 12.3-1-3.65 3.65-1M7.25 18.15l1-3.65-3.65-1m14.8-3-3.65-1 1-3.65"/>
  `,
  terminal: `
    <rect x="3" y="4.7" width="18" height="14.6" rx="3" fill="currentColor" fill-opacity=".09"/>
    <path d="m6.8 9.5 2.8 2.5-2.8 2.5m6.2 0h4.2"/>
  `,
  clock: `
    <circle cx="12" cy="13" r="8" fill="currentColor" fill-opacity=".1"/>
    <path d="M12 9v4l2.8 1.6M9.5 2.5h5m-2.5 0V5m6.1 2 1.6-1.6"/>
  `,
  gift: `
    <path d="M4.7 12.2v6.6A1.7 1.7 0 0 0 6.4 20.5h11.2a1.7 1.7 0 0 0 1.7-1.7v-6.6" fill="currentColor" fill-opacity=".16"/>
    <rect x="3" y="8.3" width="18" height="4" rx="1.3"/>
    <path d="M12 8.3v12.2M12 8.3H7.8a2.3 2.3 0 1 1 2.3-3.5zm0 0h4.2a2.3 2.3 0 1 0-2.3-3.5z"/>
  `,
  offline: `
    <rect x="2.8" y="4" width="18.4" height="13" rx="2.4"/>
    <path d="M8.2 21h7.6M12 17v4m-3-10.2 2 2 4-4"/>
  `,
};

export type IconName = keyof typeof ICONS;

const TASK_ART: Record<string, string> = {
  rudolf: `
    <path d="M15.5 18C10 15 8.5 10 9.7 5m31 0c1.2 5-.3 10-5.8 13M9.4 10.7 5 8.3m33.6 2.4L43 8.3M13 19.5c-3-3-6.5-2.5-8.5-1.6 1 4.3 4.5 6.2 8.2 5.6m22.5 0c3.7.6 7.2-1.3 8.2-5.6-2-.9-5.5-1.4-8.5 1.6"/>
    <path d="M24 16c7.9 0 12 5.3 12 12.7C36 36 31 42 24 42s-12-6-12-13.3C12 21.3 16.1 16 24 16Z" fill="currentColor" fill-opacity=".13"/>
    <path d="M19 26v1m10-1v1" stroke="#fff3dc" stroke-width="3"/>
    <ellipse cx="24" cy="34" rx="4.1" ry="3.1" fill="#ff746d" stroke="#ffaca2"/>
  `,
  choinka: `
    <path d="M24 4v6m-3-3h6"/>
    <path d="m24 13 9 12h-4l8 11H11l8-11h-4zm0 23v6" stroke="#a2dcbd" fill="#a2dcbd" fill-opacity=".12"/>
    <path d="M23 27h.1m3 5h.1m-4-12h.1" stroke="#ff9b91" stroke-width="3.3"/>
  `,
  komentarze: `
    <path d="M7 11h34v23H24l-8 7v-7H7z" fill="currentColor" fill-opacity=".1"/>
    <path d="m19 17-5 5 5 4.5m10-9.5 5 5-5 4.5m-3-10-4 11" stroke="#a2dcbd"/>
  `,
  licencja: `
    <path d="M5 15a4 4 0 0 1 4-4h10l4 4h16a4 4 0 0 1 4 4v15a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="currentColor" fill-opacity=".1"/>
    <rect x="19.3" y="24.8" width="9.4" height="8" rx="2" stroke="#a2dcbd"/>
    <path d="M21.3 24.7v-2a2.7 2.7 0 0 1 5.4 0v2" stroke="#a2dcbd"/>
  `,
  hotfix: `
    <rect x="5.5" y="8.5" width="37" height="31" rx="5" fill="currentColor" fill-opacity=".1"/>
    <path d="m12 18 7 6-7 6m12 0h11" stroke="#a2dcbd"/>
    <path d="M32.5 15.5h3" stroke="#ff9b91"/>
  `,
  petla: `
    <path d="M38.2 20.5A14.6 14.6 0 0 0 12 15M9.8 27.5A14.6 14.6 0 0 0 36 33"/>
    <path d="M37.8 12.8 39 21l-8.4-1.4M10.2 35.2 9 27l8.4 1.4" stroke="#a2dcbd"/>
    <path d="M24 20.5v7m-3-5.2 6 3.4m0-3.4-6 3.4" stroke="#ff9b91"/>
  `,
  warunek: `
    <path d="M24 5.5 42.5 24 24 42.5 5.5 24z" fill="currentColor" fill-opacity=".1"/>
    <path d="M19.7 19.7a4.3 4.3 0 1 1 6.3 3.8c-1.3.8-2 2-2 3.5m0 4.6v.1" stroke="#a2dcbd"/>
  `,
  trasa: `
    <path d="M8 26 24 11l16 15M13 23v16h22V23m-14 16v-9h6v9" fill="currentColor" fill-opacity=".1"/>
    <path d="M32 17v-6h5v11m-30 17h34" stroke="#a2dcbd"/>
    <path d="M24 20v4m-2-2h4" stroke="#ff9b91"/>
  `,
};

function renderIcon(markup: string, className: string, size: number): HTMLElement {
  const icon = document.createElement("span");
  icon.className = className;
  icon.setAttribute("aria-hidden", "true");
  icon.innerHTML = `<svg viewBox="0 0 ${size} ${size}" fill="none" stroke="currentColor" stroke-width="${size === 24 ? 1.6 : 2.2}" stroke-linecap="round" stroke-linejoin="round">${markup}</svg>`;
  return icon;
}

export function svgIcon(name: IconName, className = "ico"): HTMLElement {
  return renderIcon(ICONS[name], className, name === "crash" ? 48 : 24);
}

export function taskArtIcon(taskId: string): HTMLElement {
  const art = TASK_ART[taskId];
  return art ? renderIcon(art, "task-art-svg", 48) : svgIcon("sparkle", "task-art-svg");
}
