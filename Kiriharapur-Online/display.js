// Native orientation locks are unavailable in some browsers, especially on iOS.
// The fallback rotates the complete scene and maps physical touches into game pixels.
export let turned = false;
export const width = () => (turned ? innerHeight : innerWidth);
export const height = () => (turned ? innerWidth : innerHeight);
export const px = (e) => (turned ? e.clientY : e.clientX);
export const py = (e) => (turned ? innerWidth - e.clientX : e.clientY);
export function bounds(el) {
  const r = el.getBoundingClientRect();
  return turned
    ? {
        width: r.height,
        height: r.width,
        left: r.top,
        top: innerWidth - r.left - r.width,
      }
    : r;
}
function mobile() {
  return (
    !!globalThis.matchMedia?.("(any-pointer: coarse)").matches ||
    globalThis.navigator?.maxTouchPoints > 0
  );
}
export function orient() {
  const next = innerHeight > innerWidth && mobile();
  if (turned === next) return;
  turned = next;
  const page = document.querySelector?.("#layout"),
    alternate = document.querySelector?.("#rotatedLayout");
  if (page && alternate) {
    page.media = turned ? "not all" : "all";
    alternate.media = turned ? "all" : "not all";
  }
  document.body.classList.toggle("sideways", turned);
}
export async function landscape() {
  if (!mobile()) return;
  try {
    if (document.fullscreenEnabled && !document.fullscreenElement)
      await document.documentElement.requestFullscreen({
        navigationUI: "hide",
      });
  } catch {}
  try {
    await globalThis.screen?.orientation?.lock?.("landscape");
  } catch {}
  orient();
}
const paths = {
  games:
    "M6 3H18V8Q18 15 12 15Q6 15 6 8ZM6 5H2Q2 12 8 12M18 5H22Q22 12 16 12M12 15V19M7 21H17M9 19H15",
  emote:
    "M2 12A10 10 0 1 0 22 12A10 10 0 1 0 2 12M8 9V10M16 9V10M7 14Q12 20 17 14",
  menu: "M2 5L8 3L16 6L22 4V19L16 21L8 18L2 20ZM8 3V18M16 6V21",
  garageBtn:
    "M2 19V7L12 2L22 7V19M5 19V14L7 10H17L19 14V19H5ZM6 14H18M8 16H9M15 16H16",
  chatBtn:
    "M4 4H20Q22 4 22 6V16Q22 18 20 18H10L4 22V18Q2 18 2 16V6Q2 4 4 4ZM7 9H17M7 13H14",
  mic: "M9 5A3 3 0 0 1 15 5V11A3 3 0 0 1 9 11ZM5 10A7 7 0 0 0 19 10M12 17V22M8 22H16",
  rest: "M10 4A2 2 0 1 1 6 4A2 2 0 0 1 10 4M8 9L9 14H15L18 21M3 9L5 17H12M6 17V21M9 9L15 10",
  food: "M3 4V9Q3 12 7 12Q11 12 11 9V4M7 4V21M19 21V3Q14 6 15 13H19",
  run: "M16 4A2 2 0 1 1 12 4A2 2 0 1 1 16 4M4 11L8 7L13 8L16 12L21 11M13 8L10 14L16 16L18 22M10 14L7 19H2",
  jump: "M12 17V3M5 10L12 3L19 10M4 21H20",
  gun: "M2 6H22V11H11L8 20H3L6 11H2ZM10 11V15H14V11M5 6V3H10V6",
  reload: "M5 8A8 8 0 1 1 5 16M5 3V9H11",
  hit: "M4 13V7Q6 4 8 7V5Q10 2 12 5Q14 2 16 6Q20 4 20 8V15L17 21H7L3 15V12Q4 10 7 11L12 13M8 7V10M12 5V10M16 6V10",
  horn: "M3 10H8L14 5V19L8 14H3ZM17 8Q21 12 17 16M20 5Q26 12 20 19",
  brake:
    "M5 12A7 7 0 1 0 19 12A7 7 0 1 0 5 12M5 4Q-2 12 5 20M19 4Q26 12 19 20M12 8V12M12 15V16",
  act: "M5 12L10 17L20 7",
};
export function icons() {
  for (const [id, path] of Object.entries(paths)) {
    const b = document.getElementById(id);
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="1.95" stroke-linejoin="round" stroke-linecap="round"><path d="' +
      path +
      '"/></svg>';
    b.style.setProperty(
      "--glyph",
      'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")',
    );
    b.classList.add("glyph");
  }
}
