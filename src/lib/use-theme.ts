"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

function readTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

// The server always renders light; React swaps to the real theme after hydration.
const serverTheme = (): Theme => "light";

/**
 * Live-tracks the site's light/dark theme (set as `data-theme` on <html> by
 * ThemeToggle / the no-flash inline script in the layout). Any component that
 * needs to render differently per theme — not just via CSS tokens — can use
 * this instead of re-implementing DOM observation.
 */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, readTheme, serverTheme);
}
