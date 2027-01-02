import defaults from "./songs.json";
import {
  loadPlaylist,
  mediaURL,
  playlist,
  libraryRoot,
  localRoot,
} from "./playlist.js";
const $ = (id) => document.getElementById(id);
const label = (t) =>
  Number.isFinite(t)
    ? Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0")
    : "–:––";

// The relay chooses the actual song once, even for Shuffle. No URLs are
// accepted from peers. A playback packet only identifies a local catalogue row.
export function townRadio({
  bg,
  play,
  notify,
  watching,
  request,
  leaveVideo,
  muted,
  online,
}) {
  const storageKey = "kiriharapur:playlist:" + libraryRoot.href;
  let songs = playlist(defaults);
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved && globalThis.navigator?.onLine !== false)
      songs = playlist(JSON.parse(saved));
  } catch {}
  let catalog = new Map(songs.map((s) => [s.id, s])),
    active = null,
    loaded = "",
    start = 0,
    revision = 0;
  let shuffle = false,
    previous = [],
    deck = [],
    inflight = null,
    checked = -Infinity,
    failedAt = null,
    renderLimit = 48;
  const unavailable = new Set();
  const elapsed = () => Math.max(0, (performance.now() - start) / 1000);
  const song = () => catalog.get(active);
  const artist = (s) => s?.artist || "Town Radio";
  const message = (text) => ($("radioNotice").textContent = text);
  function artwork(img, s) {
    img.hidden = !s?.cover;
    img.onerror = () => (img.hidden = true);
    if (s?.cover) {
      img.alt = "";
      img.src = mediaURL(s, true);
    }
  }
  function progress() {
    const duration = bg.duration;
    const t = active && loaded ? elapsed() : 0;
    $("radioClock").textContent =
      label(t) + " / " + label(active && loaded ? duration : NaN);
    $("radioFill").style.width =
      (active && duration ? Math.min(100, (100 * t) / duration) : 0) + "%";
  }
  function header() {
    const row = song() || songs[0];
    $("onAir").textContent = active
      ? online()
        ? "ON AIR · ROOM"
        : "ON AIR · SOLO"
      : "TOWN RADIO";
    $("radioName").textContent = row.title;
    $("radioArtist").textContent = active ? artist(row) : "Ready to play";
    artwork($("radioCover"), row);
    $("radioShuffle").setAttribute("aria-pressed", String(shuffle));
    $("radioPlay").setAttribute(
      "aria-label",
      active ? "Stop radio" : "Start radio",
    );
    $("radioPlay").title = active ? "Stop radio" : "Start radio";
    $("radioPlay").classList.toggle("broadcast", !!active);
    $("radioAction").textContent = active ? "Stop" : "Play";
    progress();
  }
  function render() {
    header();
    const term = String($("songSearch").value || "")
      .trim()
      .toLowerCase();
    const found = term
      ? songs.filter((row) =>
          (row.title + " " + (row.artist || "")).toLowerCase().includes(term),
        )
      : songs;
    $("songCount").textContent =
      found.length + " " + (found.length === 1 ? "track" : "tracks");
    $("songSearch").hidden = songs.length < 5 && !term;
    const list = $("songList"),
      scroll = list.scrollTop;
    list.replaceChildren();
    for (const row of found.slice(0, renderLimit)) {
      const b = document.createElement("button"),
        cover = document.createElement("span"),
        img = document.createElement("img"),
        text = document.createElement("span"),
        title = document.createElement("strong"),
        sub = document.createElement("span"),
        icon = document.createElement("span");
      cover.className = "miniSleeve";
      img.loading = "lazy";
      artwork(img, row);
      cover.append(img);
      title.textContent = row.title;
      sub.textContent = unavailable.has(row.id)
        ? "Unavailable · tap to retry"
        : artist(row);
      text.className = "radioMeta";
      text.append(title, sub);
      icon.textContent = active === row.id ? "▮▮▮" : "▶";
      icon.className = "rowPlay";
      b.setAttribute("aria-current", active === row.id ? "true" : "false");
      b.setAttribute("aria-label", "Play " + row.title);
      b.append(cover, text, icon);
      b.onclick = () => select(row.id);
      list.append(b);
    }
    if (found.length > renderLimit) {
      const more = document.createElement("button");
      more.textContent = "Show more tracks";
      more.onclick = () => {
        renderLimit += 48;
        render();
      };
      list.append(more);
    }
    if (!found.length) list.textContent = "No matching tracks.";
    list.scrollTop = scroll;
  }
  function align() {
    if (!active || !loaded || !Number.isFinite(bg.duration) || bg.duration <= 0)
      return;
    const target = elapsed();
    if (target < bg.duration && Math.abs(target - bg.currentTime) > 0.36)
      bg.currentTime = target;
    progress();
  }
  function loadActive() {
    const row = song();
    if (!row) return;
    const url = mediaURL(row);
    if (url === loaded) {
      align();
      return;
    }
    loaded = url;
    failedAt = null;
    bg.loop = false;
    bg.preload = "metadata";
    bg.src = url;
    if (!muted() && !watching()) play();
  }
  function refresh(manual = false) {
    if (inflight) return inflight;
    if (!globalThis.location?.href) return Promise.resolve(false);
    checked = performance.now();
    $("radioRefresh").disabled = true;
    if (manual) message("Checking songs.json…");
    inflight = loadPlaylist()
      .then((rows) => {
        const changed = JSON.stringify(rows) !== JSON.stringify(songs);
        if (changed || manual) {
          songs = rows;
          catalog = new Map(songs.map((s) => [s.id, s]));
          deck = [];
          unavailable.clear();
          try {
            localStorage.setItem(storageKey, JSON.stringify(rows));
          } catch {}
          if (active && song()) {
            if (failedAt !== null) loaded = "";
            loadActive();
          }
          render();
        }
        if (manual)
          message(
            changed ? "Playlist updated." : "Your playlist is up to date.",
          );
        return true;
      })
      .catch((e) => {
        if (manual) message("Keeping saved songs. " + e.message);
        return false;
      })
      .finally(() => {
        inflight = null;
        $("radioRefresh").disabled = false;
      });
    return inflight;
  }
  function resolve(action) {
    const playable = songs.filter((s) => !unavailable.has(s.id));
    const ids = playable.map((s) => s.id);
    if (action === "off") return { body: "off", shuffle: false };
    if (!action.startsWith("@")) {
      if (!catalog.has(action)) return null;
      unavailable.delete(action);
      deck = [];
      return { body: action, shuffle };
    }
    if (!ids.length) return { body: "off", shuffle: false };
    if (action === "@shuffle" && shuffle && ids.includes(active))
      return { body: active, shuffle: false, elapsed: elapsed() };
    const mix = action === "@shuffle" || shuffle;
    if (action === "@previous" && mix) {
      while (previous.length) {
        const id = previous.pop();
        if (ids.includes(id) && id !== active)
          return { body: id, shuffle: true, back: true };
      }
    }
    if (mix && ids.length > 1) {
      deck = deck.filter((id) => id !== active && ids.includes(id));
      if (!deck.length) {
        deck = ids.filter((id) => id !== active);
        for (let i = deck.length - 1; i > 0; i--) {
          const k = Math.floor(Math.random() * (i + 1));
          [deck[i], deck[k]] = [deck[k], deck[i]];
        }
      }
      return { body: deck.pop(), shuffle: true };
    }
    const i = ids.indexOf(active);
    const direction = action === "@previous" ? -1 : 1;
    return {
      body: ids[
        ((i < 0 ? (direction < 0 ? 0 : -1) : i) + direction + ids.length) %
          ids.length
      ],
      shuffle: mix,
    };
  }
  let lastVersionCheck = -Infinity;
  function tune(
    id,
    seconds = 0,
    who = "",
    rev = 0,
    mix = false,
    back = false,
    songVersion,
  ) {
    const next = id === "off" ? null : id;
    const changed = active !== next || (rev && rev !== revision);
    start = performance.now() - Math.max(0, seconds) * 1000;
    // An uploader may replace an MP3 without changing its name or track ID.
    // Fetch the trusted manifest, never a URL supplied by another player.
    const stale =
      next &&
      catalog.has(next) &&
      typeof songVersion === "string" &&
      songVersion.length <= 48 &&
      (catalog.get(next).version || "") !== songVersion;
    if (stale && performance.now() - lastVersionCheck > 3000) {
      lastVersionCheck = performance.now();
      refresh();
    }
    if (!changed) {
      align();
      return;
    }
    if (active && next !== active && !back)
      previous = [...previous.slice(-49), active];
    revision = rev;
    active = next;
    shuffle = !!mix;
    if (!shuffle) deck = [];
    if (!active) {
      bg.pause();
      loaded = "";
      previous = [];
      failedAt = null;
      bg.loop = true;
      bg.src = new URL("summer.mp3", localRoot).href;
      message("Broadcast stopped.");
      render();
      return;
    }
    if (!song()) {
      loaded = "";
      bg.pause();
      message("Checking the shared track…");
      refresh().then(() => {
        if (active !== next) return;
        if (song()) {
          loadActive();
          message("Connected to the room playlist.");
        } else
          message(
            "Track missing. Refresh the playlist after the upload finishes.",
          );
      });
      return;
    }
    unavailable.delete(active);
    loaded = "";
    loadActive();
    const info = (who ? who + " · " : "") + song().title;
    message(
      (shuffle ? "Shuffle on · " : "") +
        (online()
          ? "Everyone in this room can listen."
          : "Playing in solo mode."),
    );
    notify("♫ " + info + " · Town Radio");
    render();
  }
  function due() {
    if (!active) return null;
    if (!song()) return inflight ? null : "@next";
    if (failedAt !== null)
      return performance.now() - failedAt >= 1100 ? "@next" : null;
    if (
      Number.isFinite(bg.duration) &&
      bg.duration > 0 &&
      elapsed() >= bg.duration
    )
      return "@next";
    if (elapsed() > 18 && !Number.isFinite(bg.duration)) {
      fail();
      return null;
    }
    return null;
  }
  function local(action) {
    const state = resolve(action);
    if (!state) return;
    tune(
      state.body,
      state.elapsed || 0,
      "",
      revision + 1,
      state.shuffle,
      state.back,
    );
  }
  function select(action) {
    if (!online()) {
      leaveVideo(action);
      local(action);
      return;
    }
    if (!request(action)) {
      message("Wait a moment, then try again.");
      return;
    }
    leaveVideo(action);
  }
  function fail() {
    if (!active || !loaded || failedAt !== null) return;
    failedAt = performance.now();
    unavailable.add(active);
    message(
      "Audio unavailable. Check the MP3 filename or choose another track.",
    );
    render();
  }
  bg.onerror = fail;
  bg.onloadedmetadata = align;
  bg.ontimeupdate = progress;
  bg.onended = () => {
    if (!online() && active) local("@next");
  };
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) align();
  });
  $("radioPlay").onclick = () => select(active ? "off" : songs[0].id);
  $("radioPrevious").onclick = () => select("@previous");
  $("radioNext").onclick = () => select("@next");
  $("radioShuffle").onclick = () => select("@shuffle");
  $("songSearch").oninput = () => {
    renderLimit = 48;
    render();
  };
  $("radioRefresh").onclick = () => refresh(true);
  render();
  refresh();
  if (globalThis.location?.href)
    setInterval(() => {
      if (!online() && active && due()) local("@next");
      if (active && $("cinema").open) progress();
      if (!document.hidden && performance.now() - checked > 60000) refresh();
    }, 500);
  return {
    show() {
      if (performance.now() - checked > 3000) refresh();
      render();
    },
    get track() {
      return song()?.title;
    },
    get active() {
      return active;
    },
    tune,
    align,
    resolve,
    due,
    refresh,
    has: (id) => catalog.has(id),
    version: (id) => catalog.get(id)?.version || "",
  };
}
