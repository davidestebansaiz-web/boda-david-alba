import { useTranslation } from "../../../i18n";
import type { TranslateFn } from "../../../i18n/translate";
import { type ChatOption } from "../../molecules/chat-list";
import { Character } from "../character";
import { ChatLink, ChatListStyled, WeddingChatsSection, WelcomePill } from "./styles";

function buildConversations(t: TranslateFn): ChatOption[] {
  return [
  {
    id: "chat-1",
    title: "David",
    children: <p>{t("chats.david1")}</p>,
    avatar: <Character facing="right" />,
  },
  {
    id: "chat-2",
    title: "Alba",
    children: <p>
        {t("chats.alba1Before")}
        <ChatLink href="https://maps.app.goo.gl/sPcgzsREsYXuoBtGA" rel="noopener noreferrer" target="_blank">
          {t("chats.alba1Venue")}
        </ChatLink>
        {t("chats.alba1After")}
      </p>,
    avatar: <Character facing="left" model="personaje2" />,
    invert: true,
  },
  {
    id: "chat-3",
    title: "David",
    children: <p>{t("chats.david2")}</p>,
    avatar: <Character facing="right" />,
  },
  {
    id: "chat-4",
    title: "Alba",
    children: <p>{t("chats.alba2")}</p>,
    avatar: <Character facing="left" model="personaje2" />,
    invert: true,
  },
  ];
}

export function WeddingChats() {
  const { t } = useTranslation();
  const conversations = buildConversations(t);
  return (
    <WeddingChatsSection aria-labelledby="welcome-title">
      <WelcomePill id="welcome-title">{t("chats.welcome")}</WelcomePill>
      <ChatListStyled options={conversations} />
    </WeddingChatsSection>
  );
}
