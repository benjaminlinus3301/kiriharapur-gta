const fs = require("fs");
const js = require("esbuild").buildSync({
  entryPoints: ["game.js"],
  write: false,
  bundle: true,
  minify: true,
}).outputFiles[0].text;
// Build the sideways sheet from the same rules, including all breakpoints.
const template = fs
  .readFileSync("shell.html", "utf8")
  .replace("/* EXTRAS */", () => fs.readFileSync("controls.css", "utf8"));
const css = template.split('<style id="layout">')[1].split("</style>")[0];
const swapped = {
  width: "height",
  height: "width",
  portrait: "landscape",
  landscape: "portrait",
  vw: "dvh",
  vh: "vw",
  dvh: "vw",
  dvw: "dvh",
  left: "top",
  right: "bottom",
  bottom: "left",
  top: "right",
};
const rotated = css
  .replace(/@media[^{]+/g, (line) =>
    line.replace(/width|height|portrait|landscape/g, (k) => swapped[k]),
  )
  .replace(/([\d.])(d?v[wh])\b/g, (_, n, u) => n + swapped[u])
  .replace(
    /safe-area-inset-(left|right|bottom|top)/g,
    (_, s) => "safe-area-inset-" + swapped[s],
  );
const extra =
  "html{overflow:hidden;background:#163434}body.sideways{position:fixed;top:0;left:0;width:100dvh;height:100vw;min-height:0;transform-origin:0 0;transform:translateX(100vw) rotate(90deg)}body.sideways dialog[open]{position:fixed;inset:50% auto auto 50%;margin:0;transform:translate(-50%,-50%) rotate(90deg);max-width:97dvh}body.sideways #garage[open]{width:100dvh;height:100vw;max-width:100dvh;max-height:100vw}";
const html = template
  .replace(
    "<!--ROTATED_STYLE-->",
    () =>
      '<style id="rotatedLayout" media="not all">' +
      rotated +
      extra +
      "</style>",
  )
  .replace("VILLAGE_LOGO", () => fs.readFileSync("logo.webp", "base64"))
  .replaceAll("LANE_IMAGE", () => fs.readFileSync("lane.webp", "base64"))
  .replace("DANCE_TRACK", () => fs.readFileSync("dance.mp3", "base64"))
  .replace("AUDIO", () => fs.readFileSync("summer.mp3", "base64"))
  .replace("GAME_JS", () => js);
fs.writeFileSync("index.html", html);

const admin = require("esbuild").buildSync({
  entryPoints: ["admin.js"],
  write: false,
  bundle: true,
  minify: true,
}).outputFiles[0].text;
fs.writeFileSync(
  "admin.html",
  fs
    .readFileSync("admin-shell.html", "utf8")
    .replace("VILLAGE_LOGO", () => fs.readFileSync("logo.webp", "base64"))
    .replace("ADMIN_JS", () => admin),
);
