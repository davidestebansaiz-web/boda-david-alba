import styled from "styled-components";

import { Panel } from "../../atoms/panel";
import { PillLink } from "../../atoms/pill-button";

export const SoundtrackPanel = styled(Panel)`
  overflow-y: auto;
  overscroll-behavior: contain;
  touch-action: pan-y;

`;

export const SpotifyEmbed = styled.iframe`
  display: block;
  flex: none;
  width: 100%;
  /* Versión mediana de Spotify (152 px): portada, controles y las primeras canciones. */
  height: 9.5rem;
  border: 0;
  border-radius: 14px;

  /* En móvil, la mínima (80 px): solo la canción actual y los controles, sin lista. */
  @media (max-width: 640px) {
    height: 5rem;
  }
`;

export const ContestDivider = styled.div`
  flex: none;
  align-self: stretch;
  margin: 1.4rem 0 1rem;
  border-top: 2px dashed var(--color-orange-soft);
`;

export const ContestTitle = styled.h3`
  margin: 0 0 0.3rem;
  color: var(--color-blue);
  font-family: var(--font-script);
  font-size: clamp(1.4rem, 2.6vw, 1.7rem);
  font-weight: 400;
  line-height: 1.25;
`;

export const ContestLead = styled.p`
  margin: 0 0 1rem;
  font-size: 1rem;
  line-height: 1.5;
`;

/** Versión compacta del botón pastilla. */
export const ContestButton = styled(PillLink)`
  align-self: flex-start;
  gap: 0.5rem;
  min-height: 2.25rem;
  padding: 0.3rem 0.9rem 0.3rem 0.35rem;
  border-radius: 12px;
  font-size: 0.9rem;

  > span {
    width: 1.5rem;
    height: 1.5rem;
    font-size: 0.8rem;
  }
`;

export const SoundtrackLead = styled.p`
  margin: 0.5rem 0 1rem;
  font-size: 1rem;
  line-height: 1.5;
`;
