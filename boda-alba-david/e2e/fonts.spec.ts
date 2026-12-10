import type { Page } from "@playwright/test";
import { test, expect, expectActive, openApp, settle } from "./helpers";

const fam = (page: Page, selector: string) =>
  page.locator(selector).first().evaluate((el) => getComputedStyle(el).fontFamily);

async function visit(page: Page, i: number) {
  if (i > 0) { await page.getByRole("button", { name: ["", "Mensajes", "Horarios", "Cómo llegar", "Asistencia", "Banda sonora"][i], exact: true }).click(); await expectActive(page, i); await settle(page); }
}

test.describe("Fonts", () => {
  test("headings Fraunces, script Satisfy, body Source Sans 3", async ({ page }) => {
    await openApp(page);
    const body = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
    expect(body).toContain("Source Sans 3");

    // Inicio: todos los h1/h2/h3 y spans visibles, informe de familias
    const report: Record<string, string[]> = {};
    for (let i = 0; i <= 5; i++) {
      await visit(page, i);
      const rows = await page.evaluate(() => {
        const out: string[] = [];
        const active = [...document.querySelectorAll<HTMLElement>("[data-view]")].find((e) => !e.hasAttribute("inert"))!;
        active.querySelectorAll<HTMLElement>("h1,h2,h3,h4,p,span,button,a,li,label").forEach((el) => {
          if (!el.childNodes.length || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim())) return;
          out.push(`${el.tagName.toLowerCase()}|${getComputedStyle(el).fontFamily.split(",")[0].replace(/"/g, "")}|${el.textContent!.trim().slice(0, 30)}`);
        });
        return out;
      });
      report[`view-${i}`] = rows;
      for (const r of rows) {
        const [tag, family] = r.split("|");
        if (/^h[1-4]$/.test(tag)) {
          // Los h2 de acento ("El plan del día", "Confirma tu asistencia") son script por diseño.
          const isScriptAccent = /plan del d|Confirma tu asistencia|La banda sonora/.test(r);
          expect(family, `heading in view ${i}: ${r}`).toBe(isScriptAccent ? "Satisfy" : "Fraunces");
        }
        expect(["Fraunces", "Satisfy", "Source Sans 3"], `view ${i}: ${r}`).toContain(family);
      }
    }
    test.info().annotations.push({ type: "fonts", description: JSON.stringify(report).slice(0, 3000) });
    const chrome = await fam(page, '[data-testid="bottom-menu"] button');
    expect(chrome).toMatch(/Fraunces|Source Sans 3/);
    const used = new Set(Object.values(report).flat().map((r) => r.split("|")[1]));
    expect(used.has("Satisfy")).toBe(true);
    expect(used.has("Fraunces")).toBe(true);
    expect(used.has("Source Sans 3")).toBe(true);
    const loaded = await page.evaluate(async () => { await document.fonts.ready; return [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family); });
    test.info().annotations.push({ type: "loadedFonts", description: loaded.join(", ") });
  });
});
