export type Effect = "xmas-loop" | "blue-screen" | "dance";

export type Option = {
  id: string;
  label: string;
  correct: boolean;
  rage: number;
  reaction: string;
  effect?: Effect;
};

export type SortItem = {
  text: string;
  keep: boolean;
  reaction: string;
};

export type ExplorerFile = {
  name: string;
  content: string[];
  password?: boolean;
  reaction: string;
};

type TaskBase = {
  id: string;
  title: string;
  art: string;
  santa: string;
  prompt: string;
  funFact: string;
  code: string[];
  codeTitle?: string;
};

export type Task = TaskBase &
  (
    | { kind: "choice"; options: Option[] }
    | { kind: "fill-gap"; options: Option[] }
    | { kind: "sort"; items: SortItem[] }
    | { kind: "search"; files: ExplorerFile[]; question: string; options: Option[] }
    | { kind: "order"; cards: { id: string; label: string }[]; correctOrder: string[] }
  );

export type GameState = {
  rage: number;
  shield: boolean;
  coffees: number;
  memes: number;
  taskIndex: number;
  mistakes: number;
  bonuses: number;
  streak: number;
  bestStreak: number;
  muted: boolean;
  name: string;
};
