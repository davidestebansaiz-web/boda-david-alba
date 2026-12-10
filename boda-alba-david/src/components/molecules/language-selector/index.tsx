import { useEffect, useRef, useState } from "react";

import { LANGUAGES, useTranslation } from "../../../i18n";
import { Flag } from "./flags";
import { Chevron, FlagIcon, Menu, Option, SelectorRoot, Trigger } from "./styles";

export function LanguageSelector() {
  const { language, setLanguage, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = LANGUAGES.find((item) => item.code === language)!;

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent && event.key !== "Escape") return;
      if (event instanceof PointerEvent && rootRef.current?.contains(event.target as Node)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <SelectorRoot data-testid="language-selector" ref={rootRef}>
      <Trigger
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`${t("common.language")}: ${current.name}`}
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        <FlagIcon>
          <Flag code={current.code} />
        </FlagIcon>
        <Chevron $open={open} aria-hidden="true" />
      </Trigger>
      {open && (
        <Menu>
          {LANGUAGES.map((item) => {
            const isActive = item.code === language;
            return (
              <li key={item.code}>
                <Option
                  $active={isActive}
                  aria-current={isActive ? "true" : undefined}
                  lang={item.htmlLang}
                  onClick={() => {
                    setLanguage(item.code);
                    setOpen(false);
                  }}
                  type="button"
                >
                  <FlagIcon>
                    <Flag code={item.code} />
                  </FlagIcon>
                  {item.name}
                </Option>
              </li>
            );
          })}
        </Menu>
      )}
    </SelectorRoot>
  );
}
