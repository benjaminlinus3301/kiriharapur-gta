// The public play URL is the same for the PWA, room invites and social cards.
const url = "https://benjaminlinus3301.github.io/kiriharapur-gta/";
const name = "Kiriharapur Online";
const title = name + " – 3D Open World Multiplayer Game by Warsu";
const description =
  "Play Kiriharapur Online, a free 3D village game by Warsu. Ride through the bazaar, visit Gayatri Temple and meet friends at Party Square. Up to 8 players per room.";
const image = url + "kiriharapur-online.jpg";
const alt = "Warsu on a sunny village lane beside the Kiriharapur Online logo";
const game = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  "@id": url + "#game",
  name,
  url,
  description,
  image,
  thumbnailUrl: url + "icons/icon-512.png",
  author: {
    "@type": "Person",
    name: "Warsu",
    url: "https://www.instagram.com/cyber_warsu/",
  },
  genre: ["Open world", "Adventure"],
  gamePlatform: "Web browser",
  applicationCategory: "GameApplication",
  playMode: [
    "https://schema.org/SinglePlayer",
    "https://schema.org/MultiPlayer",
  ],
  numberOfPlayers: { "@type": "QuantitativeValue", minValue: 1, maxValue: 8 },
  inLanguage: ["en-IN", "hi", "bho"],
  isAccessibleForFree: true,
};
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const meta = (key, value) =>
  `<meta ${key.startsWith("og:") ? "property" : "name"}="${key}" content="${escape(value)}" />`;
const head = [
  `<title>${escape(title)}</title>`,
  `<link rel="canonical" href="${escape(url)}" />`,
  meta("description", description),
  meta("author", game.author.name),
  meta("robots", "index,follow,max-image-preview:large"),
  meta("og:type", "website"),
  meta("og:site_name", name),
  meta("og:locale", "en_IN"),
  meta("og:url", url),
  meta("og:title", title),
  meta("og:description", description),
  meta("og:image", image),
  meta("og:image:type", "image/jpeg"),
  meta("og:image:width", "1200"),
  meta("og:image:height", "630"),
  meta("og:image:alt", alt),
  meta("twitter:card", "summary_large_image"),
  meta("twitter:title", title),
  meta("twitter:description", description),
  meta("twitter:image", image),
  meta("twitter:image:alt", alt),
  `<script type="application/ld+json">${JSON.stringify(game).replaceAll("<", "\\u003c")}</script>`,
].join("\n    ");
// Keep admin, template, build copies, release query strings and invitations out.
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${escape(url)}</loc>
  </url>
</urlset>
`;
module.exports = { head, sitemap };
