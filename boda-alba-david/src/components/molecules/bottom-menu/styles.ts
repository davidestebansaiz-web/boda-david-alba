import styled from "styled-components";

export const MenuNav = styled.nav`
  position: absolute;
  bottom: 1.25rem;
  left: 50%;
  z-index: 5;
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  width: min(41.25rem, calc(100% - 3rem));
  padding: 0.55rem 1.5rem;
  background: var(--color-cream);
  border: 2px solid var(--color-orange-border);
  border-radius: 18px;
  box-shadow: 0 8px 20px var(--color-shadow);
  transform: translateX(-50%);

  @media (max-width: 640px) {
    bottom: 0.875rem;
    width: calc(100% - 1.75rem);
    gap: 0.2rem;
    padding: 0.5rem 0.55rem;
    border-radius: 16px;
  }
`;

export const MenuButton = styled.button<{ $active: boolean }>`
  padding: 0.55rem 0.2rem;
  color: ${({ $active }) => ($active ? "var(--color-blue)" : "var(--color-brown)")};
  background: none;
  border: 0;
  border-bottom: 3px solid ${({ $active }) => ($active ? "var(--color-orange)" : "transparent")};
  font-family: var(--font-heading);
  font-size: 1.05rem;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  cursor: pointer;
  transition: color 200ms ease, border-color 200ms ease;

  &:hover {
    color: var(--color-blue);
  }

  &:focus-visible {
    outline: 2px solid var(--color-blue);
    outline-offset: 2px;
  }

  @media (max-width: 640px) {
    font-size: 0.74rem;
    white-space: nowrap;
  }
`;
