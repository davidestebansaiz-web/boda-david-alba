import { useTranslation } from "../../../i18n";
import { SpinnerRing } from "./styles";

type SpinnerProps = {
  /** Mientras es `true` se muestra; al pasar a `false` se desvanece. */
  visible: boolean;
  size?: string;
};

/** Indicador de carga centrado en su contenedor posicionado. */
export function Spinner({ visible, size = "2.25rem" }: SpinnerProps) {
  const { t } = useTranslation();
  return (
    <SpinnerRing
      $size={size}
      $visible={visible}
      aria-label={t("common.loading")}
      role="status"
    />
  );
}
