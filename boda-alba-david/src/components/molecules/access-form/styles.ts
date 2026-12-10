import styled, { keyframes } from "styled-components";

const shake = keyframes`
  20%, 60% { transform: translateX(-6px); }
  40%, 80% { transform: translateX(6px); }
`;

export const AccessFormElement = styled.form<{ $shake: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.8rem;
  width: min(100%, 24rem);
  padding: 1.5rem 1.75rem 1.75rem;
  background: var(--color-panel);
  border: 2px solid var(--color-orange-border);
  border-radius: 24px;
  box-shadow: 0 12px 32px var(--color-shadow);
  box-sizing: border-box;
  /* Las capas del escenario ignoran el puntero; el formulario sí debe recibirlo. */
  pointer-events: auto;
  animation: ${({ $shake }) => ($shake ? shake : "none")} 0.4s ease;
`;

export const AccessLabel = styled.label`
  color: var(--color-brown-text);
  font-family: var(--font-script);
  font-size: 1.5rem;
  line-height: 1.1;
`;

export const AccessInput = styled.input`
  width: 100%;
  padding: 0.75rem 1.1rem;
  color: var(--color-brown);
  background: var(--color-cream);
  border: 2px solid var(--color-orange-border);
  border-radius: 999px;
  font: inherit;
  font-size: 1.05rem;
  text-align: center;
  box-sizing: border-box;

  &:focus-visible {
    outline: 3px solid var(--color-blue);
    outline-offset: 2px;
  }
`;

export const AccessError = styled.p`
  margin: 0;
  padding: 0.25rem 0.8rem;
  color: var(--color-chip-text);
  background: var(--color-chip);
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 700;
`;
