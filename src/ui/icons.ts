export type IconName =
  | "brandTree"
  | "soundOn"
  | "soundOff"
  | "shield"
  | "coffee"
  | "meme"
  | "check"
  | "diploma"
  | "crash"
  | "sparkle"
  | "streak";

const ICONS: Record<IconName, string> = {
  brandTree: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2L13.5 5.2L17 5.6L14.4 8L15.1 11.4L12 9.7L8.9 11.4L9.6 8L7 5.6L10.5 5.2L12 2Z" fill="#f5c451"/>
    <path d="M12 8L18 15H14.5L19.5 20H4.5L9.5 15H6L12 8Z" fill="#22c55e" stroke="#4ade80" stroke-width="1.2" stroke-linejoin="round"/>
    <rect x="10.5" y="20" width="3" height="2.5" rx="0.6" fill="#b45309"/>
  </svg>`,
  soundOn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fill-opacity="0.2"/>
    <path d="M15.5 8.5a5 5 0 0 1 0 7"/>
    <path d="M18.5 5.5a9 9 0 0 1 0 13"/>
  </svg>`,
  soundOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fill-opacity="0.15"/>
    <line x1="22" y1="9" x2="16" y2="15"/>
    <line x1="16" y1="9" x2="22" y2="15"/>
  </svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="currentColor" fill-opacity="0.2"/>
    <path d="M9 12l2 2 4-4"/>
  </svg>`,
  coffee: `<svg viewBox="0 0 24 24" fill="none" stroke="#f5c451" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M17 8h1.5a3 3 0 0 1 0 6H17"/>
    <path d="M4 8h13v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8z" fill="#f5c451" fill-opacity="0.2"/>
    <path d="M8 2.5c0 1.2 1 1.8 1 3"/>
    <path d="M12 2.5c0 1.2 1 1.8 1 3"/>
  </svg>`,
  meme: `<svg viewBox="0 0 24 24" fill="none" stroke="#4ade80" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="#22c55e" fill-opacity="0.2"/>
    <path d="M12 7.5l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4L12 7.5z" fill="#f5c451" stroke="#f5c451" stroke-width="1"/>
  </svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.16"/>
    <path d="M8.5 12.5l2.5 2.5 4.8-5"/>
  </svg>`,
  diploma: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="13" rx="2" fill="currentColor" fill-opacity="0.14"/>
    <path d="M7 8h10"/>
    <path d="M7 12h6"/>
    <circle cx="16.5" cy="15.5" r="2.5" fill="#f5c451" stroke="#f5c451"/>
    <path d="M15.2 17.8L14.5 22l2-1.2 2 1.2-.7-4.2"/>
  </svg>`,
  crash: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="6" y="10" width="52" height="38" rx="6" fill="currentColor" fill-opacity="0.12"/>
    <path d="M22 54h20"/>
    <path d="M32 48v6"/>
    <path d="M19 22l6 6m0-6l-6 6"/>
    <path d="M39 22l6 6m0-6l-6 6"/>
    <path d="M22 39c3-4 17-4 20 0"/>
  </svg>`,
  sparkle: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" fill="#f5c451"/>
  </svg>`,
  streak: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" fill="currentColor" fill-opacity="0.25"/>
  </svg>`,
};

const TASK_ART: Record<string, string> = {
  rudolf: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path d="M18 10c-2 6 0 12 4 16M14 14l5 2M46 10c2 6 0 12-4 16M50 14l-5 2" stroke="#d97706" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="32" cy="37" rx="15" ry="17" fill="#78350f" stroke="#b45309" stroke-width="2"/>
    <ellipse cx="15" cy="29" rx="5" ry="3" transform="rotate(-25 15 29)" fill="#92400e"/>
    <ellipse cx="49" cy="29" rx="5" ry="3" transform="rotate(25 49 29)" fill="#92400e"/>
    <circle cx="26" cy="33" r="2.5" fill="#f8fafc"/>
    <circle cx="38" cy="33" r="2.5" fill="#f8fafc"/>
    <circle cx="26.5" cy="33" r="1.1" fill="#0f172a"/>
    <circle cx="38.5" cy="33" r="1.1" fill="#0f172a"/>
    <circle cx="32" cy="43" r="5.5" fill="#ef4444" stroke="#fca5a5" stroke-width="1.5"/>
    <circle cx="30" cy="41" r="1.5" fill="#ffffff" fill-opacity="0.7"/>
  </svg>`,
  choinka: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path d="M32 6l2.4 5 5.5.8-4 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4-4-3.8 5.5-.8L32 6z" fill="#f5c451"/>
    <path d="M32 17L47 34h-7l9 14H15l9-14h-7l15-17z" fill="#15803d" stroke="#4ade80" stroke-width="2" stroke-linejoin="round"/>
    <rect x="28" y="48" width="8" height="9" rx="1.5" fill="#92400e"/>
    <circle cx="28" cy="30" r="2.5" fill="#ef4444"/>
    <circle cx="37" cy="38" r="2.5" fill="#f5c451"/>
    <circle cx="24" cy="42" r="2.5" fill="#38bdf8"/>
    <circle cx="34" cy="26" r="2" fill="#f5c451"/>
  </svg>`,
  komentarze: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <rect x="8" y="14" width="48" height="36" rx="8" fill="#0c1822" stroke="#4ade80" stroke-width="2"/>
    <path d="M24 27l-6 5 6 5" stroke="#f5c451" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M40 27l6 5-6 5" stroke="#f5c451" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M35 24l-6 16" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
  </svg>`,
  licencja: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path d="M10 18a4 4 0 0 1 4-4h12l4 5h20a4 4 0 0 1 4 4v23a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V18z" fill="#132938" stroke="#f5c451" stroke-width="2"/>
    <rect x="24" y="30" width="16" height="13" rx="3" fill="#ef4444" fill-opacity="0.22" stroke="#f5c451" stroke-width="2"/>
    <path d="M27 30v-3.5a5 5 0 0 1 10 0V30" stroke="#f5c451" stroke-width="2" stroke-linecap="round"/>
    <circle cx="32" cy="36.5" r="1.8" fill="#f5c451"/>
  </svg>`,
  hotfix: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <rect x="8" y="12" width="48" height="38" rx="8" fill="#0c1822" stroke="#ef4444" stroke-width="2"/>
    <path d="M18 27l7 5-7 5" stroke="#4ade80" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M29 37h15" stroke="#f5c451" stroke-width="3" stroke-linecap="round"/>
    <circle cx="46" cy="22" r="3" fill="#ef4444"/>
  </svg>`,
  petla: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path d="M46 24a16 16 0 1 0 3 14" stroke="#f5c451" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M49 16v10H39" stroke="#4ade80" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="32" cy="32" r="5" fill="#ef4444"/>
  </svg>`,
  warunek: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path d="M32 10l20 22-20 22-20-22 20-22z" fill="#132938" stroke="#f5c451" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M26 27c0-3.5 3-6 6-6s6 2.5 6 5.5c0 3-3 4.5-6 6.5v3" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
    <circle cx="32" cy="42" r="2" fill="#ef4444"/>
  </svg>`,
  trasa: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path d="M14 48h36" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M18 48V28l14-12 14 12v20" fill="#132938" stroke="#f5c451" stroke-width="2.4" stroke-linejoin="round"/>
    <rect x="27" y="34" width="10" height="14" rx="1.5" fill="#ef4444" fill-opacity="0.7" stroke="#f5c451" stroke-width="1.5"/>
  </svg>`,
};

export function svgIcon(name: IconName, className = "ico"): HTMLElement {
  const span = document.createElement("span");
  span.className = className;
  span.setAttribute("aria-hidden", "true");
  span.innerHTML = ICONS[name];
  return span;
}

export function taskArtIcon(taskId: string): HTMLElement {
  const span = document.createElement("span");
  span.className = "task-art-svg";
  span.setAttribute("aria-hidden", "true");
  span.innerHTML = TASK_ART[taskId] ?? ICONS.sparkle;
  return span;
}
