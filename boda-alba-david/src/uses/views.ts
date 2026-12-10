export const VIEWS = [
  { id: "inicio", label: "Inicio", overlay: 0 },
  { id: "mensajes", label: "Mensajes", overlay: 0.22 },
  { id: "horarios", label: "Horarios", overlay: 0.5 },
  { id: "como-llegar", label: "Cómo llegar", overlay: 0.5 },
  { id: "asistencia", label: "Asistencia", overlay: 0.45 },
  { id: "banda-sonora", label: "Banda sonora", overlay: 0.5 },
] as const;

export type ViewId = (typeof VIEWS)[number]["id"];
export type ViewDefinition = (typeof VIEWS)[number];

export const MENU_VIEWS = VIEWS.filter((view) => view.id !== "inicio");

export const VIEW_LOCK_MS = 700;

export function viewIndexFromId(id: string): number {
  return VIEWS.findIndex((view) => view.id === id);
}

/** Índice de la vista que corresponde a un hash (`#horarios`); 0 (Inicio) si no coincide. */
export function viewIndexFromHash(hash: string): number {
  const index = viewIndexFromId(hash.replace(/^#/, ""));
  return index === -1 ? 0 : index;
}

export function hashFromViewIndex(index: number): string {
  return index <= 0 ? "" : `#${VIEWS[index].id}`;
}
