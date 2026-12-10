import { useTranslation } from "../../../i18n";
import { MENU_VIEWS, VIEWS, type ViewId } from "../../../uses/views";
import { MenuButton, MenuNav } from "./styles";

type BottomMenuProps = {
  activeIndex: number;
  onSelect: (id: ViewId) => void;
};

export function BottomMenu({ activeIndex, onSelect }: BottomMenuProps) {
  const { t } = useTranslation();
  const activeId = VIEWS[activeIndex].id;

  return (
    <MenuNav aria-label={t("common.mainNavigation")} data-testid="bottom-menu">
      {MENU_VIEWS.map((view) => {
        const isActive = view.id === activeId;
        return (
          <MenuButton
            $active={isActive}
            aria-current={isActive ? "true" : undefined}
            key={view.id}
            onClick={() => onSelect(view.id)}
            type="button"
          >
            {t(`views.${view.id}`)}
          </MenuButton>
        );
      })}
    </MenuNav>
  );
}
