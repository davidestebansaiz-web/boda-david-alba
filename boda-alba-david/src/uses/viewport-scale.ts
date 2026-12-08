import { useEffect } from "react";

const DESKTOP_REFERENCE = { width: 1280, height: 820 };
const MOBILE_REFERENCE = { width: 390, height: 844 };
const MOBILE_MAX_WIDTH = 640;
const DESKTOP_RANGE: [number, number] = [0.75, 2.2];
const MOBILE_RANGE: [number, number] = [0.85, 1.4];
const BASE_FONT_SIZE_PX = 16;

/**
 * Factor de escala de la interfaz y del zoom de cámara respecto al tamaño de referencia
 * en el que se calibró el diseño (1280x820 escritorio, 390x844 móvil).
 */
export function computeViewportScale(width: number, height: number): number {
  const isMobile = width <= MOBILE_MAX_WIDTH;
  const reference = isMobile ? MOBILE_REFERENCE : DESKTOP_REFERENCE;
  const [min, max] = isMobile ? MOBILE_RANGE : DESKTOP_RANGE;
  const raw = Math.min(width / reference.width, height / reference.height);
  return Math.min(Math.max(raw, min), max);
}

/** Escala el `font-size` raíz: toda la UI en rem sigue el tamaño de la ventana. */
export function useViewportScale(): void {
  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const scale = computeViewportScale(window.innerWidth, window.innerHeight);
      root.style.fontSize = `${(BASE_FONT_SIZE_PX * scale).toFixed(3)}px`;
    };
    apply();
    window.addEventListener("resize", apply);
    return () => {
      window.removeEventListener("resize", apply);
      root.style.fontSize = "";
    };
  }, []);
}
