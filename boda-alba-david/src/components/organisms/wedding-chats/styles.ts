import styled from "styled-components";

import ChatList from "../../molecules/chat-list";

export const WeddingChatsSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 1.3rem;
  width: min(100%, 38.75rem);
  min-height: 0;
  max-height: 100%;
  margin-top: 2.5rem;
  margin-right: auto;
  margin-left: 1.75rem;

  @media (max-width: 640px) {
    margin: auto 0 0;
    width: 100%;
    gap: 1rem;
  }
`;

export const WelcomePill = styled.h2`
  align-self: flex-start;
  margin: 0;
  padding: 0.35rem 1.1rem;
  color: var(--color-brown);
  background: var(--color-cream);
  border: 2px solid var(--color-orange-border);
  border-radius: 999px;
  box-shadow: 0 4px 10px var(--color-shadow);
  font-family: var(--font-heading);
  font-size: 1rem;
  font-weight: 500;
  pointer-events: auto;

  @media (max-width: 640px) {
    padding: 0.55rem 1.1rem;
    border-radius: 18px;
    font-size: 1.4rem;
  }
`;

export const ChatListStyled = styled(ChatList)``;

export const ChatLink = styled.a`
  color: var(--color-blue);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: var(--color-orange);
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
`;
