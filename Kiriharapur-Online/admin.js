import { Peer } from "peerjs";
import { endpoint, custom, loadKey, sign, PUBLIC_ROOMS } from "./moderation.js";
const $ = (id) => document.getElementById(id),
  rooms = new Map();
let key, peer, interval;
const name = (r) => (custom(r) ? "Room " + r : "Server " + r);
function status(s) {
  $("status").textContent = s;
}
function el(type, value) {
  const node = document.createElement(type);
  node.textContent = value;
  return node;
}
function review(state, row, to) {
  const d = $("confirm"),
    command = to ? "move" : "remove";
  $("title").textContent = to
    ? "Move " + row.name + " to " + name(to) + "?"
    : "Remove " + row.name + "?";
  $("detail").textContent =
    (to
      ? "Voice turns off on transfer. A full server will send the player back."
      : "This ends their current session. They can rejoin later.") +
    (row.host
      ? custom(state.id)
        ? " This is the host. Other players will leave the custom room."
        : " This is the host. Other players will briefly reconnect."
      : "");
  d.returnValue = "";
  d.onclose = async () => {
    if (d.returnValue !== "yes" || !key || !peer) return;
    if (
      !state.link?.open ||
      !state.nonce ||
      !state.rows?.some((x) => x.session === row.session)
    ) {
      status("Player list changed. Refresh and try again.");
      return;
    }
    const req = {
      command,
      room: state.id,
      target: row.session,
      nonce: state.nonce,
      to: to ?? null,
    };
    state.nonce = null;
    status("Contacting " + name(state.id) + "…");
    try {
      const packet = await sign(key, req);
      if (!state.link?.open) throw Error();
      state.link.send(packet);
    } catch {
      status("Connection interrupted. Refresh the rooms.");
    }
  };
  d.showModal();
}
const destinations = new Map();
function draw() {
  let count = 0,
    active = 0;
  const blocks = [];
  for (const [room, state] of rooms) {
    const section = el("section", ""),
      header = el("div", "");
    const rows = state.rows;
    if (rows) {
      active++;
      count += rows.length;
    }
    header.append(
      el("h2", name(room)),
      el(
        "small",
        rows
          ? rows.length + " / 8 connected"
          : state.waiting
            ? "Checking…"
            : "No host reached",
      ),
    );
    section.append(header);
    for (const row of rows || []) {
      const player = el("article", ""),
        label = el("span", "");
      label.append(
        el("b", row.name),
        el(
          "small",
          (row.host ? "Host · " : "") +
            row.activity +
            " · " +
            row.session.slice(0, 5),
        ),
      );
      const action = el("span", "");
      action.className = "act";
      const select = el("select", "");
      select.setAttribute("aria-label", "Destination for " + row.name);
      for (const [dest, other] of rooms) {
        if (dest === room || (custom(dest) && !other.rows)) continue;
        const full = other.rows?.length >= 8;
        const option = el("option", name(dest) + (full ? " · Full" : ""));
        option.value = String(dest);
        option.disabled = full;
        select.append(option);
      }
      const old = destinations.get(row.session);
      if ([...select.options].some((o) => !o.disabled && o.value === old))
        select.value = old;
      select.onchange = () => destinations.set(row.session, select.value);
      const move = el("button", "Move");
      move.className = "primary";
      move.disabled = ![...select.options].some((o) => !o.disabled);
      move.onclick = () => {
        if (select.value)
          review(
            state,
            row,
            custom(select.value) ? select.value : Number(select.value),
          );
      };
      const remove = el("button", "Remove");
      remove.className = "remove";
      remove.onclick = () => review(state, row, null);
      action.append(select, move, remove);
      player.append(label, action);
      section.append(player);
    }
    blocks.push(section);
  }
  $("rooms").replaceChildren(...blocks);
  $("meta").textContent =
    count + " players across " + active + " connected rooms";
}
function inspect(id) {
  if (!rooms.has(id)) rooms.set(id, { id, rows: null });
  const state = rooms.get(id);
  if (!peer?.open || state.link) return;
  const c = peer.connect(endpoint(id), {
    reliable: true,
    metadata: { role: "village-admin" },
  });
  state.waiting = true;
  state.link = c;
  const timeout = setTimeout(() => {
    if (!state.rows) drop();
  }, 10500);
  function drop() {
    if (c !== state.link || !key) return;
    clearTimeout(timeout);
    state.link = null;
    state.waiting = false;
    state.rows = null;
    state.nonce = null;
    c.close();
    draw();
  }
  c.on("close", drop);
  c.on("error", drop);
  c.on("data", async (d) => {
    if (
      !key ||
      state.link !== c ||
      d?.room !== id ||
      typeof d.nonce !== "string" ||
      !/^[a-f0-9]{32}$/.test(d.nonce)
    )
      return;
    if (d.kind === "challenge") {
      c.send(await sign(key, { command: "list", room: id, nonce: d.nonce }));
    } else if (
      d.kind === "roster" &&
      Array.isArray(d.rows) &&
      d.rows.length <= 8
    ) {
      clearTimeout(timeout);
      state.waiting = false;
      state.rows = d.rows.filter(
        (r) =>
          r &&
          typeof r.name === "string" &&
          typeof r.session === "string" &&
          typeof r.activity === "string",
      );
      state.nonce = d.nonce;
      if (d.ack && d.ack !== "Ready") {
        status(String(d.ack) + " · " + name(id));
        setTimeout(refresh, 2000);
      }
      draw();
    }
  });
}
function refresh() {
  if (!key) return;
  for (const id of rooms.keys()) inspect(id);
  draw();
}
$("custom").onsubmit = (e) => {
  e.preventDefault();
  const id = $("code").value.trim().toUpperCase();
  if (!custom(id)) {
    status("Use a 12-character custom room code.");
    return;
  }
  inspect(id);
  $("code").value = "";
  draw();
};
$("key").onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  e.target.value = "";
  try {
    if (file.size > 4096) throw Error();
    key = await loadKey(JSON.parse(await file.text()));
  } catch {
    status(
      "This key could not unlock Kiriharapur. Use the original admin key over HTTPS.",
    );
    return;
  }
  $("unlock").hidden = true;
  $("lock").hidden = $("dashboard").hidden = false;
  status("Connecting…");
  peer = new Peer({
    config: { iceServers: [{ urls: "stun:stun.l.google.com:19302" }] },
  });
  peer.on("open", () => {
    for (let n = 1; n <= PUBLIC_ROOMS; n++) inspect(n);
    status("");
    draw();
    clearInterval(interval);
    interval = setInterval(() => {
      for (const id of rooms.keys()) inspect(id);
    }, 15000);
  });
  peer.on("error", (e) => {
    if (e.type !== "peer-unavailable") status("Connection issue · " + e.type);
  });
  peer.on("disconnected", () => {
    if (peer && !peer.destroyed) peer.reconnect();
  });
};
$("refresh").onclick = refresh;
$("lock").onclick = () => {
  key = null;
  destinations.clear();
  $("code").value = "";
  clearInterval(interval);
  const p = peer;
  peer = null;
  rooms.clear();
  p?.destroy();
  $("rooms").replaceChildren();
  $("unlock").hidden = false;
  $("lock").hidden = $("dashboard").hidden = true;
  status("");
};
addEventListener("pagehide", $("lock").onclick);
