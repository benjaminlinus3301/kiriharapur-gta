// Loaded independently of WebGL so installation also works on a slow first launch.
(() => {
  const byId = (id) => document.getElementById(id);
  const button = byId("installGame"),
    panel = byId("installPanel"),
    confirm = byId("nativeInstall");
  const state = byId("installStatus"),
    info = byId("installSteps"),
    badge = byId("offlineBadge");
  const mode = window.matchMedia?.(
    "(display-mode: standalone), (display-mode: minimal-ui), (display-mode: window-controls-overlay)",
  );
  const ios =
    /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(navigator.userAgent);
  let choice = null,
    installed = false;
  const isApp = () =>
    installed || navigator.standalone === true || !!mode?.matches;
  function refresh() {
    button.hidden = isApp();
    if (button.hidden && panel.open) panel.close();
    confirm.hidden = !choice;
    info.textContent = choice
      ? "Your browser is ready. Confirm installation to add Kiriharapur Online to this device."
      : ios
        ? "Open this page in Safari. Tap Share, choose Add to Home Screen, then turn on Open as Web App if shown and tap Add."
        : android
          ? "In Chrome, tap ⋮ → Add to Home screen → Install. If you only see Create shortcut, stay online and play briefly, then check again in a regular Chrome tab."
          : "Open the browser menu and choose Install Kiriharapur Online or Install page as app. In Chrome, look under Cast, save and share or use the install icon in the address bar.";
  }
  function note(text) {
    if (!panel.open) panel.showModal();
    state.textContent = text;
  }
  async function install() {
    if (isApp()) return;
    if (!choice) {
      refresh();
      note(
        navigator.onLine === false
          ? "Reconnect to finish installing."
          : "Your browser decides when installation is available.",
      );
      return;
    }
    const pending = choice;
    choice = null;
    if (panel.open) panel.close();
    button.disabled = true;
    try {
      await pending.prompt();
      const result = await pending.userChoice;
      if (result.outcome === "accepted") installed = true;
    } catch {
      if (!installed) note("Use the browser menu to install this game.");
    } finally {
      button.disabled = false;
      refresh();
    }
  }
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    choice = event;
    refresh();
    if (panel.open) state.textContent = "";
  });
  window.addEventListener("appinstalled", () => {
    installed = true;
    choice = null;
    refresh();
  });
  mode?.addEventListener?.("change", refresh);
  button.onclick = confirm.onclick = install;
  byId("closeInstall").onclick = () => panel.close();
  refresh();
  if (!window.isSecureContext || !("serviceWorker" in navigator)) {
    badge.textContent = "Open online to play";
    return;
  }
  async function prepare() {
    try {
      const reg = await navigator.serviceWorker.register("./sw.js", {
        scope: "./",
        updateViaCache: "none",
      });
      const first = !reg.active && reg.installing;
      if (first) {
        const check = () => {
          if (first.state === "redundant" && !reg.active)
            badge.textContent = "Offline save unavailable";
        };
        first.addEventListener("statechange", check);
        check();
      }
      const ready = await navigator.serviceWorker.ready;
      if (ready.scope !== reg.scope) return;
      badge.textContent = "Solo ready offline";
      badge.classList.add("saved");
    } catch {
      badge.textContent = "Offline save unavailable";
    }
  }
  prepare();
  window.addEventListener("online", () => {
    if (!badge.classList.contains("saved")) prepare();
  });
})();
