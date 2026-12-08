import styled from "styled-components";

export const ScheduleScroll = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  margin: 1rem 0 0.75rem;
  overflow-y: auto;
  overscroll-behavior: contain;
  touch-action: pan-y;
`;

export const Timeline = styled.ol`
  position: relative;
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;

  &::before {
    position: absolute;
    top: 1.3rem;
    bottom: 1.3rem;
    left: 0.4375rem;
    width: 2px;
    background: var(--color-orange);
    content: "";
  }
`;

export const TimelineItem = styled.li`
  position: relative;
  display: grid;
  grid-template-columns: 1rem minmax(0, 1fr) auto;
  gap: 1.1rem;
  align-items: center;
  min-height: 3.9rem;
  padding: 0.4rem 0.4rem 0.4rem 0;

  p {
    margin: 0.1rem 0 0;
    font-size: 0.85rem;
    line-height: 1.3;
  }

  @media (max-width: 640px) {
    gap: 0.8rem;
    min-height: 4.2rem;
  }
`;

export const TimelineMarker = styled.span`
  z-index: 1;
  width: 1rem;
  height: 1rem;
  background: var(--color-orange);
  border-radius: 50%;
`;

export const TimelineLabel = styled.h3`
  margin: 0;
  color: var(--color-brown);
  font-family: var(--font-heading);
  font-size: 1.2rem;
  font-weight: 500;
`;

export const TimelineTime = styled.time`
  padding: 0.25rem 0.75rem;
  color: var(--color-chip-text);
  background: var(--color-chip);
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  white-space: nowrap;
`;

export const ScheduleFooter = styled.div`
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: 0.8rem 1rem;
  align-items: center;
  justify-content: space-between;
`;

export const FooterScript = styled.p`
  margin: 0;
  color: var(--color-blue);
  font-family: var(--font-script);
  font-size: clamp(1.5rem, 2.6vw, 1.9rem);
  line-height: 1.1;
`;
