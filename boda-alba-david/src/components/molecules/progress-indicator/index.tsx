import { useTranslation } from "../../../i18n";
import { ProgressThumb, ProgressTrack } from "./styles";

type ProgressIndicatorProps = {
  activeIndex: number;
  total: number;
};

export function ProgressIndicator({ activeIndex, total }: ProgressIndicatorProps) {
  const { t } = useTranslation();
  return (
    <ProgressTrack
      aria-label={t("common.progress")}
      aria-valuemax={total}
      aria-valuemin={1}
      aria-valuenow={activeIndex + 1}
      data-testid="progress-indicator"
      role="progressbar"
    >
      <ProgressThumb $step={activeIndex} $steps={total} data-testid="progress-thumb" />
    </ProgressTrack>
  );
}
