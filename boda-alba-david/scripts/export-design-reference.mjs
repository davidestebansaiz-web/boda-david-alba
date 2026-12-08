// Renderiza los tableros del canvas de diseño (HTML descargado) y guarda capturas en e2e/reference/.
// Uso: node scripts/export-design-reference.mjs <carpeta-descargada-del-canvas>
import { chromium } from "@playwright/test";
import { readFileSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(process.argv[2]);
const out = resolve("e2e/reference");
const boards = { Scroll: [1360, 4600], Movil: [1360, 1900], Paleta: [1360, 1500], Azulejo: [1360, 620] };
const browser = await chromium.launch();
for (const [name, [w, h]] of Object.entries(boards)) {
  const file = join(root, "project", name + ".dc.html");
  if (!existsSync(file)) continue;
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.startsWith("/_blob/")) return route.fulfill({ path: join(root, url.pathname.slice(7) + ".png"), contentType: "image/png" });
    if (url.pathname.endsWith("support.js")) return route.fulfill({ path: join(root, "artifact-type/dc-runtime.js"), contentType: "text/javascript" });
    if (url.pathname.endsWith(".dc.html")) return route.fulfill({ body: readFileSync(file), contentType: "text/html" });
    return route.continue();
  });
  await page.goto("http://design.local/project/" + name + ".dc.html");
  await page.waitForTimeout(2500);
  await page.screenshot({ path: join(out, name + ".png"), fullPage: true });
  // Un recorte por vista (los marcos del tablero miden 1280x820).
  const boxes = await page.evaluate(() =>
    [...document.querySelectorAll("div")]
      .filter((el) => (el.offsetWidth === 1280 && el.offsetHeight === 820) || (el.offsetWidth >= 388 && el.offsetWidth <= 394 && el.offsetHeight >= 840 && el.offsetHeight <= 850))
      .map((el) => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, width: r.width, height: r.height }; }));
  const unique = boxes.filter((b, i) => boxes.findIndex((o) => Math.abs(o.x - b.x) < 8 && Math.abs(o.y - b.y) < 8) === i);
  for (const [i, clip] of unique.entries()) {
    await page.screenshot({ path: join(out, name.toLowerCase() + "-view-" + (i + 1) + ".png"), fullPage: true, clip });
  }
  await page.close();
}
await browser.close();
