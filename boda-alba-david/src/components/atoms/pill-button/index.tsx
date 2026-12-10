import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

import { PillButtonBadge, PillButtonElement, PillLinkElement } from "./styles";

type PillButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  badge?: string;
};

export function PillButton({ badge = "A", children, type = "button", ...props }: PillButtonProps) {
  return (
    <PillButtonElement type={type} {...props}>
      <PillButtonBadge aria-hidden="true">{badge}</PillButtonBadge>
      {children}
    </PillButtonElement>
  );
}

type PillLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  badge?: string;
  href: string;
};

/** Enlace externo con el aspecto del botón pastilla; se abre en una pestaña nueva. */
export function PillLink({ badge = "A", children, ...props }: PillLinkProps) {
  return (
    <PillLinkElement rel="noopener noreferrer" target="_blank" {...props}>
      <PillButtonBadge aria-hidden="true">{badge}</PillButtonBadge>
      {children}
    </PillLinkElement>
  );
}
