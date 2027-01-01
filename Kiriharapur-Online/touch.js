import { bounds, px, py } from "./display.js";
// Pointer capture keeps each thumb assigned to its own stick, even off the pad.
export function joystick(base, begin) {
  let thumb = base.firstElementChild;
  let state = { x: 0, y: 0, id: null, reset };
  function reset() {
    state.x = state.y = 0;
    state.id = null;
    thumb.style.transform = "translate(0,0)";
    base.classList.remove("held");
  }
  function track(e) {
    if (e.pointerId !== state.id) return;
    const box = bounds(base),
      radius = box.width * 0.335;
    if (!radius) return;
    const x = (px(e) - box.left - box.width / 2) / radius,
      y = (box.top + box.height / 2 - py(e)) / radius;
    const len = Math.hypot(x, y),
      scale = Math.max(1, len);
    const inertia = Math.max(0, Math.min(1, (len - 0.12) / 0.88)) / (len || 1);
    state.x = x * inertia;
    state.y = y * inertia;
    thumb.style.transform =
      "translate(" +
      (x / scale) * radius +
      "px," +
      (-y / scale) * radius +
      "px)";
  }
  base.onpointerdown = (e) => {
    if (state.id !== null) return;
    e.preventDefault();
    begin();
    state.id = e.pointerId;
    base.setPointerCapture(e.pointerId);
    base.classList.add("held");
    track(e);
  };
  base.onpointermove = track;
  base.onpointerup =
    base.onpointercancel =
    base.onlostpointercapture =
      (e) => {
        if (e.pointerId === state.id) reset();
      };
  return state;
}
