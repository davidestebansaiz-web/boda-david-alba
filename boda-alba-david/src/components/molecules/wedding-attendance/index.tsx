import { useTranslation } from "../../../i18n";
import { useState } from "react";

import { ATTENDANCE_FORM_URL, CONTACTS, HONEYMOON_IBAN } from "../../../shared/wedding-data";
import { PillLink } from "../../atoms/pill-button";
import { ScriptHeading } from "../../atoms/section-heading";
import { Character } from "../../organisms/character";
import {
  AttendancePanel,
  ContactAvatar,
  ContactCard,
  ContactInfo,
  ContactList,
  ContactName,
  ContactPhone,
  Divider,
  IbanButton,
  IbanHint,
  IbanLabel,
  IbanValue,
  SubScript,
} from "./styles";

export function WeddingAttendance() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const copyIban = async () => {
    try {
      await navigator.clipboard.writeText(HONEYMOON_IBAN.replace(/\s/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AttendancePanel aria-labelledby="attendance-title" data-scrollable data-testid="attendance-panel">
      <ScriptHeading id="attendance-title">{t("attendance.title")}</ScriptHeading>
      <p>{t("attendance.lead")}</p>
      <PillLink href={ATTENDANCE_FORM_URL}>{t("attendance.goToForm")}</PillLink>

      <Divider aria-hidden="true" />
      <SubScript>{t("attendance.honeymoon")}</SubScript>
      <IbanButton aria-label={t("attendance.copyIban")} onClick={copyIban} type="button">
        <span>
          <IbanLabel>IBAN</IbanLabel>
          <IbanValue>{HONEYMOON_IBAN}</IbanValue>
          <IbanHint aria-live="polite">{copied ? t("attendance.copied") : t("attendance.tapToCopy")}</IbanHint>
        </span>
      </IbanButton>

      <Divider aria-hidden="true" />
      <SubScript as="h3">{t("attendance.contacts")}</SubScript>
      <ContactList>
        {CONTACTS.map((contact) => (
          <ContactCard key={contact.name}>
            <ContactAvatar>
              <Character facing={contact.facing} model={contact.model} />
            </ContactAvatar>
            <ContactInfo>
              <ContactName>{contact.name}</ContactName>
              <ContactPhone href={`tel:${contact.tel}`}>{contact.phone}</ContactPhone>
            </ContactInfo>
          </ContactCard>
        ))}
      </ContactList>
    </AttendancePanel>
  );
}
