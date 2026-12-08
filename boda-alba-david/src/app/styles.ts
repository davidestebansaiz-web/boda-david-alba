import styled from "styled-components";

import azulejoUrl from "../assets/patterns/azulejo-soft.png";

/** Escenario fijo: patrón de azulejo detrás y capas apiladas por `ViewStage`. */
export const AppShell = styled.main`
  position: fixed;
  inset: 0;
  height: 100dvh;
  overflow: hidden;
  touch-action: none;
  background-color: var(--color-cream);
  background-image: url(${azulejoUrl});
  background-size: 10.625rem 10.625rem;
  background-repeat: repeat;
`;
