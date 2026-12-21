import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { LITE_QUERY } from "./lib/liteQuery";
import "./index.css";

// Enable scroll-reveal styles only on desktop and when the user allows motion,
// so content is never hidden on phones, for reduced-motion users, or if this
// script fails.
if (!window.matchMedia(`(prefers-reduced-motion: reduce), ${LITE_QUERY}`).matches) {
  document.documentElement.classList.add("reveal-ready");
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
