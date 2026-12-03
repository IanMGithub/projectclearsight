import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/montserrat/wght.css";
import "@fontsource-variable/source-serif-4/wght.css";
import "./styles/theme.css";
import "./styles/global.css";
import App from "./App.tsx";

/** Enable motion-only CSS only when the browser can animate and the user allows it. */
function syncMotionClass() {
  const root = document.documentElement;
  const canObserve = typeof IntersectionObserver === "function";
  const reduce =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.toggle("js-motion", canObserve && !reduce);
}

syncMotionClass();
if (typeof window.matchMedia === "function") {
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", syncMotionClass);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
