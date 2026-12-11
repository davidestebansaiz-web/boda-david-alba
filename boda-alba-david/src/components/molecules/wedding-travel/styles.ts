import styled from "styled-components";

export const TravelScroll = styled.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 0.7rem;
  min-height: 0;
  margin-top: 0.75rem;
  padding-right: 0.4rem;
  overflow-y: auto;
  overscroll-behavior: contain;
  touch-action: pan-y;
`;

export const TravelBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`;

export const TravelHeader = styled.div`
  display: flex;
  gap: 0.9rem;
  align-items: center;
`;

export const TravelIcon = styled.div`
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  /* Ancho común para que los títulos queden alineados aunque cada dibujo mida distinto. */
  width: 5rem;

  svg {
    display: block;
    max-width: 100%;
    height: auto;
  }

  @media (max-width: 640px) {
    width: 4rem;
  }
`;

export const TravelTitle = styled.h3`
  margin: 0;
  color: var(--color-brown);
  font-family: var(--font-heading);
  font-size: 1.5rem;
  font-weight: 500;
  line-height: 1.1;
`;

export const Detail = styled.p`
  margin: 0.15rem 0 0;
  color: var(--color-brown-text);
  font-size: 0.85rem;
  line-height: 1.4;
`;

export const Divider = styled.div`
  flex: none;
  border-top: 2px dashed var(--color-orange-soft);
`;

const card = `
  background: var(--color-cream);
  border: 2px solid #ebd9be;
  border-radius: 16px;
  box-shadow: 0 4px 10px var(--color-shadow);
`;

export const BusLegs = styled.div`
  display: flex;
  gap: 0.9rem;

  @media (max-width: 640px) {
    flex-direction: column;
  }
`;

export const BusLeg = styled.article`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.55rem;
  min-width: 0;
  padding: 0.9rem 1rem;
  ${card}
`;

export const BusLegHeader = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;

  span {
    display: grid;
    width: 1.4rem;
    height: 1.4rem;
    place-items: center;
    background: var(--color-orange);
    border-radius: 50%;
    font-family: var(--font-heading);
    font-size: 0.8rem;
    font-weight: 700;
  }

  h4 {
    margin: 0;
    font-family: var(--font-heading);
    font-size: 1.2rem;
    font-weight: 500;
  }
`;

export const BusRow = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
  justify-content: space-between;
  padding-top: 0.45rem;
  border-top: 1px dashed #ebd9be;
  font-size: 0.85rem;
`;

export const PendingChip = styled.span`
  padding: 0.25rem 0.75rem;
  color: var(--color-chip-text);
  background: var(--color-chip);
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  white-space: nowrap;
`;

export const ParkingCard = styled.div`
  display: flex;
  gap: 0.6rem;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1rem;
  ${card}
`;

export const HotelList = styled.ul`
  margin: 0;
  padding: 0.5rem 1rem 0.4rem;
  list-style: none;
  ${card}
`;

export const HotelItem = styled.li`
  display: flex;
  gap: 0.6rem;
  align-items: center;
  justify-content: space-between;
  padding: 0.45rem 0;

  & + & {
    border-top: 1px dashed #ebd9be;
  }
`;

export const Subtitle = styled.span`
  color: var(--color-brown);
  font-family: var(--font-heading);
  font-size: 1.05rem;
  line-height: 1.25;
`;

export const LocationLink = styled.a`
  display: inline-flex;
  flex: none;
  gap: 0.4rem;
  align-items: center;
  padding: 0.35rem 0.85rem;
  color: var(--color-brown);
  background: var(--color-orange);
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;

  svg {
    flex: none;
    width: 0.85rem;
    height: auto;
  }

  &:focus-visible {
    outline: 3px solid var(--color-blue);
    outline-offset: 2px;
  }
`;
