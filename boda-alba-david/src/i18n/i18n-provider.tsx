import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";

import { I18nContext, type I18nValue } from "./i18n-context";
import {
  detectInitialLanguage,
  languageFromPath,
  LANGUAGES,
  pathForLanguage,
  TRANSLATIONS,
  type LanguageCode,
} from "./languages";
import { translate } from "./translate";

const BASE_PATH = import.meta.env.BASE_URL;
const STORAGE_KEY = "wedding-language";

function readInitialLanguage(): LanguageCode {
  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // almacenamiento no disponible
  }
  return detectInitialLanguage(languageFromPath(window.location.pathname, BASE_PATH), stored);
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(readInitialLanguage);

  const setLanguage = useCallback((code: LanguageCode) => {
    setLanguageState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // almacenamiento no disponible
    }
  }, []);

  useEffect(() => {
    // La URL siempre lleva el idioma activo ({raíz}/es/...), conservando query y hash.
    const path = pathForLanguage(language, BASE_PATH);
    if (window.location.pathname === path) return;
    const { search, hash } = window.location;
    window.history.replaceState(null, "", `${path}${search}${hash}`);
  }, [language]);

  useEffect(() => {
    document.documentElement.lang = LANGUAGES.find((item) => item.code === language)!.htmlLang;
    document.documentElement.translate = false;
  }, [language]);

  const value = useMemo<I18nValue>(() => {
    const dictionary = TRANSLATIONS[language];
    return { language, setLanguage, t: (key, params) => translate(dictionary, key, params) };
  }, [language, setLanguage]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
