import { test, expect, captureScene, expectActive, key, meanDiff, openApp, settle, wheel } from "./helpers";

/**
 * Direccion de la transicion, medida de forma determinista (con el WebGL en swiftshader los
 * frames son demasiado lentos para muestrear la animacion): keyframe inicial de la animacion
 * de entrada y transform de reposo de la vista saliente (que sigue montada como vecina).
 */
async function transitionInfo(page: import("@playwright/test").Page, entering: string, leaving: string) {
  return page.evaluate(([enteringId, leavingId]) => {
    const slot = (id: string) => document.querySelector<HTMLElement>(`[data-view="${id}"]`)!;
    const enterAnim = slot(enteringId).getAnimations().find((a) => a instanceof CSSAnimation);
    const kf = enterAnim?.effect?.getKeyframes() ?? [];
    const ty = (t: string | undefined) => (!t || t === "none" ? 0 : new DOMMatrix(t).m42);
    const from = kf.length ? String((kf[0] as unknown as { transform?: string }).transform ?? "none") : "none";
    return {
      enterFromTranslateY: ty(from),
      enterFromRaw: from,
      leavingRestTy: ty(getComputedStyle(slot(leavingId)).transform),
      leavingVisible: getComputedStyle(slot(leavingId)).visibility,
    };
  }, [entering, leaving]);
}

test.describe("Vertical view transition", () => {
  test("forward: new content enters from below, old leaves upwards", async ({ page }) => {
    await openApp(page);
    await wheel(page, 100);
    await expectActive(page, 1);
    await page.waitForTimeout(1500);
    const info = await transitionInfo(page, "mensajes", "inicio");
    test.info().annotations.push({ type: "forward", description: JSON.stringify(info) });
    expect(info.enterFromTranslateY).toBeGreaterThan(1);  // entra desde abajo
    expect(info.leavingRestTy).toBeLessThan(-1);          // sale hacia arriba
  });

  test("backward: reverse direction", async ({ page }) => {
    await openApp(page);
    await wheel(page, 100);
    await expectActive(page, 1);
    await settle(page);
    await wheel(page, -100);
    await expectActive(page, 0);
    await page.waitForTimeout(1500);
    const info = await transitionInfo(page, "inicio", "mensajes");
    test.info().annotations.push({ type: "backward", description: JSON.stringify(info) });
    expect(info.enterFromTranslateY).toBeLessThan(-1);    // entra desde arriba
    expect(info.leavingRestTy).toBeGreaterThan(1);        // sale hacia abajo
  });

  test("reduced motion: fade only (no translate)", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openApp(page, "", true);
    await wheel(page, 100);
    await expectActive(page, 1);
    await page.waitForTimeout(1500);
    const info = await transitionInfo(page, "mensajes", "inicio");
    test.info().annotations.push({ type: "reduced", description: JSON.stringify(info) });
    expect(info.enterFromTranslateY).toBe(0);
    expect(info.leavingRestTy).toBe(0);
    await expect(page.getByTestId("view-mensajes")).toHaveCSS("opacity", "1");
    await page.emulateMedia({ reducedMotion: "no-preference" });
  });
});

test.describe("Background scene zoom and overlay", () => {
  test("overlay: 0 on Inicio, >0 on others; fades out when returning", async ({ page }) => {
    await openApp(page);
    const overlay = page.getByTestId("scene-overlay");
    await expect(overlay).toHaveCSS("opacity", "0");
    const seen: number[] = [];
    for (let i = 1; i <= 4; i++) {
      await key(page, "ArrowDown");
      await expectActive(page, i);
      await page.waitForTimeout(1000);
      const o = parseFloat(await overlay.evaluate((el) => getComputedStyle(el).opacity));
      seen.push(o);
      expect(o).toBeGreaterThan(0.1);
      expect(o).toBeLessThanOrEqual(0.7);
    }
    test.info().annotations.push({ type: "overlay", description: seen.join(", ") });
    for (let i = 3; i >= 0; i--) { await key(page, "ArrowUp"); await settle(page); }
    await expectActive(page, 0);
    await page.waitForTimeout(800);
    await expect(overlay).toHaveCSS("opacity", "0");
  });

  test("scene stays mounted and camera zoom changes leaving / returning to Inicio", async ({ page }) => {
    await openApp(page);
    await expect(page.locator("canvas")).toHaveCount(await page.locator("canvas").count());
    const baseA = await captureScene(page);
    await page.waitForTimeout(600);
    const baseB = await captureScene(page);
    const noise = await meanDiff(page, baseA, baseB);

    await key(page, "ArrowDown");
    await expectActive(page, 1);
    await page.waitForTimeout(5000); // amortiguado + frames lentos
    const zoomed = await captureScene(page);
    const away = await meanDiff(page, baseA, zoomed);

    await key(page, "ArrowUp");
    await expectActive(page, 0);
    await page.waitForTimeout(6000);
    const back = await captureScene(page);
    const returned = await meanDiff(page, baseA, back);

    test.info().annotations.push({ type: "diff", description: `noise=${noise.toFixed(2)} away=${away.toFixed(2)} returned=${returned.toFixed(2)}` });
    expect(away).toBeGreaterThan(noise * 3 + 3);
    expect(returned).toBeLessThan(away / 2);
    expect(await page.locator("canvas").count()).toBeGreaterThan(0);
  });

  test("camera preset differs per non-Inicio view", async ({ page }) => {
    await openApp(page);
    await key(page, "ArrowDown");
    await expectActive(page, 1);
    await page.waitForTimeout(4500);
    const mensajes = await captureScene(page);
    await settle(page);
    await key(page, "ArrowDown");
    await expectActive(page, 2);
    await page.waitForTimeout(4500);
    const horarios = await captureScene(page);
    expect(await meanDiff(page, mensajes, horarios)).toBeGreaterThan(1);
  });
});

test.describe("Fixed chrome", () => {
  test("pill and progress stay fixed; progress thumb moves with the view", async ({ page }) => {
    await openApp(page);
    const pill = page.getByTestId("top-pill");
    const progress = page.getByTestId("progress-indicator");
    const thumb = page.getByTestId("progress-thumb");
    const pillBox0 = (await pill.boundingBox())!;
    const progBox0 = (await progress.boundingBox())!;
    const vp = page.viewportSize()!;
    expect(pillBox0.x).toBeLessThan(vp.width / 2);
    expect(progBox0.x).toBeGreaterThan(vp.width / 2);
    const ys: number[] = [];
    for (let i = 0; i <= 4; i++) {
      if (i > 0) { await key(page, "ArrowDown"); await expectActive(page, i); }
      await page.waitForTimeout(900);
      await expect(pill).toBeVisible();
      await expect(progress).toBeVisible();
      await expect(progress).toHaveAttribute("aria-valuenow", String(i + 1));
      const pb = (await pill.boundingBox())!;
      expect(Math.abs(pb.x - pillBox0.x)).toBeLessThan(1);
      expect(Math.abs(pb.y - pillBox0.y)).toBeLessThan(1);
      ys.push((await thumb.boundingBox())!.y);
      await settle(page);
    }
    test.info().annotations.push({ type: "thumbY", description: ys.map((y) => y.toFixed(0)).join(", ") });
    for (let i = 1; i < ys.length; i++) expect(ys[i]).toBeGreaterThan(ys[i - 1] + 1);
  });
});
