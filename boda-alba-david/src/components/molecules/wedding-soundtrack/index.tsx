import { SectionEyebrow, SectionHeading } from "../../atoms/section-heading";
import { SoundtrackLead, SoundtrackPanel, SpotifyEmbed } from "./styles";

export function WeddingSoundtrack() {
  return (
    <SoundtrackPanel aria-labelledby="music-title" data-scrollable data-testid="soundtrack-panel">
      <SectionEyebrow>La banda sonora</SectionEyebrow>
      <SectionHeading id="music-title">Las canciones de nuestra boda</SectionHeading>
      <SoundtrackLead>Dale al play y empieza a calentar motores para la celebración.</SoundtrackLead>
      <SpotifyEmbed
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        frameBorder="0"
        height="352"
        loading="lazy"
        src="https://open.spotify.com/embed/playlist/4nV31azfDqCx8EE4YHHMT4?utm_source=generator&si=91cf6bc756c04dc9"
        title="Playlist de la boda de Alba y David"
        width="100%"
      />
    </SoundtrackPanel>
  );
}
