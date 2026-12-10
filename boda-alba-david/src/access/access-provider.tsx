import { useCallback, useMemo, useState, type ReactNode } from "react";

import { ACCESS_PASSWORD_HASH, ACCESS_STORAGE_KEY } from "../config/access";
import { AccessContext, type AccessValue } from "./access-context";
import { hashPassword } from "./hash";

function readStoredAccess(): boolean {
  try {
    // Se guarda el hash vigente: si se cambia la contraseña, las sesiones antiguas caducan.
    return window.localStorage.getItem(ACCESS_STORAGE_KEY) === ACCESS_PASSWORD_HASH;
  } catch {
    return false;
  }
}

export function AccessProvider({ children }: { children: ReactNode }) {
  const [isUnlocked, setIsUnlocked] = useState(readStoredAccess);

  const unlock = useCallback(async (password: string) => {
    let hash: string;
    try {
      hash = await hashPassword(password);
    } catch {
      return false;
    }
    if (hash !== ACCESS_PASSWORD_HASH) return false;
    try {
      window.localStorage.setItem(ACCESS_STORAGE_KEY, ACCESS_PASSWORD_HASH);
    } catch {
      // sin almacenamiento: el acceso dura solo esta visita
    }
    setIsUnlocked(true);
    return true;
  }, []);

  const value = useMemo<AccessValue>(() => ({ isUnlocked, unlock }), [isUnlocked, unlock]);
  return <AccessContext.Provider value={value}>{children}</AccessContext.Provider>;
}
