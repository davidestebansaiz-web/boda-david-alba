import styled from "styled-components";

export const ProgressTrack = styled.div`
  position: absolute;
  top: 3.75rem;
  right: 0.875rem;
  bottom: 3.75rem;
  z-index: 5;
  width: 0.375rem;
  background: rgba(59, 36, 21, 0.12);
  border-radius: 999px;
  pointer-events: none;

  @media (max-width: 640px) {
    top: 4.375rem;
    right: 0.5rem;
    bottom: 5.625rem;
    width: 0.25rem;
  }
`;

export const ProgressThumb = styled.div<{ $step: number; $steps: number }>`
  position: absolute;
  top: ${({ $step, $steps }) => ($steps > 1 ? ($step / ($steps - 1)) * 82 : 0)}%;
  right: 0;
  left: 0;
  height: 18%;
  background: var(--color-orange);
  border-radius: 999px;
  transition: top 450ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
