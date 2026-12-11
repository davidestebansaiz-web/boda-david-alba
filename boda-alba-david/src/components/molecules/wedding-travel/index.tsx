import { useTranslation } from "../../../i18n";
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
  TravelIcon,
  TravelScroll,
  TravelTitle,
} from "./styles";
import { BusIcon, CarIcon, HotelIcon, MapPinIcon } from "./icons";

const BUS_LEGS = [
  { symbol: "→", title: "travel.outbound", route: "travel.routeOutbound" },
  { symbol: "←", title: "travel.inbound", route: "travel.routeInbound" },
] as const;

export function WeddingTravel() {
  const { t } = useTranslation();
  return (
    <Panel aria-labelledby="travel-title" data-testid="travel-panel">
      <SectionEyebrow>{t("travel.eyebrow")}</SectionEyebrow>
      <SectionHeading id="travel-title">{t("travel.title")}</SectionHeading>
      <TravelScroll data-scrollable data-testid="travel-scroll">
        <TravelBlock>
          <TravelHeader>
            <TravelIcon>
              <BusIcon />
            </TravelIcon>
            <div>
              <TravelTitle>{t("travel.bus")}</TravelTitle>
              <Detail>{t("travel.busDetail")}</Detail>
            </div>
          </TravelHeader>
          <BusLegs>
            {BUS_LEGS.map((leg) => (
              <BusLeg key={leg.title}>
                <BusLegHeader>
                  <span aria-hidden="true">{leg.symbol}</span>
                  <h4>{t(leg.title)}</h4>
                </BusLegHeader>
                <Detail>{t(leg.route)}</Detail>
                <BusRow>
                  <span>{t("travel.pickupPoint")}</span>
                  <PendingChip>{t("common.pending")}</PendingChip>
                </BusRow>
                <BusRow>
                  <span>{t("travel.pickupTime")}</span>
                  <PendingChip>{t("common.pending")}</PendingChip>
                </BusRow>
              </BusLeg>
            ))}
          </BusLegs>
        </TravelBlock>

        <Divider aria-hidden="true" />

        <TravelBlock>
          <TravelHeader>
            <TravelIcon>
              <CarIcon />
            </TravelIcon>
            <div>
              <TravelTitle>{t("travel.car")}</TravelTitle>
              <Detail>{t("travel.carDetail")}</Detail>
            </div>
          </TravelHeader>
          <ParkingCard>
            <Subtitle>{t("travel.parking")}</Subtitle>
            <LocationLink href={PARKING_URL} rel="noopener noreferrer" target="_blank">
              <MapPinIcon />
              {t("common.viewLocation")}
            </LocationLink>
          </ParkingCard>
        </TravelBlock>

        <Divider aria-hidden="true" />

        <TravelBlock>
          <TravelHeader>
            <TravelIcon>
              <HotelIcon />
            </TravelIcon>
            <div>
              <TravelTitle>{t("travel.hotels")}</TravelTitle>
              <Detail>{t("travel.hotelsDetail")}</Detail>
            </div>
          </TravelHeader>
          <HotelList>
            {HOTELS.map((hotel) => (
              <HotelItem key={hotel.name}>
                <Subtitle>{hotel.name}</Subtitle>
                <LocationLink href={hotel.url} rel="noopener noreferrer" target="_blank">
                  <MapPinIcon />
              {t("common.viewLocation")}
                </LocationLink>
              </HotelItem>
            ))}
          </HotelList>
        </TravelBlock>
      </TravelScroll>
    </Panel>
  );
}
