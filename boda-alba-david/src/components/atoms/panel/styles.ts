import styled from "styled-components";

export const PanelContainer = styled.section`
  display: flex;
  flex-direction: column;
  width: min(100%, 41.25rem);
  max-height: 100%;
  min-height: 0;
  padding: clamp(1.1rem, 2.4vw, 1.75rem) clamp(1.1rem, 2.6vw, 2rem);
  color: var(--color-brown-text);
  background: var(--color-panel);
  border: 2px solid var(--color-orange-border);
  border-radius: 24px;
  box-shadow: 0 14px 34px var(--color-shadow);
  pointer-events: auto;

  @media (max-width: 640px) {
    width: 100%;
    padding: 1rem 1.1rem;
    border-radius: 20px;
  }
`;
