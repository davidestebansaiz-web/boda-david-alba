import { type ChatOption } from "../../molecules/chat-list";
import { Character } from "../character";
import { ChatLink, ChatListStyled, WeddingChatsSection, WelcomePill } from "./styles";

const conversations: ChatOption[] = [
  {
    id: "chat-1",
    title: "David",
    children: <p>¡Hola! Bienvenidos a la web de esta, nuestra boda.</p>,
    avatar: <Character facing="right" />,
  },
  {
    id: "chat-2",
    title: "Alba",
    children: <p>
        Se celebrará el día 12/06/2027 en «
        <ChatLink href="https://maps.app.goo.gl/sPcgzsREsYXuoBtGA" rel="noopener noreferrer" target="_blank">
          La barraca del Palmar
        </ChatLink>
        »
      </p>,
    avatar: <Character facing="left" model="personaje2" />,
    invert: true,
  },
  {
    id: "chat-3",
    title: "David",
    children: <p>Ya sé que no esperabais que yo me casara</p>,
    avatar: <Character facing="right" />,
  },
  {
    id: "chat-4",
    title: "Alba",
    children: <p>A mi no me mires, que me lo has pedido tú sin coacciones</p>,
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
