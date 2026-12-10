import { useTranslation } from "../../../i18n";
import { SectionEyebrow, SectionHeading } from "../../atoms/section-heading";
import { SoundtrackLead, SoundtrackPanel, SpotifyEmbed } from "./styles";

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
        src="https://open.spotify.com/embed/playlist/4nV31azfDqCx8EE4YHHMT4?utm_source=generator&si=91cf6bc756c04dc9"
        title={t("soundtrack.embedTitle")}
        width="100%"
      />
    </SoundtrackPanel>
  );
}
