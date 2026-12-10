import { useId, useState, type FormEvent } from "react";

import { useAccess } from "../../../access";
import { useTranslation } from "../../../i18n";
import { PillButton } from "../../atoms/pill-button";
import { AccessError, AccessFormElement, AccessInput, AccessLabel } from "./styles";

/** Pide la contraseña de acceso; al acertar, `AccessProvider` desbloquea el resto de la web. */
export function AccessForm() {
  const { unlock } = useAccess();
  const { t } = useTranslation();
  const inputId = useId();
  const [password, setPassword] = useState("");
  const [hasError, setHasError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [isChecking, setIsChecking] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isChecking || password.trim() === "") return;
    setIsChecking(true);
    const ok = await unlock(password);
    setIsChecking(false);
    if (!ok) {
      setHasError(true);
      setAttempt((value) => value + 1);
    }
  };

  return (
    <AccessFormElement $shake={hasError} key={attempt} onSubmit={handleSubmit} data-testid="access-form">
      <AccessLabel htmlFor={inputId}>{t("access.prompt")}</AccessLabel>
      <AccessInput
        aria-describedby={hasError ? `${inputId}-error` : undefined}
        aria-invalid={hasError}
        autoCapitalize="none"
        autoFocus
        autoComplete="off"
        id={inputId}
        onChange={(event) => {
          setPassword(event.target.value);
          setHasError(false);
        }}
        placeholder={t("access.placeholder")}
        type="password"
        value={password}
      />
      {hasError && (
        <AccessError id={`${inputId}-error`} role="alert">
          {t("access.error")}
        </AccessError>
      )}
      <PillButton badge="→" disabled={isChecking} type="submit">
        {t("access.submit")}
      </PillButton>
    </AccessFormElement>
  );
}
