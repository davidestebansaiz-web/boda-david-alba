import { ca } from "./locales/ca";
import { en } from "./locales/en";
import { es, type Translations } from "./locales/es";
import { ko } from "./locales/ko";
import { sv } from "./locales/sv";
import { tr } from "./locales/tr";

export const LANGUAGES = [
  { code: "es", name: "Español", htmlLang: "es" },
  { code: "en", name: "English", htmlLang: "en" },
  { code: "tr", name: "Türkçe", htmlLang: "tr" },
  { code: "ca", name: "Valencià", htmlLang: "ca-valencia" },
  { code: "ko", name: "한국어", htmlLang: "ko" },
  { code: "sv", name: "Svenska", htmlLang: "sv" },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]["code"];

export const DEFAULT_LANGUAGE: LanguageCode = "es";

export const TRANSLATIONS: Record<LanguageCode, Translations> = { es, en, tr, ca, ko, sv };

export function isLanguageCode(value: unknown): value is LanguageCode {
  return LANGUAGES.some((language) => language.code === value);
}

/** Idioma inicial: el guardado por el usuario, si no el del navegador, si no español. */
export function detectInitialLanguage(
  stored: string | null,
  browserLanguages: readonly string[],
): LanguageCode {
  if (isLanguageCode(stored)) return stored;
  for (const tag of browserLanguages) {
    const base = tag.toLowerCase().split("-")[0];
    if (isLanguageCode(base)) return base;
  }
  return DEFAULT_LANGUAGE;
}
