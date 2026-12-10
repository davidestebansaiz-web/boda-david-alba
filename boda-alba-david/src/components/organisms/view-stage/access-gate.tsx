import { useEffect, useState } from "react";

import { useAccess } from "../../../access";
import { AccessForm } from "../../molecules/access-form";
import { AccessGateLayer } from "./styles";

const EXIT_MS = 600;

/** Formulario de acceso centrado; al desbloquear se desvanece y después se desmonta. */
export function AccessGate() {
  const { isUnlocked } = useAccess();
  const [isMounted, setIsMounted] = useState(!isUnlocked);

  useEffect(() => {
    if (!isUnlocked) return; // el desbloqueo es de un solo sentido
    const timer = setTimeout(() => setIsMounted(false), EXIT_MS);
    return () => clearTimeout(timer);
  }, [isUnlocked]);

  if (!isMounted) return null;
  return (
    <AccessGateLayer $visible={!isUnlocked} inert={isUnlocked}>
      <AccessForm />
    </AccessGateLayer>
  );
}
