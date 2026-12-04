/**
 * Entry point for the React app, hydrating pre-rendered SSG HTML in production
 * and supporting Bun HMR createRoot in local development.
 */

import { StrictMode } from "react";
import { createRoot, hydrateRoot, type Root } from "react-dom/client";
import "./index.css";
import { App } from "./App";
import { detectLangFromPath, type Lang } from "./lib/i18n";

const elem = document.getElementById("root");
if (!elem) {
  throw new Error("Root element #root not found");
}

function resolveInitialLang(): Lang {
  const fromPath = detectLangFromPath(window.location.pathname);
  if (fromPath) {
    return fromPath;
  }
  const attr = document.documentElement.dataset.initialLang;
  if (attr === "zh" || attr === "en") {
    return attr;
  }
  return "zh";
}

const app = (
  <StrictMode>
    <App initialLang={resolveInitialLang()} />
  </StrictMode>
);

if (import.meta.hot) {
  type HotData = { root?: Root };
  ((import.meta.hot.data as HotData).root ??= createRoot(elem)).render(app);
} else if (elem.hasChildNodes()) {
  hydrateRoot(elem, app);
} else {
  createRoot(elem).render(app);
}
