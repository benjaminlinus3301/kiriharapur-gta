const assert = require("node:assert/strict");
const fs = require("node:fs");
const { head, sitemap } = require("./search.cjs");
const read = (file) => fs.readFileSync(file, "utf8");
const html = read("index.html");
const beforeGame = html.slice(0, html.indexOf("</head>"));
const canonical = beforeGame.match(
  /<link rel="canonical" href="([^"]+)" \/>/,
)[1];
const game = JSON.parse(
  beforeGame.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1],
);
assert(beforeGame.includes(head) && !beforeGame.includes("noindex"));
assert.equal((html.match(/<h1>/g) || []).length, 1);
assert(html.includes('alt="Kiriharapur Online"'));
assert(html.includes('<details id="aboutGame">'));
assert(
  beforeGame.includes("<title>Kiriharapur Online") &&
    beforeGame.includes("Game by Warsu</title>"),
);
assert.equal(game["@type"], "VideoGame");
assert.equal(game.url, canonical);
assert(canonical.startsWith("https://") && canonical.endsWith("/"));
assert(beforeGame.includes('property="og:url" content="' + canonical + '"'));
assert.equal(read("sitemap.xml"), sitemap);
assert.deepEqual(
  Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]),
  [canonical],
);
for (const url of [game.image, game.thumbnailUrl]) {
  assert(url.startsWith(canonical));
  assert(fs.statSync(url.slice(canonical.length)).size > 0);
}
for (const tag of ['property="og:image"', 'name="twitter:image"'])
  assert(beforeGame.includes(tag + ' content="' + game.image + '"'));
for (const file of ["admin.html", "shell.html"])
  assert(
    read(file).split("</head>")[0].includes('name="robots" content="noindex'),
  );
console.log(
  "Passed search metadata, sharing artwork, official play URL, sitemap and admin exclusion.",
);
