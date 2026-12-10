import styled from "styled-components";

export const PillButtonElement = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  min-height: 3rem;
  padding: 0.5rem 1.2rem 0.5rem 0.55rem;
  color: var(--color-brown);
  background: var(--color-orange);
  border: 0;
  border-radius: 16px;
  box-shadow: 0 6px 14px var(--color-shadow);
  font-weight: 700;
  font-size: 1.05rem;
  cursor: pointer;
  transition: transform 160ms ease, box-shadow 160ms ease;

  &:not(:disabled):hover {
    box-shadow: 0 10px 20px var(--color-shadow);
    transform: translateY(-2px);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 1;
  }

  &:focus-visible {
    outline: 3px solid var(--color-blue);
    outline-offset: 3px;
  }
`;

export const PillButtonBadge = styled.span`
  display: grid;
  width: 2rem;
  height: 2rem;
  place-items: center;
  color: var(--color-brown);
  background: var(--color-white);
  border-radius: 50%;
  font-family: var(--font-heading);
  font-size: 1rem;
  font-weight: 600;
`;

export const PillLinkElement = styled(PillButtonElement).attrs({ as: "a" })`
  text-decoration: none;
`;
