// Both public game URLs read the same editable playlist. Self-hosted copies
// stay relative to the folder where the game is installed.
export const homepage = "https://benjaminlinus3301.github.io/kiriharapur-gta/";
const mirror = "kiriharapur-summer-online.saltyhibiscus256.chatgpt.site";
export const localRoot = new URL("./", globalThis.location?.href || homepage);
export const libraryRoot =
  localRoot.hostname === mirror ? new URL(homepage) : localRoot;
export const validId = (id) =>
  typeof id === "string" && /^[a-zA-Z0-9_-]{1,80}$/.test(id) && id !== "off";
export function fileName(value, audio = true) {
  if (typeof value !== "string") return "";
  const file = value.trim().replace(/^\.\//, "");
  if (
    !file ||
    /[\\?#:%\u0000-\u001f]/.test(file) ||
    file.split("/").some((s) => !s || s === "." || s === "..")
  )
    return "";
  return (audio ? /\.mp3$/i : /\.(png|jpg|jpeg|webp|svg|avif)$/i).test(file)
    ? file
    : "";
}
export function playlist(data) {
  if (!Array.isArray(data) || !data.length)
    throw Error("Keep at least one song in the playlist.");
  const ids = new Set();
  return data.map((entry, i) => {
    const id = entry?.id,
      title = typeof entry?.title === "string" && entry.title.trim();
    const artist = typeof entry?.artist === "string" && entry.artist.trim();
    const file = fileName(entry?.file),
      cover = fileName(entry?.cover, false);
    const problem = (msg) => {
      throw Error("Song " + (i + 1) + " — " + msg);
    };
    if (!validId(id) || ids.has(id))
      problem("use a unique ID with letters, numbers, - or _.");
    ids.add(id);
    if (!title) problem("add a title.");
    if (!file) problem("choose an MP3 file inside the game folder.");
    if (entry.cover && !cover) problem("use a local image for the cover.");
    const row = { id, title };
    if (artist) row.artist = artist;
    row.file = file;
    if (cover) row.cover = cover;
    if (entry.version != null) row.version = String(entry.version).slice(0, 48);
    return row;
  });
}
export function mediaURL(row, cover = false, base = libraryRoot) {
  const file = cover ? row.cover : row.file;
  if (!file) return "";
  // Keep offline copies of the bundled tracks and art usable on both hosts.
  const builtin = [
    "dance.mp3",
    "summer.mp3",
    "covers/dhol.svg",
    "covers/summer.svg",
  ].includes(file);
  const url = new URL(
    file.split("/").map(encodeURIComponent).join("/"),
    builtin && !row.version ? localRoot : base,
  );
  if (row.version) url.searchParams.set("radio", row.version);
  return url.href;
}
export async function loadPlaylist() {
  const url = new URL("songs.json", libraryRoot);
  url.searchParams.set("refresh", String(Math.floor(Date.now() / 1000)));
  const r = await fetch(url, {
    cache: "no-store",
    credentials: "omit",
    signal: globalThis.AbortSignal?.timeout?.(8500),
  });
  if (!r.ok) throw Error("Could not open songs.json (" + r.status + ").");
  return playlist(await r.json());
}
export const validCommand = (value) =>
  validId(value) || ["off", "@next", "@previous", "@shuffle"].includes(value);
