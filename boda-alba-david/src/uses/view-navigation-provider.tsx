import type { ReactNode } from "react";

import { useAccess } from "../access";
import { ViewNavigationContext } from "./view-navigation-context";
import { useViewNavigationState } from "./use-view-navigation-state";
import { VIEW_LOCK_MS, VIEWS } from "./views";

export function ViewNavigationProvider({ children }: { children: ReactNode }) {
  const { isUnlocked } = useAccess();
  const navigation = useViewNavigationState(VIEW_LOCK_MS, isUnlocked ? VIEWS.length - 1 : 0);
  return <ViewNavigationContext.Provider value={navigation}>{children}</ViewNavigationContext.Provider>;
}
