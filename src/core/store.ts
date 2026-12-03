import type { GameState } from "./types";

function freshState(): GameState {
  return {
    rage: 15,
    shield: false,
    coffees: 0,
    memes: 0,
    taskIndex: 0,
    mistakes: 0,
    bonuses: 0,
    streak: 0,
    bestStreak: 0,
    muted: false,
    name: "",
  };
}

export function bumpStreak(): void {
  const next = state.streak + 1;
  update({ streak: next, bestStreak: Math.max(state.bestStreak, next) });
}

export let state: GameState = freshState();

type Listener = () => void;
const listeners = new Set<Listener>();

export function subscribe(fn: Listener): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function update(patch: Partial<GameState>): void {
  Object.assign(state, patch);
  listeners.forEach((fn) => fn());
}

export function addRage(delta: number): void {
  update({ rage: Math.min(100, Math.max(0, state.rage + delta)) });
}

export function resetRun(): void {
  state = { ...freshState(), muted: state.muted };
  listeners.forEach((fn) => fn());
}
