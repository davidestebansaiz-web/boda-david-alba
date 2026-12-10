import { QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { AccessProvider } from "./access";
import App from "./app";
import { appQueryClient } from "./shared/query-client";
import { I18nProvider } from "./i18n";
import { GlobalStyle } from "./shared/global-style";

// Safari iOS ignora user-scalable=no: se bloquean además los gestos de pellizco y el doble toque.
["gesturestart", "gesturechange", "gestureend"].forEach((type) =>
  document.addEventListener(type, (event) => event.preventDefault()),
);
let lastTouchEnd = 0;
document.addEventListener(
  "touchend",
  (event) => {
    const now = Date.now();
    if (now - lastTouchEnd < 300) event.preventDefault();
    lastTouchEnd = now;
  },
  { passive: false },
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={appQueryClient}>
      <GlobalStyle />
      <I18nProvider>
        <AccessProvider>
          <App />
        </AccessProvider>
      </I18nProvider>
    </QueryClientProvider>
  </StrictMode>,
);
