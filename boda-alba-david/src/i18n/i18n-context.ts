import { createContext, useContext } from "react";

import { DEFAULT_LANGUAGE, TRANSLATIONS, type LanguageCode } from "./languages";
import { translate, type TranslateFn } from "./translate";

export type I18nValue = {
  language: LanguageCode;
  setLanguage: (code: LanguageCode) => void;
  t: TranslateFn;
};

// Sin proveedor (p. ej. en tests) se usa español.
const fallback: I18nValue = {
  language: DEFAULT_LANGUAGE,
  setLanguage: () => {},
  t: (key, params) => translate(TRANSLATIONS[DEFAULT_LANGUAGE], key, params),
};

export const I18nContext = createContext<I18nValue>(fallback);

export function useTranslation(): I18nValue {
  return useContext(I18nContext);
}
