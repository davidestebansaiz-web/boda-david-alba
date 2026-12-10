import styled, { css, keyframes } from "styled-components";

const TRAVEL = "24px";
export const VIEW_TRANSITION_MS = 450;

const enterFromBelow = keyframes`
  from { opacity: 0; transform: translateY(${TRAVEL}); }
  to { opacity: 1; transform: translateY(0); }
`;
const enterFromAbove = keyframes`
  from { opacity: 0; transform: translateY(-${TRAVEL}); }
  to { opacity: 1; transform: translateY(0); }
`;
const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

export const ViewLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  /* Respuesta al scroll: lo fija useStageInput en el escenario (--view-nudge). */
  translate: 0 var(--view-nudge, 0px);
  transition: translate 320ms cubic-bezier(0.22, 1.2, 0.36, 1);

  [data-nudge-live] > & {
    transition: none;
  }

  @media (prefers-reduced-motion: reduce) {
    translate: none;
  }
`;

type ViewSlotProps = {
  $isActive: boolean;
  $offset: -1 | 1;
  $direction: 1 | -1;
};

export const ViewSlot = styled.div<ViewSlotProps>`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 4.125rem 1.75rem 6.5rem;
  pointer-events: none;
  opacity: ${({ $isActive }) => ($isActive ? 1 : 0)};
  visibility: ${({ $isActive }) => ($isActive ? "visible" : "hidden")};
  transform: ${({ $isActive, $offset }) =>
    $isActive ? "translateY(0)" : `translateY(${$offset < 0 ? "-" : ""}${TRAVEL})`};
  transition:
    opacity ${VIEW_TRANSITION_MS}ms ease,
    transform ${VIEW_TRANSITION_MS}ms ease,
    visibility 0s linear ${({ $isActive }) => ($isActive ? "0ms" : `${VIEW_TRANSITION_MS}ms`)};
  ${({ $isActive, $direction }) =>
    $isActive &&
    css`
      animation: ${$direction > 0 ? enterFromBelow : enterFromAbove} ${VIEW_TRANSITION_MS}ms ease both;
    `}

  @media (max-width: 640px) {
    padding: 4.125rem 0.875rem 5.5rem;
  }

  @media (prefers-reduced-motion: reduce) {
    transform: none;
    transition:
      opacity ${VIEW_TRANSITION_MS}ms ease,
      visibility 0s linear ${({ $isActive }) => ($isActive ? "0ms" : `${VIEW_TRANSITION_MS}ms`)};
    ${({ $isActive }) =>
      $isActive &&
      css`
        animation: ${fadeIn} ${VIEW_TRANSITION_MS}ms ease both;
      `}
  }
`;

/** Velo verde suave detrás de la isla en Inicio (como en el diseño). */
export const HomeGlow = styled.div<{ $visible: boolean }>`
  position: absolute;
  inset: 0;
  z-index: 0;
  background: radial-gradient(
    ellipse 55% 50% at 50% 62%,
    rgba(150, 210, 120, 0.3),
    rgba(150, 210, 120, 0) 100%
  );
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition: opacity 600ms ease;
  pointer-events: none;
`;

export const SceneOverlay = styled.div<{ $opacity: number }>`
  position: absolute;
  inset: 0;
  z-index: 2;
  background: var(--color-cream);
  opacity: ${({ $opacity }) => $opacity};
  transition: opacity 600ms ease;
  pointer-events: none;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const VisuallyHidden = styled.div`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;

/** Envuelve la escena 3D: difuminada mientras la web está bloqueada y se enfoca al desbloquear. */
export const SceneBlur = styled.div<{ $blurred: boolean }>`
  position: absolute;
  inset: 0;
  z-index: 1;
  filter: ${({ $blurred }) => ($blurred ? "blur(9px)" : "blur(0)")};
  transform: ${({ $blurred }) => ($blurred ? "scale(1.04)" : "scale(1)")};
  transition:
    filter 400ms ease-out,
    transform 400ms ease-out;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

/** Capa centrada con el formulario de acceso; se desvanece al desbloquear. */
export const AccessGateLayer = styled.div<{ $visible: boolean }>`
  position: absolute;
  inset: 0;
  z-index: 4;
  display: grid;
  place-items: center;
  padding: 1rem;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: ${({ $visible }) => ($visible ? "none" : "scale(0.96)")};
  transition:
    opacity 500ms ease,
    transform 500ms ease;
  pointer-events: none;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

/** Aparece con un fade-in al desbloquear (menú inferior y barra de progreso). */
export const RevealOnUnlock = styled.div`
  /* Cubre el escenario para que menú y progreso sigan posicionándose respecto a él; la animación
     crea un contexto de apilado, de ahí el z-index (sin él la escena, z 1, quedaría por encima). */
  position: absolute;
  inset: 0;
  z-index: 5;
  pointer-events: none;

  > * {
    pointer-events: auto;
  }

  animation: ${fadeIn} 900ms ease 300ms both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
