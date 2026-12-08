import path from "node:path";
import { test, expect, expectActive, gridScore, openApp, settle, shotPath, VIEW_LABELS } from "./helpers";

const REF = path.resolve(import.meta.dirname, "reference");

test.describe("Visual comparison per view", () => {
  test("screenshot each view and compare against the design reference", async ({ page, isMobile }) => {
    test.setTimeout(240_000);
    const prefix = isMobile ? "movil" : "scroll";
    const tag = isMobile ? "mobile" : "desktop";
    await openApp(page);
    await page.waitForTimeout(3000);
    const scores: string[] = [];
    for (let i = 0; i <= 4; i++) {
      if (i > 0) {
        await page.getByRole("button", { name: VIEW_LABELS[i], exact: true }).click();
        await expectActive(page, i);
        await settle(page);
      }
      await page.waitForTimeout(5000); // zoom amortiguado
      const buf = await page.screenshot({ path: shotPath(`${tag}-view-${i + 1}.png`) });
      const score = await gridScore(page, buf.toString("base64"), path.join(REF, `${prefix}-view-${i + 1}.png`));
      scores.push(`${i + 1}:${score.toFixed(1)}`);
      // El menú nunca debe desbordar ni quedar fuera del viewport
      const box = (await page.getByTestId("bottom-menu").boundingBox())!;
      const vp = page.viewportSize()!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(vp.width + 1);
      expect(box.y + box.height).toBeLessThanOrEqual(vp.height + 1);
    }
    test.info().annotations.push({ type: "gridScore", description: scores.join(" ") });
    console.log(`[${tag}] gridScore (mean abs diff 0-255, lower=closer): ${scores.join(" ")}`);
  });

  test("no horizontal overflow and panels fit inside the viewport on every view", async ({ page }) => {
    await openApp(page);
    const vp = page.viewportSize()!;
    const ids = ["", "", "schedule-panel", "attendance-panel", "soundtrack-panel"];
    for (let i = 0; i <= 4; i++) {
      if (i > 0) { await page.getByRole("button", { name: VIEW_LABELS[i], exact: true }).click(); await expectActive(page, i); await settle(page); }
      await page.waitForTimeout(800);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `horizontal overflow in view ${i}`).toBeLessThanOrEqual(0);
      if (ids[i]) {
        const b = (await page.getByTestId(ids[i]).boundingBox())!;
        const menu = (await page.getByTestId("bottom-menu").boundingBox())!;
        expect(b.x, `${ids[i]} left`).toBeGreaterThanOrEqual(0);
        expect(b.x + b.width, `${ids[i]} right`).toBeLessThanOrEqual(vp.width + 1);
        expect(b.y, `${ids[i]} top`).toBeGreaterThanOrEqual(0);
        expect(b.y + b.height, `${ids[i]} overlaps bottom menu`).toBeLessThanOrEqual(menu.y + 2);
      }
    }
  });
});
