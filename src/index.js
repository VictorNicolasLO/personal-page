import React from "react";
import { createRoot } from "react-dom/client";
// Self-hosted Nunito (same typeface as before, no third-party font request).
import "@fontsource-variable/nunito/wght.css";
import App from "./App";

createRoot(document.getElementById("root")).render(<App />);
