/**
 * Estado compartilhado (mutável, sem re-render) entre o ScrollTrigger
 * da experiência e a cena 3D. Lido a cada frame dentro do useFrame.
 */
export const story = {
  /** 0 → 1 ao longo da seção fixada */
  progress: 0,
  /** ponteiro normalizado -1..1 */
  pointer: { x: 0, y: 0 },
  /** true quando a intro terminou (cena pode iniciar animação ambiente) */
  ready: false,
};

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** Progresso local de um intervalo [a, b] do progresso global */
export const range = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
