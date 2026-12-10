import styled, { keyframes } from "styled-components";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const SpinnerRing = styled.span<{ $visible: boolean; $size: string }>`
  position: absolute;
  inset: 50% auto auto 50%;
  z-index: 1;
  width: ${({ $size }) => $size};
  height: ${({ $size }) => $size};
  margin: calc(${({ $size }) => $size} / -2) 0 0 calc(${({ $size }) => $size} / -2);
  border: 3px solid var(--color-orange-soft);
  border-top-color: var(--color-orange-border);
  border-radius: 50%;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition: opacity 300ms ease;
  animation: ${spin} 0.8s linear infinite;
  pointer-events: none;

  @media (prefers-reduced-motion: reduce) {
    animation-duration: 2.4s;
  }
`;
