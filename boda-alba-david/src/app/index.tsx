import { ViewNavigationProvider } from "../uses/view-navigation-provider";
import { AppStage } from "./app-stage";

// El anterior flujo de asistencia por token (Hero + RsvpByToken) queda desactivado temporalmente.
export default function App() {
  return (
    <ViewNavigationProvider>
      <AppStage />
    </ViewNavigationProvider>
  );
}
