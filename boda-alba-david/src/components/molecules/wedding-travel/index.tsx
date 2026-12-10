import { HOTELS, PARKING_URL } from "../../../shared/wedding-data";
import { Panel } from "../../atoms/panel";
import { SectionEyebrow, SectionHeading } from "../../atoms/section-heading";
import {
  BusLeg,
  BusLegHeader,
  BusLegs,
  BusRow,
  Detail,
  Divider,
  HotelItem,
  HotelList,
  LocationLink,
  ParkingCard,
  PendingChip,
  Subtitle,
  TravelBlock,
  TravelHeader,
  TravelScroll,
  TravelTitle,
} from "./styles";

const BUS_LEGS = [
  { symbol: "→", title: "Ida", route: "Valencia → La barraca del Palmar" },
  { symbol: "←", title: "Vuelta", route: "La barraca del Palmar → Valencia" },
];

export function WeddingTravel() {
  return (
    <Panel aria-labelledby="travel-title" data-testid="travel-panel">
      <SectionEyebrow>Llegar a la celebración</SectionEyebrow>
      <SectionHeading id="travel-title">Cómo llegar</SectionHeading>
      <TravelScroll data-scrollable data-testid="travel-scroll">
        <TravelBlock>
          <TravelHeader>
            <div>
              <TravelTitle>Autobús</TravelTitle>
              <Detail>Salida desde Valencia, de ida y de vuelta</Detail>
            </div>
          </TravelHeader>
          <BusLegs>
            {BUS_LEGS.map((leg) => (
              <BusLeg key={leg.title}>
                <BusLegHeader>
                  <span aria-hidden="true">{leg.symbol}</span>
                  <h4>{leg.title}</h4>
                </BusLegHeader>
                <Detail>{leg.route}</Detail>
                <BusRow>
                  <span>Punto de recogida</span>
                  <PendingChip>Por confirmar</PendingChip>
                </BusRow>
                <BusRow>
                  <span>Horario de recogida</span>
                  <PendingChip>Por confirmar</PendingChip>
                </BusRow>
              </BusLeg>
            ))}
          </BusLegs>
        </TravelBlock>

        <Divider aria-hidden="true" />

        <TravelBlock>
          <TravelHeader>
            <div>
              <TravelTitle>En coche</TravelTitle>
              <Detail>Si prefieres venir por tu cuenta</Detail>
            </div>
          </TravelHeader>
          <ParkingCard>
            <Subtitle>Parking</Subtitle>
            <LocationLink href={PARKING_URL} rel="noopener noreferrer" target="_blank">
              Ver ubicación
            </LocationLink>
          </ParkingCard>
        </TravelBlock>

        <Divider aria-hidden="true" />

        <TravelBlock>
          <TravelHeader>
            <div>
              <TravelTitle>Hoteles</TravelTitle>
              <Detail>Recomendados para alojarte</Detail>
            </div>
          </TravelHeader>
          <HotelList>
            {HOTELS.map((hotel) => (
              <HotelItem key={hotel.name}>
                <Subtitle>{hotel.name}</Subtitle>
                <LocationLink href={hotel.url} rel="noopener noreferrer" target="_blank">
                  Ver ubicación
                </LocationLink>
              </HotelItem>
            ))}
          </HotelList>
        </TravelBlock>
      </TravelScroll>
    </Panel>
  );
}
