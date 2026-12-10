import "@testing-library/jest-dom/vitest";

// jsdom no expone crypto.subtle; se usa la implementación de Node.
import { webcrypto } from "node:crypto";

if (!globalThis.crypto?.subtle) {
  Object.defineProperty(globalThis, "crypto", { value: webcrypto, configurable: true });
}
