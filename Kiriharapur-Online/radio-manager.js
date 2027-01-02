import {
  playlist,
  fileName,
  mediaURL,
  libraryRoot,
  loadPlaylist,
} from "./playlist.js";
const $ = (id) => document.getElementById(id),
  audio = $("preview"),
  list = $("tracks");
const localFiles = new Map();
let rows = [],
  audition = null,
  dirty = false,
  request = 0;
$("jsonLink").href = new URL("songs.json", libraryRoot).href;
function status(msg, bad = false) {
  $("status").textContent = msg;
  $("status").classList.toggle("error", bad);
}
function changed() {
  dirty = true;
  status("Draft on this device · Save songs.json when you’re ready.");
}
function element(tag, text, cls) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (cls) el.className = cls;
  return el;
}
function button(text, label, action, disabled = false, cls = "") {
  const el = element("button", text, cls);
  el.title = label;
  el.setAttribute("aria-label", label);
  el.disabled = disabled;
  el.onclick = action;
  return el;
}
function stop() {
  audio.pause();
  audio.removeAttribute("src");
  audio.load();
  audition = null;
  $("player").hidden = true;
}
function pickURL(row, art = false) {
  return localFiles.get(art ? row.cover : row.file) || mediaURL(row, art);
}
function store(file, art = false) {
  const name = fileName(file.name, !art);
  if (!name || name !== file.name || name.includes("/"))
    throw Error(
      "Rename " + file.name + " using a simple filename, then choose it again.",
    );
  const old = localFiles.get(name);
  if (old) URL.revokeObjectURL(old);
  localFiles.set(name, URL.createObjectURL(file));
  return name;
}
function version(row) {
  row.version = Date.now().toString(36);
}
function play(row) {
  if (row === audition) {
    stop();
    render();
    return;
  }
  audition = row;
  audio.src = pickURL(row);
  $("player").hidden = false;
  $("previewTitle").textContent = "Preview · " + row.title;
  audio.play().catch(() => {
    if (audition === row)
      status("Cannot play this MP3. Check the file and try again.", true);
  });
  render();
}
function move(i, d) {
  const row = rows.splice(i, 1)[0];
  rows.splice(i + d, 0, row);
  changed();
  render();
  list.children[i + d].scrollIntoView?.({ block: "nearest" });
}
function edit(row, key, label) {
  const wrap = element("label", label),
    input = element("input");
  input.type = "text";
  input.value = row[key] || "";
  input.oninput = () => {
    row[key] = input.value;
    changed();
  };
  wrap.append(input);
  return wrap;
}
function artwork(row) {
  const cover = element("label", null, "art pick"),
    file = element("input");
  file.type = "file";
  file.accept = ".jpg,.jpeg,.png,.webp,.avif";
  file.setAttribute("aria-label", "Change cover for " + row.title);
  if (row.cover) {
    const img = element("img");
    img.alt = "";
    img.src = pickURL(row, true);
    img.onerror = () => {
      img.hidden = true;
    };
    cover.append(img);
  }
  cover.append(element("span", row.cover ? "Change" : "+ Cover"), file);
  file.onchange = () => {
    if (!file.files[0]) return;
    try {
      row.cover = store(file.files[0], true);
      for (const other of rows) if (other.cover === row.cover) version(other);
      changed();
      render();
    } catch (e) {
      status(e.message, true);
    }
  };
  return cover;
}
function render() {
  list.replaceChildren();
  rows.forEach((row, i) => {
    const item = element(
      "article",
      null,
      "row" + (row === audition ? " playing" : ""),
    );
    const fields = element("div", null, "fields"),
      info = element("div", null, "files");
    info.append(
      element("span", String(i + 1).padStart(2, "0") + " · " + row.file),
    );
    if (row.cover)
      info.append(
        button("Clear cover", "Clear " + row.cover, () => {
          delete row.cover;
          changed();
          render();
        }),
      );
    fields.append(
      edit(row, "title", "Title"),
      edit(row, "artist", "Artist (optional)"),
      info,
    );
    const controls = element("div", null, "tools");
    controls.append(
      button(
        audition === row ? "■ Stop" : "▶ Listen",
        "Preview " + row.title,
        () => play(row),
        false,
        "listen",
      ),
      button("↑", "Move up", () => move(i, -1), i === 0),
      button("↓", "Move down", () => move(i, 1), i === rows.length - 1),
      button(
        "×",
        "Remove from playlist",
        () => {
          if (row === audition) stop();
          rows.splice(i, 1);
          changed();
          render();
          status("Removed from this draft only. The MP3 stays in GitHub.");
        },
        false,
        "remove",
      ),
    );
    item.append(artwork(row), fields, controls);
    list.append(item);
  });
  $("count").textContent =
    rows.length + (rows.length === 1 ? " song" : " songs");
  $("export").disabled = !rows.length;
  const names = new Set(["songs.json"]);
  for (const row of rows)
    for (const name of [row.file, row.cover])
      if (localFiles.has(name)) names.add(name);
  $("uploads").textContent = "Files to upload — " + [...names].join(", ");
}
function ready(val) {
  $("files").disabled = $("import").disabled = !val;
}
async function open(input) {
  const id = ++request;
  ready(false);
  try {
    const data = input
      ? playlist(JSON.parse(await input.text()))
      : await loadPlaylist();
    if (id !== request) return;
    stop();
    for (const url of localFiles.values()) URL.revokeObjectURL(url);
    localFiles.clear();
    rows = data;
    dirty = !!input;
    render();
    status(
      input
        ? "Imported into a local draft."
        : "Published playlist loaded. Select an existing MP3 filename again to replace its audio.",
    );
  } catch (e) {
    status(
      e.message + " Import a valid songs.json to keep the existing list.",
      true,
    );
  } finally {
    if (id === request) ready(true);
  }
}
$("files").onchange = (e) => {
  let replaced = 0,
    added = 0,
    issues = [];
  for (const f of e.target.files) {
    try {
      const file = store(f);
      const matches = rows.filter((s) => s.file === file);
      if (matches.length) {
        if (matches.includes(audition)) stop();
        matches.forEach(version);
        replaced++;
      } else {
        const row = {
          id: "track-" + crypto.randomUUID(),
          title: file.slice(0, -4).replace(/[_-]+/g, " ").trim() || "Untitled",
          file,
        };
        version(row);
        rows.push(row);
        added++;
      }
    } catch (e) {
      issues.push(e.message);
    }
  }
  e.target.value = "";
  if (added || replaced) {
    changed();
    render();
  }
  status(
    added +
      " added · " +
      replaced +
      " replaced in this draft. " +
      issues.join(" "),
    !!issues.length,
  );
};
$("import").onchange = (e) => {
  const f = e.target.files[0];
  e.target.value = "";
  if (
    f &&
    (!dirty || confirm("Replace your unsaved draft with this playlist?"))
  )
    open(f);
};
$("export").onclick = () => {
  try {
    const data = playlist(rows);
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(data, null, 2) + "\n"], {
        type: "application/json",
      }),
    );
    const link = element("a");
    link.href = url;
    link.download = "songs.json";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    dirty = false;
    status(
      "Downloaded songs.json. Upload it and the files listed below to the GitHub game folder.",
    );
  } catch (e) {
    status(e.message, true);
  }
};
audio.onended = () => {
  stop();
  render();
};
window.addEventListener("beforeunload", (e) => {
  if (dirty) {
    e.preventDefault();
    e.returnValue = "";
  }
});
open();
