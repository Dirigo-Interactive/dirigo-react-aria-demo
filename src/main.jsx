import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Dirigo tokens: CSS custom properties, base styles (fonts, focus, reduced motion),
// then the React Aria component styles. Order matters.
import "dirigo-tokens/dist/tokens.css";
import "dirigo-tokens/css/base.css";
import "dirigo-tokens/css/components.css";
import "./demo.css";

import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
