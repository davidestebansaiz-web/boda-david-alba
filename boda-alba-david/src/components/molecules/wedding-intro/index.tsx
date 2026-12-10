import { IntroConnector, IntroEyebrow, IntroSection, IntroSubtitle, IntroTitle } from "./styles";

export function WeddingIntro() {
  return (
    <IntroSection aria-labelledby="wedding-title">
      <IntroEyebrow>¡Nos casamos!</IntroEyebrow>
      <IntroTitle id="wedding-title">
        Alba <IntroConnector>y</IntroConnector> David
      </IntroTitle>
      <IntroSubtitle>Estamos deseando que lo podamos celebrar juntos.</IntroSubtitle>
    </IntroSection>
  );
}
