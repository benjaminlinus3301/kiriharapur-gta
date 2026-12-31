const fs = require("fs");
const js = require("esbuild").buildSync({
  entryPoints: ["game.js"],
  write: false,
  bundle: true,
  minify: true,
}).outputFiles[0].text;
fs.writeFileSync(
  "index.html",
  fs
    .readFileSync("shell.html", "utf8")
    .replace("AUDIO", () => fs.readFileSync("summer.mp3", "base64"))
    .replace("GAME_JS", () => js),
);
