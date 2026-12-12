/**
 * Shared light/dark theme.
 * - Manual choice: localStorage `theme` = "dark" | "light"
 * - Default (no choice): follow local sun-up / sun-down (6:00–18:00 light)
 */
(function () {
  var KEY = "theme";
  // Local daytime window — light while the sun is roughly up.
  var DAY_START = 6;
  var DAY_END = 18;

  function stored() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function prefersDarkBySun() {
    var hour = new Date().getHours();
    return hour < DAY_START || hour >= DAY_END;
  }

  function isDark() {
    var pref = stored();
    if (pref === "dark") return true;
    if (pref === "light") return false;
    return prefersDarkBySun();
  }

  function apply(dark) {
    var root = document.documentElement;
    var body = document.body;
    root.classList.toggle("dark", dark);
    root.classList.toggle("dark-mode", dark);
    if (body) {
      body.classList.toggle("dark", dark);
      body.classList.toggle("dark-mode", dark);
    }
  }

  function set(dark) {
    try {
      localStorage.setItem(KEY, dark ? "dark" : "light");
    } catch (e) {}
    apply(dark);
  }

  function syncFromStorage() {
    apply(isDark());
  }

  syncFromStorage();
  // Head scripts run before <body> exists — re-apply so body gets dark/dark-mode.
  if (!document.body) {
    document.addEventListener("DOMContentLoaded", syncFromStorage);
  }

  // If still on auto, re-check when returning to the tab (e.g. across sunset).
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && stored() == null) {
      syncFromStorage();
      syncPicker();
    }
  });

  function syncPicker() {
    var dark = isDark();
    document.querySelectorAll(".theme-switch-option").forEach(function (button) {
      button.setAttribute("aria-pressed", (button.dataset.theme === "dark") === dark ? "true" : "false");
    });
  }

  function mountPicker() {
    if (!document.body || document.querySelector(".theme-switch")) {
      syncPicker();
      return;
    }
    var bar = document.createElement("div");
    bar.className = "theme-switch";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "Appearance");
    [
      ["light", "Light"],
      ["dark", "Dark"],
    ].forEach(function (pair) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "theme-switch-option";
      button.dataset.theme = pair[0];
      button.textContent = pair[1];
      button.addEventListener("click", function () {
        set(pair[0] === "dark");
        syncPicker();
      });
      bar.append(button);
    });
    document.body.append(bar);
    syncPicker();
  }

  window.SiteTheme = {
    KEY: KEY,
    isDark: isDark,
    apply: apply,
    set: set,
    syncFromStorage: syncFromStorage,
    prefersDarkBySun: prefersDarkBySun,
    mountPicker: mountPicker,
    syncPicker: syncPicker,
  };
})();
