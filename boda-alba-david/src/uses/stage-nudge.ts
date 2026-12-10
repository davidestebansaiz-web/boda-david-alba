export const WHEEL_NUDGE_MAX_PX = 100;
export const TOUCH_NUDGE_MAX_PX = 100;
export const NUDGE_RELEASE_MS = 140;

const NUDGE_VAR = "--view-nudge";
const NUDGE_LIVE_ATTR = "data-nudge-live";

/** Desplazamiento con resistencia: crece rápido al principio y tiende a `max` (efecto elástico). */
export function rubberBand(delta: number, max: number, softness: number): number {
  return Math.sign(delta) * max * (1 - Math.exp(-Math.abs(delta) / softness));
}

function prefersReducedMotion(): boolean {
  return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Empuja las vistas unos píxeles mientras el usuario hace scroll (sin cambiar de vista).
 * `live` desactiva la transición CSS para seguir al dedo; al soltar, vuelve con muelle.
 */
export function createStageNudge(stage: HTMLElement) {
  const apply = (px: number, live: boolean) => {
    if (prefersReducedMotion()) return;
    if (live) stage.setAttribute(NUDGE_LIVE_ATTR, "");
    else stage.removeAttribute(NUDGE_LIVE_ATTR);
    stage.style.setProperty(NUDGE_VAR, `${px.toFixed(1)}px`);
  };

  return {
    /** Sigue el gesto: `px` positivo empuja las vistas hacia abajo. */
    set: (px: number) => apply(px, true),
    /** Devuelve las vistas a su sitio con transición. */
    release: () => apply(0, false),
  };
}
