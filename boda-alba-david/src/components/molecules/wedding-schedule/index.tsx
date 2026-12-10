import { useTranslation } from "../../../i18n";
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
  { id: "reception", title: "schedule.reception", detail: "schedule.receptionDetail", time: "12:00" },
  { id: "ceremony", title: "schedule.ceremony", detail: "schedule.ceremonyDetail", time: "12:30" },
  { id: "cocktail", title: "schedule.cocktail", detail: "schedule.cocktailDetail", time: "13:30" },
  { id: "lunch", title: "schedule.lunch", detail: "schedule.lunchDetail", time: "15:30" },
  { id: "party", title: "schedule.party", detail: "schedule.partyDetail", time: "17:00" },
  { id: "bus", title: "schedule.bus", detail: "schedule.busDetail", time: null },
] as const;

export function WeddingSchedule() {
  const { t } = useTranslation();
  return (
    <Panel aria-labelledby="schedule-title" data-testid="schedule-panel">
      <SectionEyebrow>{t("schedule.eyebrow")}</SectionEyebrow>
      <SectionHeading id="schedule-title">{t("schedule.title")}</SectionHeading>
      <ScheduleScroll data-scrollable data-testid="schedule-scroll">
        <Timeline>
          {WEDDING_SCHEDULE.map((item) => (
            <TimelineItem key={item.id}>
              <TimelineMarker aria-hidden="true" />
              <div>
                <TimelineLabel>{t(item.title)}</TimelineLabel>
                <p>{t(item.detail)}</p>
              </div>
              <TimelineTime>{item.time ?? t("common.pending")}</TimelineTime>
            </TimelineItem>
          ))}
        </Timeline>
      </ScheduleScroll>
      <ScheduleFooter>
        <FooterScript>{t("schedule.confirmAttendance")}</FooterScript>
        <PillLink href={ATTENDANCE_FORM_URL}>{t("schedule.goToForm")}</PillLink>
      </ScheduleFooter>
    </Panel>
  );
}
