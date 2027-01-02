import { orient } from "./display.js";

// Keep the title screen independent of the network, media decoding and WebGL.
const node = (id) => document.getElementById(id);
const controls = ["startGame", "customize", "nick"].map(node);
const help = node("launchHelp");
const query = new URL(location.href);
const installed =
  navigator.standalone || matchMedia("(display-mode: standalone)").matches;
const lite =
  query.searchParams.get("lite") === "1" ||
  installed ||
  (navigator.deviceMemory && navigator.deviceMemory <= 4);
let ready = false;
let started = false;
let timeout;

function message(text) {
  node("launchReason").textContent = text;
  if (!help.open) help.showModal();
}
function retry(low) {
  if (low) query.searchParams.set("lite", "1");
  query.searchParams.set("retry", Date.now());
  location.replace(query.href);
}
node("retryLaunch").onclick = () => retry(false);
node("lighterLaunch").onclick = () => retry(true);
help.oncancel = (e) => e.preventDefault();

function failed(event) {
  if (ready) return;
  clearTimeout(timeout);
  const gpu = /webgl|graphics context/i.test(event?.message || "");
  message(
    gpu
      ? "3D graphics could not start. Close other apps, update Chrome and try Lite mode. This game needs WebGL 2."
      : "The game could not load. Reconnect to the internet and retry, or try Lite mode to use less memory.",
  );
}

window.villageLaunch = {
  lite,
  ready() {
    if (ready) return;
    ready = true;
    clearTimeout(timeout);
    window.removeEventListener("error", failed);
    window.removeEventListener("resize", orient);
    controls.forEach((el) => (el.disabled = false));
    if (help.open) help.close();
    document.body.classList.remove("starting");
    const canvas = node("world");
    canvas?.addEventListener("webglcontextlost", () => {
      message(
        "The phone stopped drawing the 3D scene. Close other apps and restart in Lite mode.",
      );
    });
    canvas?.addEventListener("webglcontextrestored", () => help.close());
  },
};
window.addEventListener("error", failed);
orient();
window.addEventListener("resize", orient);
function loadWorld() {
  if (started) return;
  started = true;
  const bundle = document.createElement("script");
  bundle.src = node("worldPreload").href;
  bundle.onerror = failed;
  timeout = setTimeout(() => {
    if (!ready)
      message(
        "The village is taking longer than usual. You can wait, check your connection or retry in Lite mode.",
      );
  }, 20000);
  document.body.append(bundle);
}
// Give the browser a chance to paint before building the village. Some
// Android launches throttle animation frames until the splash is gone.
requestAnimationFrame(() => requestAnimationFrame(loadWorld));
setTimeout(loadWorld, 350);
