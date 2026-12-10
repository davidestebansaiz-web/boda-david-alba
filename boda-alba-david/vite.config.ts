import react from "@vitejs/plugin-react";
import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vitest/config";

import { LANGUAGES } from "./src/i18n/languages";

/**
 * Hosting estático (GitHub Pages): las rutas {raíz}/es/, {raíz}/en/… no son archivos reales, así
 * que se copia el index.html en cada carpeta de idioma (y en 404.html como respaldo).
 */
function languageRoutes(): Plugin {
  let outDir = "dist";
  return {
    name: "language-routes",
    apply: "build",
    configResolved: (config) => {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const indexPath = resolve(outDir, "index.html");
      LANGUAGES.forEach(({ code }) => {
        mkdirSync(resolve(outDir, code), { recursive: true });
        copyFileSync(indexPath, resolve(outDir, code, "index.html"));
      });
      copyFileSync(indexPath, resolve(outDir, "404.html"));
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), languageRoutes()],
  base: '/boda-david-alba/',
  server: {
    proxy: {
      "/public": "http://localhost:3000",
      "/admin": "http://localhost:3000",
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
    exclude: ["e2e/**", "node_modules/**", "dist/**"],
  },
});
