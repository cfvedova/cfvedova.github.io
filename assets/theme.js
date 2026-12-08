// Loaded before styles so the saved theme is applied before the page paints.
(() => {
  "use strict";

  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const storageKey = "conor-vedova-theme";
  let preference = null;

  try {
    const saved = window.localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") preference = saved;
  } catch {
    // The toggle still works when browser storage is unavailable.
  }

  function applyTheme() {
    const theme = preference || (systemTheme.matches ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#151c19" : "#284d40");
    window.dispatchEvent(new CustomEvent("portfolio:theme-change"));
  }

  window.portfolioTheme = {
    isDark: () => document.documentElement.dataset.theme === "dark",
    toggle() {
      preference = this.isDark() ? "light" : "dark";
      try {
        window.localStorage.setItem(storageKey, preference);
      } catch {
        // Apply the selection for this page even if it cannot be saved.
      }
      applyTheme();
    }
  };

  systemTheme.addEventListener("change", () => {
    if (!preference) applyTheme();
  });
  window.addEventListener("storage", event => {
    if (event.key !== storageKey && event.key !== null) return;
    preference = event.newValue === "light" || event.newValue === "dark" ? event.newValue : null;
    applyTheme();
  });

  applyTheme();
})();
