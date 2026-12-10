import { useTranslation } from "../../../i18n";
import { Hearts, TopPillContainer } from "./styles";

function Heart() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M12 21.35 10.55 20.03C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

type TopPillProps = {
  onClick: () => void;
};

/** Nombres y corazones: al pulsarlos se vuelve a la Home. */
export function TopPill({ onClick }: TopPillProps) {
  const { t } = useTranslation();
  return (
    <TopPillContainer aria-label={t("common.goHome")} data-testid="top-pill" onClick={onClick} type="button">
      <Hearts aria-hidden="true">
        <Heart />
        <Heart />
        <Heart />
      </Hearts>
      <span>{t("topPill.names")}</span>
    </TopPillContainer>
  );
}
