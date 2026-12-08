import type { ReactNode } from "react";

import { ViewNavigationContext } from "./view-navigation-context";
import { useViewNavigationState } from "./use-view-navigation-state";

export function ViewNavigationProvider({ children }: { children: ReactNode }) {
  const navigation = useViewNavigationState();
  return <ViewNavigationContext.Provider value={navigation}>{children}</ViewNavigationContext.Provider>;
}
