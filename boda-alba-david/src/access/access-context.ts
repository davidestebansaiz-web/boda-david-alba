import { createContext, useContext } from "react";

export type AccessValue = {
  isUnlocked: boolean;
  /** Devuelve `true` y desbloquea la web si la contraseña es correcta. */
  unlock: (password: string) => Promise<boolean>;
};

// Sin proveedor (p. ej. en tests de componentes) la web se considera desbloqueada.
export const AccessContext = createContext<AccessValue>({
  isUnlocked: true,
  unlock: async () => true,
});

export function useAccess(): AccessValue {
  return useContext(AccessContext);
}
