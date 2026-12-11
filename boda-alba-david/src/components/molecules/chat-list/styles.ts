import styled from "styled-components";

export const ChatListContainer = styled.section`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.35rem;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  touch-action: pan-y;
  pointer-events: auto;
`;
