import { ProgressThumb, ProgressTrack } from "./styles";

type ProgressIndicatorProps = {
  activeIndex: number;
  total: number;
};

export function ProgressIndicator({ activeIndex, total }: ProgressIndicatorProps) {
  return (
    <ProgressTrack
      aria-label="Progreso de la invitación"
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
