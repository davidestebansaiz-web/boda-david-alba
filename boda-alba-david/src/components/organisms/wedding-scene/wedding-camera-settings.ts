import type { ViewId } from "../../../uses/views";

export const WEDDING_CAMERA_ZOOM = 450;
export const WEDDING_MOBILE_CAMERA_ZOOM = 220;
export const WEDDING_CAMERA_POSITION: [number, number, number] = [6.22, 3.69, 6];
export const WEDDING_CAMERA_TARGET: [number, number, number] = [-0.2, -1.4, -0.1];

export type ViewCameraPreset = {
  zoom: number;
  target: [number, number, number];
};

type ViewCameraPresets = Record<ViewId, { desktop: ViewCameraPreset; mobile: ViewCameraPreset }>;

/**
 * Zoom ortográfico y punto de mira por vista. `inicio` es el encuadre original; el resto hace
 * zoom a la casa y solo cambia el recorte. Objeto mutable: el lil-gui (solo en desarrollo)
 * edita estos valores en vivo para ajustarlos.
 */
export const VIEW_CAMERA_PRESETS: ViewCameraPresets = {
  inicio: {
    desktop: { zoom: 168, target: [-0.3, -0.98, -0.35] },
    mobile: { zoom: 156, target: [-0.14, -1.32, -0.23] },
  },
  mensajes: {
    desktop: { zoom: 410, target: [-0.71, -1.32, 0.37] },
    mobile: { zoom: 300, target: [0, -1.78, 0] },
  },
  horarios: {
    desktop: { zoom: 450, target: [-0.12, -1.01, -0.5] },
    mobile: { zoom: 250, target: [0.02, -1.55, -0.21] },
  },
  "como-llegar": {
    desktop: { zoom: 450, target: [-0.12, -1.01, -0.5] },
    mobile: { zoom: 250, target: [0.02, -1.55, -0.21] },
  },
  asistencia: {
    desktop: { zoom: 420, target: [0.75, -1.34, -1.15] },
    mobile: { zoom: 240, target: [0.74, -2.05, -0.54] },
  },
  "banda-sonora": {
    desktop: { zoom: 420, target: [0.18, -1.3, -0.59] },
    mobile: { zoom: 250, target: [0.17, -1.9, -0.07] },
  },
};
