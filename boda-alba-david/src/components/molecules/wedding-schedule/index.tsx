import { PillLink } from "../../atoms/pill-button";
import { Panel } from "../../atoms/panel";
import { ATTENDANCE_FORM_URL } from "../../../shared/wedding-data";
import { SectionEyebrow, SectionHeading } from "../../atoms/section-heading";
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
  { title: "Recepción", detail: "Bienvenida y llegada de invitados", time: "12:00" },
  { title: "Ceremonia", detail: "El momento de decir «sí, quiero»", time: "12:30" },
  { title: "Cóctel", detail: "Brindis, música y algo rico para compartir", time: "13:30" },
  { title: "Comida", detail: "Nos sentamos a celebrar alrededor de la mesa", time: "15:30" },
  { title: "Fiesta", detail: "Baile, abrazos y muchas ganas de pasarlo bien", time: "17:00" },
  { title: "Autobús", detail: "Vuelta con tranquilidad al final de la noche", time: "Por confirmar" },
];

export function WeddingSchedule() {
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
              <TimelineTime>{item.time}</TimelineTime>
            </TimelineItem>
          ))}
        </Timeline>
      </ScheduleScroll>
      <ScheduleFooter>
        <FooterScript>Confirma tu asistencia</FooterScript>
        <PillLink href={ATTENDANCE_FORM_URL}>Ir al formulario</PillLink>
      </ScheduleFooter>
    </Panel>
  );
}
