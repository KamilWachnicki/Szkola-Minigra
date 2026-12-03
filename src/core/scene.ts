export type Scene = {
  mount(root: HTMLElement): void;
  unmount?(): void;
};

let sceneRoot: HTMLElement | null = null;
let current: Scene | null = null;

export function initSceneManager(root: HTMLElement): void {
  sceneRoot = root;
}

export function navigate(scene: Scene): void {
  if (!sceneRoot) throw new Error("Scene manager not initialized");
  const isTransition = current !== null;
  current?.unmount?.();
  sceneRoot.innerHTML = "";
  current = scene;
  sceneRoot.scrollTop = 0;
  scene.mount(sceneRoot);
  window.scrollTo({ top: 0 });
  if (isTransition) {
    const heading = sceneRoot.querySelector<HTMLElement>("h1");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }
}
