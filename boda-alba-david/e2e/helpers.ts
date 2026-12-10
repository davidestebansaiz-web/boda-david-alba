/* eslint-disable react-hooks/rules-of-hooks -- `use` es el callback de fixtures de Playwright, no un hook de React */
import { test as base, expect, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

import { ACCESS_PASSWORD_HASH, ACCESS_STORAGE_KEY } from "../src/config/access";

export const VIEW_IDS = ["inicio", "mensajes", "horarios", "como-llegar", "asistencia", "banda-sonora"] as const;
export const VIEW_LABELS = ["Inicio", "Mensajes", "Horarios", "Cómo llegar", "Asistencia", "Banda sonora"];
export const SCENE_SELECTOR = 'section[aria-label="Escena 3D de la boda"]';

/**
 * La carga del WebGL con swiftshader tarda ~100 s, así que todos los tests de un worker
 * comparten una única página (fixture `page` sobrescrito) y se reinician navegando a Inicio.
 */
export const test = base.extend<object, { sharedPage: Page }>({
  sharedPage: [
    async ({ browser }, use, workerInfo) => {
      const { viewport, hasTouch, isMobile, userAgent, deviceScaleFactor } = workerInfo.project.use;
      const context = await browser.newContext({
        baseURL: workerInfo.project.use.baseURL, viewport, hasTouch, isMobile, userAgent, deviceScaleFactor,
      });
      const page = await context.newPage();
      page.setDefaultTimeout(90_000);
      await use(page);
      await context.close();
    },
    { scope: "worker", timeout: 600_000 },
  ],
  page: async ({ sharedPage }, use) => { await use(sharedPage); },
});
export { expect };

const loaded = new WeakSet<Page>();

async function waitLoaded(page: Page): Promise<void> {
  await expect(page.getByTestId("view-inicio").or(page.locator('[data-view]').first()).first())
    .toBeAttached({ timeout: 240_000 });
  // Los spinners de carga permanecen en el DOM pero se desvanecen (opacity 0) al terminar.
  await page
    .waitForFunction(
      () => [...document.querySelectorAll('[role="status"][aria-label]')].every(
        (el) => getComputedStyle(el).opacity === "0",
      ),
      undefined,
      { timeout: 240_000 },
    )
    .catch(() => undefined);
  await page.waitForTimeout(1500);
}

/** Primera vez (o con reload) carga la app; después solo vuelve a Inicio. */
export async function openApp(page: Page, hash = "", reload = false): Promise<void> {
  if (!loaded.has(page) || hash || reload) {
    // La web pide contraseña: se simula una sesión ya desbloqueada.
    await page.addInitScript(
      ([key, value]) => window.localStorage.setItem(key, value),
      [ACCESS_STORAGE_KEY, ACCESS_PASSWORD_HASH],
    );
    await page.goto(`./${hash}`, { waitUntil: "domcontentloaded" });
    if (hash) await page.reload({ waitUntil: "domcontentloaded" });
    loaded.add(page);
    await waitLoaded(page);
    return;
  }
  for (let guard = 0; guard < 6; guard++) {
    const idx = VIEW_LABELS.indexOf(await activeLabel(page));
    if (idx <= 0) break;
    await page.getByRole("button", { name: VIEW_LABELS[idx], exact: true }).first().evaluate(() => undefined).catch(() => undefined);
    await page.keyboard.press("ArrowUp");
    await page.waitForTimeout(1000);
  }
  await page.waitForTimeout(1200);
}

/** Vista activa según el anuncio aria-live ("Vista: X"). */
export async function activeLabel(page: Page): Promise<string> {
  const text = (await page.locator('[role="status"][aria-live="polite"]').first().textContent()) ?? "";
  return text.replace("Vista:", "").trim();
}

export async function expectActive(page: Page, index: number): Promise<void> {
  await expect.poll(() => activeLabel(page), { timeout: 30_000 }).toBe(VIEW_LABELS[index]);
}

/** Dispara un wheel sintético dentro de la página (el WebGL va lento con swiftshader). */
export async function wheel(page: Page, deltaY: number, selector = '[data-testid="scene-overlay"]'): Promise<void> {
  await page.evaluate(
    ({ deltaY, selector }) => {
      const el = document.querySelector(selector) ?? document.body;
      el.dispatchEvent(new WheelEvent("wheel", { deltaY, bubbles: true, cancelable: true }));
    },
    { deltaY, selector },
  );
}

/** Espera a que acabe el bloqueo de animación (700 ms + margen). */
export const settle = (page: Page) => page.waitForTimeout(1300);

export async function goToIndex(page: Page, index: number): Promise<void> {
    const current = VIEW_LABELS.indexOf(await activeLabel(page));
  if (current === index) return;
  if (index === 0) {
    for (let i = current; i > 0; i--) {
      await page.keyboard.press("ArrowUp");
      await settle(page);
    }
  } else {
    await page.getByRole("button", { name: VIEW_LABELS[index], exact: true }).click();
    await settle(page);
  }
  await expectActive(page, index);
}

/** Swipe táctil real vía CDP. dy negativo = deslizar hacia arriba (avanza). */
export async function swipe(page: Page, dy: number, x = 195, y0 = 420): Promise<void> {
  const cdp = await page.context().newCDPSession(page);
  const pt = (yy: number) => [{ x, y: yy, id: 1 }];
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: pt(y0) });
  const steps = 6;
  for (let i = 1; i <= steps; i++) {
    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: pt(y0 + (dy * i) / steps) });
  }
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await cdp.detach();
}

export const SHOT_DIR = path.resolve(import.meta.dirname, "screenshots");
export function shotPath(name: string): string {
  fs.mkdirSync(SHOT_DIR, { recursive: true });
  return path.join(SHOT_DIR, name);
}

/** Captura solo la escena 3D (oculta overlay, contenido y cromo) y la devuelve en base64. */
export async function captureScene(page: Page): Promise<string> {
  const handle = await page.addStyleTag({
    content: `[data-testid="scene-overlay"], [data-testid^="view-"], [data-testid="bottom-menu"],
      [data-testid="top-pill"], [data-testid="progress-indicator"] { visibility: hidden !important; }`,
  });
  const buf = await page.screenshot();
  await handle.evaluate((n) => n.remove());
  return buf.toString("base64");
}

/** Diferencia media absoluta (0..255) entre dos PNG en base64, calculada en el navegador. */
export async function meanDiff(page: Page, a: string, b: string): Promise<number> {
  return page.evaluate(async ({ a, b }) => {
    const load = async (s: string) => {
      const blob = await (await fetch(`data:image/png;base64,${s}`)).blob();
      return createImageBitmap(blob);
    };
    const [ia, ib] = await Promise.all([load(a), load(b)]);
    const W = 160, H = 90;
    const px = (img: ImageBitmap) => {
      const c = new OffscreenCanvas(W, H);
      const ctx = c.getContext("2d")!;
      ctx.drawImage(img, 0, 0, W, H);
      return ctx.getImageData(0, 0, W, H).data;
    };
    const da = px(ia), db = px(ib);
    let sum = 0;
    for (let i = 0; i < da.length; i += 4) {
      sum += (Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2])) / 3;
    }
    return sum / (W * H);
  }, { a, b });
}

/** Compara una captura contra una referencia (rejilla gruesa, estirando a la misma rejilla). */
export async function gridScore(page: Page, shotB64: string, refPath: string): Promise<number> {
  const ref = fs.readFileSync(refPath).toString("base64");
  return page.evaluate(async ({ a, b }) => {
    const load = async (s: string) => createImageBitmap(await (await fetch(`data:image/png;base64,${s}`)).blob());
    const [ia, ib] = await Promise.all([load(a), load(b)]);
    const W = 48, H = Math.round((W * ia.height) / ia.width);
    const px = (img: ImageBitmap) => {
      const c = new OffscreenCanvas(W, H);
      const ctx = c.getContext("2d")!;
      ctx.drawImage(img, 0, 0, W, H);
      return ctx.getImageData(0, 0, W, H).data;
    };
    const da = px(ia), db = px(ib);
    let sum = 0;
    for (let i = 0; i < da.length; i += 4) {
      sum += (Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2])) / 3;
    }
    return sum / (W * H);
  }, { a: shotB64, b: ref });
}

/**
 * Pulsa una tecla de navegacion. Si la vista no cambia en 3 s la repite una vez y deja una
 * anotacion (bajo carga de swiftshader se han visto pulsaciones "perdidas" de ArrowUp).
 */
export async function key(page: Page, k: string): Promise<void> {
  const before = await activeLabel(page);
  await page.keyboard.press(k);
  try {
    await expect.poll(() => activeLabel(page), { timeout: 3000 }).not.toBe(before);
  } catch {
    test.info().annotations.push({ type: "retry", description: `${k} from ${before} needed a second press` });
    await page.keyboard.press(k);
  }
}
