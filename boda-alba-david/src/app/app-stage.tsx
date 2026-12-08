import { useRef } from "react";

import { ViewStage } from "../components/organisms/view-stage";
import { useStageInput } from "../uses/use-stage-input";
import { useViewportScale } from "../uses/viewport-scale";
import { useViewNavigation } from "../uses/view-navigation-context";
import { AppShell } from "./styles";

// Sustituir por el valor del endpoint cuando esté disponible.
const numberOfGuests = 12;

export function AppStage() {
  const stageRef = useRef<HTMLElement>(null);
  const { next, prev } = useViewNavigation();
  useStageInput(stageRef, { next, prev });
  useViewportScale();

  return (
    <AppShell ref={stageRef}>
      <ViewStage numberOfGuests={numberOfGuests} />
    </AppShell>
  );
}
