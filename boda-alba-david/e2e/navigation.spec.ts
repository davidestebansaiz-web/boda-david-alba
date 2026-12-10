import { test, expect, key, activeLabel, expectActive, openApp, settle, swipe, VIEW_LABELS, wheel } from "./helpers";

test.describe("Scroll moves between views", () => {
  test("wheel advances one view and ignores events during the transition", async ({ page }) => {
    await openApp(page);
    await expectActive(page, 0);
    await wheel(page, 100);
    await wheel(page, 100);
    await wheel(page, 100);
    await expectActive(page, 1);
    await page.waitForTimeout(300);
    expect(await activeLabel(page)).toBe("Mensajes"); // sigue en 1, no saltó a 2/3
  });

  test("wheel up goes back", async ({ page }) => {
    await openApp(page);
    await wheel(page, 100);
    await expectActive(page, 1);
    await settle(page);
    await wheel(page, -100);
    await expectActive(page, 0);
  });

  test("a new wheel gesture after the lock advances again", async ({ page }) => {
    await openApp(page);
    for (let i = 1; i <= 5; i++) {
      await wheel(page, 100);
      await expectActive(page, i);
      await settle(page);
    }
  });

  test("real mouse wheel (page.mouse.wheel) advances", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop only");
    await openApp(page);
    await page.mouse.move(640, 300);
    await page.mouse.wheel(0, 120);
    await expectActive(page, 1);
  });

  test("keyboard ArrowDown/PageDown/Space and ArrowUp/PageUp", async ({ page }) => {
    await openApp(page);
    await key(page, "ArrowDown");
    await expectActive(page, 1);
    await settle(page);
    await key(page, "PageDown");
    await expectActive(page, 2);
    await settle(page);
    await key(page, "Space");
    await expectActive(page, 3);
    await settle(page);
    await key(page, "ArrowUp");
    await expectActive(page, 2);
    await settle(page);
    await key(page, "PageUp");
    await expectActive(page, 1);
  });

  test("limits: no change before first / after last, page does not scroll", async ({ page }) => {
    await openApp(page);
    await wheel(page, -100);
    await page.keyboard.press("ArrowUp");
    await page.waitForTimeout(500);
    await expectActive(page, 0);
    for (let i = 1; i <= 5; i++) {
      await key(page, "ArrowDown");
      await expectActive(page, i);
      await settle(page);
    }
    await wheel(page, 100);
    await page.keyboard.press("PageDown");
    await page.waitForTimeout(500);
    await expectActive(page, 5);
    const scroll = await page.evaluate(() => [window.scrollY, document.documentElement.scrollTop, document.body.scrollHeight - window.innerHeight]);
    expect(scroll[0]).toBe(0);
    expect(scroll[1]).toBe(0);
    expect(scroll[2]).toBeLessThanOrEqual(0);
  });

  test("swipe up / down on touch devices", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await openApp(page);
    await swipe(page, -120);
    await expectActive(page, 1);
    await settle(page);
    await swipe(page, 120);
    await expectActive(page, 0);
  });

  test("swipe shorter than 50 px does nothing", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await openApp(page);
    await swipe(page, -30);
    await page.waitForTimeout(600);
    await expectActive(page, 0);
  });

  test("hash syncs the initial view", async ({ page }) => {
    await openApp(page, "#horarios");
    await expectActive(page, 2);
  });
});

test.describe("Fixed bottom menu", () => {
  test("menu is visible on every view, fixed at the bottom, and Inicio has no active entry", async ({ page }) => {
    await openApp(page);
    const menu = page.getByTestId("bottom-menu");
    await expect(menu).toBeVisible();
    await expect(menu.locator("[aria-current]")).toHaveCount(0);
    const names = await menu.getByRole("button").allTextContents();
    expect(names.map((n) => n.trim())).toEqual(["Mensajes", "Horarios", "Cómo llegar", "Asistencia", "Banda sonora"]);
    const vp = page.viewportSize()!;
    for (let i = 0; i <= 5; i++) {
      if (i > 0) { await key(page, "ArrowDown"); await expectActive(page, i); await settle(page); }
      const box = (await menu.boundingBox())!;
      expect(box.y + box.height).toBeGreaterThan(vp.height - 60);
      expect(box.y + box.height).toBeLessThanOrEqual(vp.height + 1);
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(vp.width + 1);
    }
  });

  test("active entry highlighted with aria-current", async ({ page }) => {
    await openApp(page);
    const menu = page.getByTestId("bottom-menu");
    for (let i = 1; i <= 5; i++) {
      await key(page, "ArrowDown");
      await expectActive(page, i);
      await settle(page);
      await expect(menu.locator("[aria-current]")).toHaveCount(1);
      await expect(menu.getByRole("button", { name: VIEW_LABELS[i], exact: true })).toHaveAttribute("aria-current", "true");
    }
  });

  test("menu jumps directly without passing through intermediate views", async ({ page }) => {
    await openApp(page);
    await page.evaluate(() => {
      const seen: string[] = [];
      (window as unknown as { __seen: string[] }).__seen = seen;
      const status = document.querySelector('[role="status"][aria-live="polite"]')!;
      new MutationObserver(() => seen.push(status.textContent ?? "")).observe(status, { childList: true, subtree: true, characterData: true });
    });
    await page.getByRole("button", { name: "Banda sonora", exact: true }).click();
    await expectActive(page, 5);
    await page.waitForTimeout(800);
    const seen = await page.evaluate(() => (window as unknown as { __seen: string[] }).__seen);
    expect(seen.join("|")).not.toMatch(/Mensajes|Horarios|Asistencia/);
    await settle(page);
    await page.getByRole("button", { name: "Mensajes", exact: true }).click();
    await expectActive(page, 1);
    await expect(page).toHaveURL(/#mensajes$/);
  });
});

test.describe("Horarios internal scroll", () => {
  test("panel consumes wheel while it can scroll, then changes view at its end", async ({ page }) => {
    await openApp(page);
    await page.getByRole("button", { name: "Horarios", exact: true }).click();
    await expectActive(page, 2);
    await settle(page);
    const info = await page.getByTestId("schedule-scroll").evaluate((el) => ({ sh: el.scrollHeight, ch: el.clientHeight }));
    test.info().annotations.push({ type: "schedule", description: JSON.stringify(info) });
    test.skip(info.sh <= info.ch + 1, "Horarios fits without internal scroll in this viewport; gesture goes straight to next view");
    await wheel(page, 100, '[data-testid="schedule-scroll"]');
    await page.waitForTimeout(500);
    await expectActive(page, 2); // el panel se come el gesto
    await page.getByTestId("schedule-scroll").evaluate((el) => { el.scrollTop = el.scrollHeight; });
    await wheel(page, 100, '[data-testid="schedule-scroll"]');
    await expectActive(page, 3);
  });
});
