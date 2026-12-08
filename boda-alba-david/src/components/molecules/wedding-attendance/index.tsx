import { PillButton } from "../../atoms/pill-button";
import { ScriptHeading } from "../../atoms/section-heading";
import { AttendancePanel } from "./styles";

export function WeddingAttendance() {
  return (
    <AttendancePanel aria-labelledby="attendance-title" data-testid="attendance-panel">
      <ScriptHeading id="attendance-title">Confirma tu asistencia</ScriptHeading>
      <p>Cuéntanos si podrás venir y ayúdanos a preparar cada detalle para ti.</p>
      <PillButton disabled>Ir al formulario de asistencia</PillButton>
    </AttendancePanel>
  );
}
