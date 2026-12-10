import { useTranslation } from "../../../i18n";
import { SectionEyebrow, SectionHeading } from "../../atoms/section-heading";
import { SONG_CONTEST_FORM_URL } from "../../../shared/wedding-data";
import {
  ContestButton,
  ContestDivider,
  ContestLead,
  ContestTitle,
  SoundtrackLead,   SoundtrackPanel,
  SpotifyEmbed,
} from "./styles";

export function WeddingSoundtrack() {
  const { t } = useTranslation();
  return (
    <SoundtrackPanel aria-labelledby="music-title" data-scrollable data-testid="soundtrack-panel">
      <SectionEyebrow>{t("soundtrack.eyebrow")}</SectionEyebrow>
      <SectionHeading id="music-title">{t("soundtrack.title")}</SectionHeading>
      <SoundtrackLead>{t("soundtrack.lead")}</SoundtrackLead>
      <SpotifyEmbed
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        frameBorder="0"
        height="352"
        loading="lazy"
        src="https://open.spotify.com/embed/playlist/5eD8vBPE44rHQ42OAT5s2R?utm_source=generator&si=JTrTFblZRXWmyZcB6-edSg"
        title={t("soundtrack.embedTitle")}
        width="100%"
      />

      <ContestDivider aria-hidden="true" />
      <ContestTitle>{t("soundtrack.contestTitle")}</ContestTitle>
      <ContestLead>{t("soundtrack.contestLead")}</ContestLead>
      <ContestButton href={SONG_CONTEST_FORM_URL}>{t("soundtrack.contestButton")}</ContestButton>
    </SoundtrackPanel>
  );
}
