// Valores das animações, iguais aos do protótipo.
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const REVEAL_DURATION = 0.6;
export const REVEAL_DISTANCE = 16;
export const STAGGER_DELAY = 0.1;

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
