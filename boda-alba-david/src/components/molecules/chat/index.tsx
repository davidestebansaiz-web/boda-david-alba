import type { ReactNode } from "react";

import { Avatar, Bubble, ChatContainer, Content, Title } from "./styles";

export type ChatProps = {
  title: string;
  children: ReactNode;
  avatar?: ReactNode;
  invert?: boolean;
};

export default function Chat({ title, children, avatar, invert = false }: ChatProps) {
  return (
    <ChatContainer $invert={invert}>
      {avatar && <Avatar>{avatar}</Avatar>}
      <Bubble $invert={invert}>
        <Title $invert={invert}>{title}</Title>
        <Content>{children}</Content>
      </Bubble>
    </ChatContainer>
  );
}
