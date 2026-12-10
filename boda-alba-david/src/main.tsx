import { QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { AccessProvider } from "./access";
import App from "./app";
import { appQueryClient } from "./shared/query-client";
import { I18nProvider } from "./i18n";
import { GlobalStyle } from "./shared/global-style";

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
