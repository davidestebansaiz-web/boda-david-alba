import styled from "styled-components";

export const SelectorRoot = styled.div`
  position: absolute;
  top: 1.25rem;
  right: 1.75rem;
  z-index: 6;

  @media (max-width: 640px) {
    top: 1rem;
    right: 1rem;
  }
`;

export const Trigger = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.85rem;
  color: var(--color-brown);
  background: var(--color-cream);
  border: 2px solid var(--color-orange-border);
  border-radius: 999px;
  box-shadow: 0 6px 16px var(--color-shadow);
  font-family: var(--font-heading);
  font-size: 0.85rem;
  cursor: pointer;

  &:focus-visible {
    outline: 3px solid var(--color-blue);
    outline-offset: 2px;
  }

  @media (max-width: 640px) {
    padding: 0.4rem 0.7rem;
  }
`;

export const Chevron = styled.span<{ $open: boolean }>`
  display: inline-block;
  width: 0.45rem;
  height: 0.45rem;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: ${({ $open }) => ($open ? "rotate(-135deg) translate(-1px, -1px)" : "rotate(45deg) translate(-1px, -1px)")};
  transition: transform 0.15s ease;
`;

export const FlagIcon = styled.span`
  display: inline-flex;
  width: 1.5rem;
  height: 1rem;
  overflow: hidden;
  border-radius: 3px;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.18);
  flex: none;

  svg {
    width: 100%;
    height: 100%;
    display: block;
  }
`;

export const Menu = styled.ul`
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 11rem;
  margin: 0;
  padding: 0.4rem;
  list-style: none;
  background: var(--color-cream);
  border: 2px solid var(--color-orange-border);
  border-radius: 16px;
  box-shadow: 0 8px 20px var(--color-shadow);
`;

export const Option = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  width: 100%;
  padding: 0.5rem 0.65rem;
  color: var(--color-brown);
  background: ${({ $active }) => ($active ? "var(--color-chip)" : "transparent")};
  border: 0;
  border-radius: 10px;
  font: inherit;
  font-size: 0.95rem;
  text-align: left;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background: var(--color-chip);
  }
`;
