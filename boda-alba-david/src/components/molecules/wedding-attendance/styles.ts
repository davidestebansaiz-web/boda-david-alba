import styled from "styled-components";

import { Panel } from "../../atoms/panel";

export const AttendancePanel = styled(Panel)`
  align-items: center;
  margin-top: 1rem;
  overflow-y: auto;
  overscroll-behavior: contain;
  touch-action: pan-y;
  background: rgba(250, 246, 238, 0.98);
  padding-top: clamp(1.5rem, 3.4vw, 2.4rem);
  padding-bottom: clamp(1.5rem, 3.4vw, 2.4rem);
  text-align: center;

  > p {
    max-width: 26.25rem;
    margin: 0.9rem 0 1.2rem;
    font-size: 1.05rem;
    line-height: 1.6;
  }

  @media (max-width: 640px) {
    margin-top: auto;
    align-items: stretch;
    text-align: left;
  }
`;

export const Divider = styled.div`
  flex: none;
  align-self: stretch;
  margin: 1.2rem 0 0.8rem;
  border-top: 2px dashed var(--color-orange-soft);
`;

export const SubScript = styled.p`
  margin: 0 0 0.8rem;
  color: var(--color-blue);
  font-family: var(--font-script);
  font-size: clamp(1.4rem, 2.6vw, 1.7rem);
  font-weight: 400;
  line-height: 1.25;
`;

export const IbanButton = styled.button`
  display: inline-flex;
  align-self: center;
  max-width: 100%;
  padding: 0.75rem 1.25rem;
  color: var(--color-brown);
  background: var(--color-chip);
  border: 2px dashed var(--color-orange-soft);
  border-radius: 16px;
  font: inherit;
  text-align: left;
  cursor: pointer;

  > span {
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
    min-width: 0;
  }

  &:focus-visible {
    outline: 3px solid var(--color-blue);
    outline-offset: 3px;
  }
`;

export const IbanLabel = styled.span`
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
`;

export const IbanValue = styled.span`
  font-family: var(--font-heading);
  font-size: clamp(0.95rem, 4vw, 1.3rem);
  font-weight: 600;
  letter-spacing: 0.06em;
  white-space: nowrap;
`;

export const IbanHint = styled.span`
  font-size: 0.8rem;
`;

export const ContactList = styled.div`
  display: flex;
  flex-direction: row;
  gap: 0.9rem;
  align-self: stretch;

  @media (max-width: 640px) {
    flex-direction: column;
  }
`;

export const ContactCard = styled.article`
  display: flex;
  flex: 1;
  gap: 0.75rem;
  align-items: center;
  min-width: 0;
  padding: 0.75rem 1rem;
  text-align: left;
  background: var(--color-chip);
  border-radius: 16px;
`;

export const ContactAvatar = styled.div`
  position: relative;
  flex: none;
  width: 4rem;
  height: 4rem;

  /* El círculo naranja es solo un fondo: la cabeza lo desborda sin recortarse. */
  &::before {
    position: absolute;
    inset: -0.3rem;
    background: var(--color-orange);
    border-radius: 50%;
    content: "";
  }

  > section {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 130%;
    height: 130%;
    overflow: visible;
    transform: translate(-50%, -50%);
  }
`;

export const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: flex-start;
  min-width: 0;
`;

export const ContactName = styled.h4`
  margin: 0;
  color: var(--color-brown);
  font-family: var(--font-heading);
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.25;
`;

export const ContactPhone = styled.a`
  padding: 0.4rem 0.9rem;
  color: var(--color-brown);
  background: var(--color-orange);
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;

  &:focus-visible {
    outline: 3px solid var(--color-blue);
    outline-offset: 2px;
  }
`;
