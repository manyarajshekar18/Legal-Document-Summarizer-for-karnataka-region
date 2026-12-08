import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "bootstrap/dist/css/bootstrap.min.css";

import "./index.css";
import "./App.css";

import "./styles/sidebar.css";
import "./styles/layout.css";
import "./styles/header.css";
import "./styles/stepper.css";
import "./styles/upload.css";
import "./styles/phase2.css";

import App from "./App.jsx";
import { LanguageProvider } from "./context/LanguageContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>
);