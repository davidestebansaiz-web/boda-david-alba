import { useTranslation } from "../../../i18n";
import Chat, { type ChatProps } from "../chat";
import { ChatListContainer } from "./styles";

export type ChatOption = ChatProps & {
  id: string;
};

type ChatListProps = {
  options: ChatOption[];
  className?: string;
};

export default function ChatList({ options, className }: ChatListProps) {
  const { t } = useTranslation();
  return (
    <ChatListContainer data-scrollable className={className} aria-label={t("common.conversations")}>
      {options.map(({ id, ...chatProps }) => <Chat key={id} {...chatProps} />)}
    </ChatListContainer>
  );
}
