import styled from "styled-components";

export const ChatContainer = styled.article<{ $invert: boolean }>`
  display: flex;
  flex-direction: ${({ $invert }) => ($invert ? "row-reverse" : "row")};
  align-items: center;
  gap: 1rem;
`;

export const Avatar = styled.div`
  position: relative;
  flex: none;
  width: 5.25rem;
  height: 5.25rem;

  /* El círculo naranja es solo un fondo: la cabeza lo desborda sin recortarse. */
  &::before {
    position: absolute;
    inset: -0.4rem;
    background: var(--color-orange);
    border-radius: 50%;
    content: "";
  }

  > section {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 150%;
    height: 150%;
    overflow: visible;
    transform: translate(-50%, -50%);
  }
`;

export const Bubble = styled.div<{ $invert: boolean }>`
  position: relative;
  flex: 1;
  min-width: 0;
  padding: 1.15rem 1.5rem 0.9rem;
  color: var(--color-brown);
  background: var(--color-panel);
  border: 2px solid var(--color-orange-border);
  border-radius: 20px;
  box-shadow: 0 6px 14px var(--color-shadow);
  pointer-events: auto;

  @media (max-width: 640px) {
    padding: 1.1rem 1.2rem 0.8rem;
  }
`;

export const Title = styled.span<{ $invert: boolean }>`
  position: absolute;
  top: -0.85rem;
  ${({ $invert }) => ($invert ? "right" : "left")}: 1.4rem;
  padding: 0.05rem 0.9rem;
  color: var(--color-brown);
  background: var(--color-cream);
  border: 2px solid var(--color-orange-border);
  border-radius: 999px;
  font-family: var(--font-heading);
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.5;

  @media (max-width: 640px) {
    background: ${({ $invert }) => ($invert ? "var(--color-blue-soft)" : "var(--color-orange)")};
    border-color: ${({ $invert }) => ($invert ? "var(--color-blue)" : "var(--color-orange-border)")};
  }
`;

export const Content = styled.div`
  font-size: 1.1rem;
  line-height: 1.4;

  p {
    margin: 0;
  }
`;
