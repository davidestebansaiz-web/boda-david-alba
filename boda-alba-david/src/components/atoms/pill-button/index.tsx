import type { ButtonHTMLAttributes } from "react";

import { PillButtonBadge, PillButtonElement } from "./styles";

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
