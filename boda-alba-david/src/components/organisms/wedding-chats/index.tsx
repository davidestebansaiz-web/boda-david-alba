import { type ChatOption } from "../../molecules/chat-list";
import { Character } from "../character";
import { ChatListStyled, WeddingChatsSection, WelcomePill } from "./styles";

const conversations: ChatOption[] = [
  {
    id: "chat-1",
    title: "David",
    children: <p>Content for Chat 1</p>,
    avatar: <Character facing="right" />,
  },
  {
    id: "chat-2",
    title: "Alba",
    children: <p>Content for Chat 2</p>,
    avatar: <Character facing="left" model="personaje2" />,
    invert: true,
  },
  {
    id: "chat-3",
    title: "David",
    children: <p>Content for Chat 3</p>,
    avatar: <Character facing="right" />,
  },
  {
    id: "chat-4",
    title: "Alba",
    children: <p>Content for Chat 4</p>,
    avatar: <Character facing="left" model="personaje2" />,
    invert: true,
  },
];

export function WeddingChats() {
  return (
    <WeddingChatsSection aria-labelledby="welcome-title">
      <WelcomePill id="welcome-title">Qué alegría compartir este día contigo</WelcomePill>
      <ChatListStyled options={conversations} />
    </WeddingChatsSection>
  );
}
