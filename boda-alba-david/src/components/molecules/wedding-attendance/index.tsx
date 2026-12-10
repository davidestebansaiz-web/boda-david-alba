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
      <ScriptHeading id="attendance-title">Confirma tu asistencia</ScriptHeading>
      <p>Cuéntanos si vienes para que podamos tener tu sitio preparado.</p>
      <PillLink href={ATTENDANCE_FORM_URL}>Ir al formulario de asistencia</PillLink>

      <Divider aria-hidden="true" />
      <SubScript>Y por si quisieras ayudarnos con la luna de miel</SubScript>
      <IbanButton aria-label="Copiar IBAN" onClick={copyIban} type="button">
        <span>
          <IbanLabel>IBAN</IbanLabel>
          <IbanValue>{HONEYMOON_IBAN}</IbanValue>
          <IbanHint aria-live="polite">{copied ? "¡Copiado!" : "Toca para copiar"}</IbanHint>
        </span>
      </IbanButton>

      <Divider aria-hidden="true" />
      <SubScript as="h3">Contactos</SubScript>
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
