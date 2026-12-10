import { ca } from "./locales/ca";
import { dw } from "./locales/dw";
import { en } from "./locales/en";
import { es, type Translations } from "./locales/es";
import { ko } from "./locales/ko";
import { pi } from "./locales/pi";
import { sv } from "./locales/sv";
import { tr } from "./locales/tr";

export const LANGUAGES = [
  { code: "es", name: "Español", htmlLang: "es" },
  { code: "en", name: "English", htmlLang: "en" },
  { code: "tr", name: "Türkçe", htmlLang: "tr" },
  { code: "ca", name: "Valencià", htmlLang: "ca-valencia" },
  { code: "ko", name: "한국어", htmlLang: "ko" },
  { code: "sv", name: "Svenska", htmlLang: "sv" },
  { code: "dw", name: "Khuzdul", htmlLang: "art-x-khuzdul" },
  { code: "pi", name: "Pirata", htmlLang: "es-x-pirata" },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]["code"];

export const DEFAULT_LANGUAGE: LanguageCode = "es";

export const TRANSLATIONS: Record<LanguageCode, Translations> = { es, en, tr, ca, ko, sv, dw, pi };

export function isLanguageCode(value: unknown): value is LanguageCode {
  return LANGUAGES.some((language) => language.code === value);
}

// `basePath` es la raíz de la app (`/boda-david-alba/`); el idioma va justo detrás: `{raíz}es/`, `{raíz}en/`…
/** Idioma indicado por la ruta (`/raíz/en/...`), o `null` si no hay uno válido. */
export function languageFromPath(pathname: string, basePath: string): LanguageCode | null {
  if (!pathname.startsWith(basePath)) return null;
  const segment = pathname.slice(basePath.length).split("/")[0].toLowerCase();
  return isLanguageCode(segment) ? segment : null;
}

export function pathForLanguage(code: LanguageCode, basePath: string): string {
  return `${basePath}${code}/`;
}

/**
 * Idioma inicial, por prioridad: el de la ruta, el que eligió el usuario si está guardado y,
 * si no, español (no se usa el del navegador).
 */
export function detectInitialLanguage(pathLanguage: LanguageCode | null, stored: string | null): LanguageCode {
  if (pathLanguage) return pathLanguage;
  return isLanguageCode(stored) ? stored : DEFAULT_LANGUAGE;
}
