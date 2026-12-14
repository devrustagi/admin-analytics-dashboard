import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { DashboardDataProvider } from "./context/DashboardDataContext";
import ErrorBoundary from "./components/ErrorBoundary";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <DashboardDataProvider>
        <App />
      </DashboardDataProvider>
    </ErrorBoundary>
  </StrictMode>
);

