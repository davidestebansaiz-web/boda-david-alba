import { describe, expect, it } from "vitest";

import { detectInitialLanguage, TRANSLATIONS } from "./languages";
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

  it("detecta el idioma guardado, el del navegador o español", () => {
    expect(detectInitialLanguage("ko", ["en"])).toBe("ko");
    expect(detectInitialLanguage(null, ["sv-SE", "en"])).toBe("sv");
    expect(detectInitialLanguage("xx", ["fr"])).toBe("es");
  });
});
