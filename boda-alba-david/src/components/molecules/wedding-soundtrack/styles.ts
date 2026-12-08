import styled from "styled-components";

import { Panel } from "../../atoms/panel";

export const SoundtrackPanel = styled(Panel)`
  overflow-y: auto;
  overscroll-behavior: contain;
  touch-action: pan-y;

`;

export const SpotifyEmbed = styled.iframe`
  display: block;
  flex: none;
  width: 100%;
  height: 22rem;
  border: 0;
  border-radius: 14px;
`;

export const SoundtrackLead = styled.p`
  margin: 0.5rem 0 1rem;
  font-size: 1rem;
  line-height: 1.5;
`;
