import styled from "styled-components";

export const TopPillContainer = styled.div`
  position: absolute;
  top: 1.25rem;
  left: 1.75rem;
  z-index: 5;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.55rem 1.1rem 0.55rem 1.1rem;
  color: var(--color-brown);
  background: var(--color-cream);
  border: 2px solid var(--color-orange-border);
  border-radius: 999px;
  box-shadow: 0 6px 16px var(--color-shadow);
  font-family: var(--font-heading);
  font-size: 0.95rem;
  pointer-events: none;

  @media (max-width: 640px) {
    top: 1rem;
    left: 1rem;
    gap: 0.7rem;
    padding: 0.4rem 0.9rem;
  }
`;

export const Hearts = styled.span`
  display: inline-flex;
  gap: 0.55rem;
  color: var(--color-heart);

  svg {
    width: 1.25rem;
    height: 1.25rem;
    fill: currentColor;
  }
`;
