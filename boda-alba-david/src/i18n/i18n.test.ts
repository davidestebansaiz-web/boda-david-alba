import { describe, expect, it } from "vitest";

import { detectInitialLanguage, languageFromPath, pathForLanguage, TRANSLATIONS } from "./languages";
import { translate } from "./translate";

function flatten(obj: object, prefix = ""): string[] {
  return Object.entries(obj).flatMap(([key, value]) =>
    typeof value === "string" ? [`${prefix}${key}`] : flatten(value, `${prefix}${key}.`),
  );
}

describe("i18n", () => {
  it("todos los idiomas tienen las mismas claves que el español", () => {
    const keys = flatten(TRANSLATIONS.es).sort();
    for (const dictionary of Object.values(TRANSLATIONS)) {
      expect(flatten(dictionary).sort()).toEqual(keys);
    }
  });

  it("interpola parámetros", () => {
    expect(translate(TRANSLATIONS.en, "common.viewStatus", { view: "Home" })).toBe("View: Home");
  });

  it("prioriza la ruta, luego lo guardado y, si no, español", () => {
    expect(detectInitialLanguage("en", "ko")).toBe("en");
    expect(detectInitialLanguage(null, "ko")).toBe("ko");
    expect(detectInitialLanguage(null, "xx")).toBe("es");
    expect(detectInitialLanguage(null, null)).toBe("es");
  });

  it("lee el idioma de {raíz}/xx/ y construye la ruta", () => {
    expect(languageFromPath("/boda/en/", "/boda/")).toBe("en");
    expect(languageFromPath("/boda/KO", "/boda/")).toBe("ko");
    expect(languageFromPath("/boda/", "/boda/")).toBeNull();
    expect(languageFromPath("/boda/xx/", "/boda/")).toBeNull();
    expect(languageFromPath("/otra/en/", "/boda/")).toBeNull();
    expect(pathForLanguage("sv", "/boda/")).toBe("/boda/sv/");
  });
});
