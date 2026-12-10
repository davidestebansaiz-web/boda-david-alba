import { act, cleanup, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { ACCESS_PASSWORD_HASH, ACCESS_STORAGE_KEY } from "../config/access";
import { useAccess } from "./access-context";
import { AccessProvider } from "./access-provider";
import { hashPassword } from "./hash";

const wrapper = ({ children }: { children: ReactNode }) => <AccessProvider>{children}</AccessProvider>;

beforeEach(() => window.localStorage.clear());
afterEach(cleanup);

describe("acceso", () => {
  it("normaliza la contraseña antes de calcular el hash", async () => {
    expect(await hashPassword(" ayd2027! ")).toBe(await hashPassword("AYD2027!"));
    expect(await hashPassword("AYD2027!")).toBe(ACCESS_PASSWORD_HASH);
  });

  it("empieza bloqueado y rechaza una contraseña incorrecta", async () => {
    const { result } = renderHook(useAccess, { wrapper });
    expect(result.current.isUnlocked).toBe(false);
    let ok = true;
    await act(async () => {
      ok = await result.current.unlock("mala");
    });
    expect(ok).toBe(false);
    expect(result.current.isUnlocked).toBe(false);
    expect(window.localStorage.getItem(ACCESS_STORAGE_KEY)).toBeNull();
  });

  it("desbloquea con la contraseña correcta y conserva la sesión", async () => {
    const first = renderHook(useAccess, { wrapper });
    await act(async () => {
      await first.result.current.unlock("AYD2027!");
    });
    expect(first.result.current.isUnlocked).toBe(true);
    first.unmount();

    const second = renderHook(useAccess, { wrapper });
    expect(second.result.current.isUnlocked).toBe(true);
  });

  it("ignora una sesión guardada con otra contraseña", () => {
    window.localStorage.setItem(ACCESS_STORAGE_KEY, "hash-antiguo");
    const { result } = renderHook(useAccess, { wrapper });
    expect(result.current.isUnlocked).toBe(false);
  });
});
