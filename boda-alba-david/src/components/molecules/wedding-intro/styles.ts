import styled from "styled-components";

export const IntroSection = styled.header`
  width: min(100%, 60rem);
  text-align: center;
`;

export const IntroEyebrow = styled.p`
  margin: 0;
  color: var(--color-blue);
  font-family: var(--font-script);
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  line-height: 1.1;
`;

export const IntroTitle = styled.h1`
  margin: 0;
  color: var(--color-brown);
  font-family: var(--font-heading);
  font-size: clamp(3rem, 6.2vw, 4.6rem);
  font-weight: 500;
  line-height: 1.1;
`;

export const IntroConnector = styled.span`
  color: var(--color-blue);
  font-family: var(--font-script);
  font-size: 0.8em;
`;

export const IntroSubtitle = styled.p`
  max-width: 45rem;
  margin: 0.4rem auto 0;
  color: var(--color-brown-text);
  font-size: clamp(1.05rem, 1.8vw, 1.25rem);
  line-height: 1.5;
`;
