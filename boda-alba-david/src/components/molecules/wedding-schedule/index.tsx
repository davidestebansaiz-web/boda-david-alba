import { PillButton } from "../../atoms/pill-button";
import { Panel } from "../../atoms/panel";
import { SectionEyebrow, SectionHeading } from "../../atoms/section-heading";
import { useViewNavigation } from "../../../uses/view-navigation-context";
import {
  FooterScript,
  ScheduleFooter,
  ScheduleScroll,
  Timeline,
  TimelineItem,
  TimelineLabel,
  TimelineMarker,
  TimelineTime,
} from "./styles";

const WEDDING_SCHEDULE = [
  { title: "Recepción", detail: "Bienvenida y llegada de invitados" },
  { title: "Ceremonia", detail: "El momento de decir «sí, quiero»" },
  { title: "Cóctel", detail: "Brindis, música y algo rico para compartir" },
  { title: "Comida", detail: "Nos sentamos a celebrar alrededor de la mesa" },
  { title: "Fiesta", detail: "Baile, abrazos y muchas ganas de pasarlo bien" },
  { title: "Autobús", detail: "Vuelta con tranquilidad al final de la noche" },
];

export function WeddingSchedule() {
  const { goTo } = useViewNavigation();

  return (
    <Panel aria-labelledby="schedule-title" data-testid="schedule-panel">
      <SectionEyebrow>El plan del día</SectionEyebrow>
      <SectionHeading id="schedule-title">Horarios</SectionHeading>
      <ScheduleScroll data-scrollable data-testid="schedule-scroll">
        <Timeline>
          {WEDDING_SCHEDULE.map((item) => (
            <TimelineItem key={item.title}>
              <TimelineMarker aria-hidden="true" />
              <div>
                <TimelineLabel>{item.title}</TimelineLabel>
                <p>{item.detail}</p>
              </div>
              <TimelineTime>Por confirmar</TimelineTime>
            </TimelineItem>
          ))}
        </Timeline>
      </ScheduleScroll>
      <ScheduleFooter>
        <FooterScript>Confirma tu asistencia</FooterScript>
        <PillButton onClick={() => goTo("asistencia")}>Ir al formulario</PillButton>
      </ScheduleFooter>
    </Panel>
  );
}
