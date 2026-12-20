import React from "react";
import { createRoot } from "react-dom/client";
// Self-hosted Nunito (same typeface as before, no third-party font request).
import "./fonts.css";
import App from "./App";

const root = createRoot(document.getElementById("root"));
const start = () => root.render(<App />);
// With the static first screen, wait until its cascade has started so the hand-over continues it.
if (window.__heroReady) window.__heroReady.then(start);
else start();
