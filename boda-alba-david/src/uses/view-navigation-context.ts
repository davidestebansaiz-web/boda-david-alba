import { createContext, useContext } from "react";

import type { ViewNavigation } from "./use-view-navigation-state";

export const ViewNavigationContext = createContext<ViewNavigation | null>(null);

export function useViewNavigation(): ViewNavigation {
  const value = useContext(ViewNavigationContext);
  if (!value) throw new Error("useViewNavigation debe usarse dentro de ViewNavigationProvider");
  return value;
}
