import { useTranslation } from "../../../i18n";
import type { ReactNode } from "react";

import { useViewNavigation } from "../../../uses/view-navigation-context";
import { VIEWS, type ViewId } from "../../../uses/views";
import { BottomMenu } from "../../molecules/bottom-menu";
import { LanguageSelector } from "../../molecules/language-selector";
import { ProgressIndicator } from "../../molecules/progress-indicator";
import { TopPill } from "../../molecules/top-pill";
import { WeddingAttendance } from "../../molecules/wedding-attendance";
import { WeddingIntro } from "../../molecules/wedding-intro";
import { WeddingTravel } from "../../molecules/wedding-travel";
import { WeddingSchedule } from "../../molecules/wedding-schedule";
import { WeddingSoundtrack } from "../../molecules/wedding-soundtrack";
import { WeddingChats } from "../wedding-chats";
import { WeddingScene } from "../wedding-scene";
import { HomeGlow, SceneOverlay, ViewLayer, ViewSlot, VisuallyHidden } from "./styles";

const VIEW_CONTENT: Record<ViewId, () => ReactNode> = {
  inicio: () => <WeddingIntro />,
  mensajes: () => <WeddingChats />,
  horarios: () => <WeddingSchedule />,
  "como-llegar": () => <WeddingTravel />,
  asistencia: () => <WeddingAttendance />,
  "banda-sonora": () => <WeddingSoundtrack />,
};

type ViewStageProps = {
  numberOfGuests: number;
};

/** Capas del escenario: escena 3D, velo translúcido, contenido de la vista y cromo fijo. */
export function ViewStage({ numberOfGuests }: ViewStageProps) {
  const { activeIndex, activeView, previousIndex, direction, goTo } = useViewNavigation();
  const { t } = useTranslation();

  return (
    <>
      <HomeGlow $visible={activeIndex === 0} aria-hidden="true" />
      <WeddingScene numberOfGuests={numberOfGuests} viewId={activeView.id} />
      <SceneOverlay $opacity={activeView.overlay} aria-hidden="true" data-testid="scene-overlay" />
      <ViewLayer>
        {VIEWS.map((view, index) => {
          // Solo se montan la vista activa, sus vecinas y la que acaba de salir (evita canvases ocultos).
          const isMounted = Math.abs(index - activeIndex) <= 1 || index === previousIndex;
          if (!isMounted) return null;
          const isActive = index === activeIndex;
          return (
            <ViewSlot
              $direction={direction}
              $isActive={isActive}
              $offset={index < activeIndex ? -1 : 1}
              aria-hidden={isActive ? undefined : true}
              data-testid={`view-${view.id}`}
              data-view={view.id}
              inert={!isActive}
              key={view.id}
            >
              {VIEW_CONTENT[view.id]()}
            </ViewSlot>
          );
        })}
      </ViewLayer>
      <TopPill />
      <LanguageSelector />
      <ProgressIndicator activeIndex={activeIndex} total={VIEWS.length} />
      <BottomMenu activeIndex={activeIndex} onSelect={goTo} />
      <VisuallyHidden aria-live="polite" role="status">
        {t("common.viewStatus", { view: t(`views.${activeView.id}`) })}
      </VisuallyHidden>
    </>
  );
}
