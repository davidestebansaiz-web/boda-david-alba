import { useTranslation } from "../../../i18n";
import { IntroConnector, IntroEyebrow, IntroSection, IntroSubtitle, IntroTitle } from "./styles";

export function WeddingIntro() {
  const { t } = useTranslation();
  return (
    <IntroSection aria-labelledby="wedding-title">
      <IntroEyebrow>{t("intro.eyebrow")}</IntroEyebrow>
      <IntroTitle id="wedding-title">
        Alba <IntroConnector>{t("intro.and")}</IntroConnector> David
      </IntroTitle>
      <IntroSubtitle>{t("intro.subtitle")}</IntroSubtitle>
    </IntroSection>
  );
}
