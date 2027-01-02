import { validCommand } from "./playlist.js";
import {
  MAIN,
  PUBLIC_ROOMS,
  custom,
  allowed,
  session,
  monitor,
  verify,
} from "./moderation.js";
import { seatPlan } from "./seats.js";
import { Peer } from "peerjs";
// The public PeerJS broker exchanges connection details. Gameplay travels over WebRTC.
export const CAPACITY = 8;
export function online(snapshot, receive, reset, notify, options = {}) {
  const broker = options.broker || {
    config: { iceServers: [{ urls: "stun:stun.l.google.com:19302" }] },
  };
  let roomNumber = 1,
    main = true,
    retry,
    retries = 0,
    quitting = false,
    lastPacket = 0;

  const $ = options.node || ((id) => document.getElementById(id)),
    dlg = $("lobby"),
    links = new Map(),
    players = new Map(),
    calls = new Map();
  let sessionId,
    destination = null;
  function currentRoom() {
    return main ? roomNumber : code;
  }
  function dashboardRows() {
    return [[peer?.id, { ...snapshot(), session: sessionId }], ...players]
      .map(([id, s]) => ({
        session: s.session,
        name: s.name,
        host: id === host,
        activity:
          s.riding || s.request ? "Passenger" : s.drive ? "Driving" : "On foot",
      }))
      .filter((r) => r.session);
  }
  function follow(req) {
    if (req.target !== sessionId || req.room !== currentRoom()) return;
    if (req.command === "remove") {
      leave("Removed by admin");
      notify("Removed by admin · now playing solo");
    } else if (
      req.command === "move" &&
      allowed(req.to) &&
      req.to !== currentRoom()
    ) {
      const from = currentRoom();
      startRoom(req.to, from);
    }
  }
  function startRoom(room, from) {
    const mode = custom(room) ? "join" : "main";
    if (mode === "join") $("room").value = room;
    start(mode, mode === "main" ? room : 1);
    destination = from ?? null;
    notify(
      from
        ? "Admin transfer · " +
            (mode === "main" ? "Server " + room : "Custom room")
        : "Could not transfer · returning to previous room",
    );
  }
  function manage(packet) {
    if (!leader || !ready) return;
    if (packet.request.target === sessionId) {
      setTimeout(() => follow(packet.request), 160);
      return;
    }
    for (let [id, state] of players) {
      if (state.session !== packet.request.target) continue;
      const link = links.get(id);
      if (!link?.open) return;
      link.send({ kind: "moderate", packet });
      setTimeout(() => {
        if (links.get(id) === link) {
          links.delete(id);
          players.delete(id);
          stopCall(id);
          link.close();
        }
      }, 1250);
      return;
    }
  }
  let peer,
    host,
    code,
    leader,
    mic,
    ready = false,
    timer,
    epoch = 0;
  // Each room has a single relay. A guest can supply a message body,
  // while the sender and location always come from its current player state.
  const channel = options.channel;
  const throttle = new Map();
  const seating = seatPlan();
  let mySeat = null,
    revision = 0;
  let selected = null,
    station = null,
    lastRadio = 0;
  // Relay elapsed time, not wall-clock timestamps. A joining device can have
  // a different clock, and corrections also cover background tab suspension.
  function announce(c) {
    if (selected && c.open)
      c.send({
        ...selected,
        elapsed: (performance.now() - selected.start) / 1000,
      });
    if (station && c.open)
      c.send({
        ...station,
        songVersion: channel.radio.version(station.body),
        elapsed: Math.max(0, (performance.now() - station.start) / 1000),
      });
  }
  function accept(kind, body) {
    if (typeof body !== "string" || body.length > 360) return "";
    if (kind === "radio") return validCommand(body) ? body : "";
    if (kind === "video")
      return body === "off" || /^[\w-]{11}$/.test(body) ? body : "";
    return kind === "chat"
      ? body
          .replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, " ")
          .trim()
          .slice(0, 180)
      : "";
  }
  // Only the host chooses the next row and advances a finished song.
  // Guests send a control or catalogue ID, never a media URL.
  function broadcast(action, author, name) {
    const choice = channel?.radio?.resolve(action);
    if (!choice) return false;
    const packet = {
      kind: "radio",
      author,
      name,
      ...choice,
      songVersion: channel.radio.version(choice.body),
      revision: ++revision,
    };
    station =
      choice.body === "off"
        ? null
        : {
            ...packet,
            start: performance.now() - 1000 * (choice.elapsed || 0),
          };
    for (const c of links.values())
      if (c.open && players.has(c.peer)) c.send(packet);
    deliver(packet);
    return true;
  }
  let lastLookup = -Infinity;
  function relay(id, state, kind, body, songVersion) {
    if (!state || !body) return false;
    const tag = id + ":" + kind,
      time = Date.now();
    if (time - (throttle.get(tag) || 0) < (kind === "chat" ? 390 : 1100))
      return false;
    if (
      kind !== "chat" &&
      (Math.abs(state.x - 105) > 11.5 || state.z < 6.5 || state.z > 25.5)
    )
      return false;
    throttle.set(tag, time);
    const packet = { kind, body, author: id, name: state.name.slice(0, 16) };
    if (kind === "radio") {
      const newer =
        typeof songVersion === "string" &&
        songVersion.length <= 48 &&
        !body.startsWith("@") &&
        body !== "off" &&
        channel.radio.version(body) !== songVersion;
      if (!newer && broadcast(body, id, packet.name)) return true;
      // A player can have a newer list than a host who's already in town.
      if (time - lastLookup < 3000) return false;
      lastLookup = time;
      const p = peer,
        ticket = revision;
      channel.radio.refresh().then(() => {
        const player = players.get(id);
        if (
          peer === p &&
          leader &&
          ticket === revision &&
          player &&
          Math.abs(player.x - 105) <= 11.5 &&
          player.z >= 6.5 &&
          player.z <= 25.5
        )
          broadcast(body, id, packet.name);
      });
      return true;
    }
    if (kind === "video") {
      packet.revision = ++revision;
      selected =
        body === "off" ? null : { ...packet, start: performance.now() };
    }
    for (let c of links.values())
      if (c.open && players.has(c.peer)) c.send(packet);
    deliver(packet);
    return true;
  }
  function deliver(d) {
    const body = accept(d.kind, d.body);
    if (!body || typeof d.name !== "string") return;
    const value = {
      body,
      name: d.name.slice(0, 16),
      mine: d.author === peer.id,
    };
    if (d.kind === "radio") {
      if (body.startsWith("@")) return;
      channel?.tune?.(
        body,
        Number.isFinite(d.elapsed) ? Math.max(0, d.elapsed) : 0,
        value.name,
        Number.isSafeInteger(d.revision) ? d.revision : 0,
        d.shuffle === true,
        d.back === true,
        d.songVersion,
      );
    } else if (d.kind === "video")
      channel?.suggest({
        ...value,
        revision: d.revision,
        elapsed: Number.isFinite(d.elapsed) ? Math.max(0, d.elapsed) : 0,
      });
    else channel?.message(value);
  }
  channel?.bind((kind, text) => {
    let body = accept(kind, text);
    if (!ready || !peer || !body) return false;
    if (leader) return relay(peer.id, snapshot(), kind, body);
    const c = links.get(host);
    if (!c?.open) return false;
    let key = "self:" + kind;
    if (Date.now() - (throttle.get(key) || 0) < (kind === "chat" ? 405 : 1130))
      return false;
    throttle.set(key, Date.now());
    if (kind !== "chat") c.send({ ...snapshot(), session: sessionId });
    c.send(
      kind === "radio"
        ? { kind, body, songVersion: channel.radio.version(body) }
        : { kind, body },
    );
    return true;
  });
  function status(s) {
    $("status").textContent = s;
  }
  function stopCall(id) {
    let item = calls.get(id);
    if (item) {
      calls.delete(id);
      item.audio.pause();
      item.audio.srcObject = null;
      item.call.close();
    }
  }
  function mute() {
    epoch++;
    mic?.getTracks().forEach((t) => t.stop());
    mic = null;
    for (let id of calls.keys()) stopCall(id);
    $("mic").textContent = "Voice off";
    $("mic").classList.remove("live");
  }
  function leave(reason) {
    clearTimeout(retry);
    let old = peer;
    peer = null;
    destination = null;
    sessionId = null;
    ready = false;
    clearTimeout(timer);
    mute();
    old?.destroy();
    links.clear();
    players.clear();
    seating.clear();
    mySeat = null;
    reset();
    selected = null;
    station = null;
    throttle.clear();
    channel?.room(false);
    $("main").disabled = false;
    $("setup").hidden = false;
    $("code").value = "";
    $("invite").hidden = true;
    $("connected").hidden = true;
    $("mic").hidden = true;
    $("friends").textContent = reason === "Main full" ? "Main full" : "Offline";
    $("friends").classList.remove("joined");
    $("clock").disabled = false;
    status(reason || "Solo mode");
    $("roster").textContent = "";
  }
  function voice(call) {
    if (!call) return;
    let id = call.peer;
    if (!mic || !players.has(id) || calls.has(id)) {
      call.close();
      return;
    }
    let audio = new Audio();
    audio.autoplay = true;
    calls.set(id, { audio, call });
    call.on("stream", (stream) => {
      audio.srcObject = stream;
      audio.play().catch(() => notify("Tap the game to hear voice"));
    });
    const end = () => {
      if (calls.get(id)?.call === call) stopCall(id);
    };
    call.on("close", end);
    call.on("error", end);
  }
  document.addEventListener("pointerdown", () => {
    for (let { audio } of calls.values())
      if (audio.srcObject && audio.paused) audio.play().catch(() => {});
  });
  $("mic").onclick = async () => {
    if (mic) {
      mute();
      return;
    }
    let n = ++epoch;
    try {
      let stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
        video: false,
      });
      if (n !== epoch || !ready) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      mic = stream;
      $("mic").textContent = "Mic live";
      $("mic").classList.add("live");
      stream.getAudioTracks()[0].onended = () => {
        if (mic === stream) mute();
      };
    } catch {
      notify("Voice needs HTTPS and microphone permission");
    }
  };
  function show() {
    if (leader && channel?.radio?.active) channel.radio.tune("off");
    destination = null;
    ready = true;
    channel?.room(true);
    clearTimeout(timer);
    $("setup").hidden = !main;
    $("connected").hidden = false;
    $("mic").hidden = false;
    $("clock").disabled = !leader;
    retries = 0;
    lastPacket = Date.now();
    $("friends").classList.add("joined");
    $("invite").hidden = main;
    status(
      main
        ? "Public server " + roomNumber + " · open village"
        : leader
          ? "Custom room · hosting"
          : "Custom room · joined",
    );
    if (main && roomNumber > 1)
      notify("Joined server " + roomNumber + " · 8 player limit");
    $("main").disabled = main;
    $("code").value = code;
  }
  function attach(c, p) {
    links.set(c.peer, c);
    let last = Date.now();
    c.lastSeen = () => last;
    c.on("open", () => {
      if (p === peer && !leader) c.send({ ...snapshot(), session: sessionId });
    });
    c.on("data", (d) => {
      if (p !== peer || links.get(c.peer) !== c) return;
      if (d?.kind === "moderate") {
        if (
          !leader &&
          c.peer === host &&
          d.packet?.request?.target === sessionId
        ) {
          verify(d.packet).then((ok) => {
            if (ok && p === peer && links.get(c.peer) === c)
              follow(d.packet.request);
          });
        }
        return;
      }
      if (d?.kind === "chat" || d?.kind === "video" || d?.kind === "radio") {
        if (leader)
          relay(
            c.peer,
            players.get(c.peer),
            d.kind,
            accept(d.kind, d.body),
            d.songVersion,
          );
        else if (c.peer === host) deliver(d);
        return;
      }
      last = Date.now();
      if (leader) {
        if (valid(d)) {
          if (!players.has(c.peer)) announce(c);

          players.set(c.peer, clean(d));
        }
      } else if (d === "full") {
        if (destination !== null) {
          startRoom(destination);
          return;
        }
        if (main) nextPublic("full");
        else
          suggest(
            "Custom room full. Create another room or join the public village.",
          );
      } else if (
        Array.isArray(d) &&
        d.length <= CAPACITY &&
        d.every(
          (e) => Array.isArray(e) && typeof e[0] === "string" && valid(e[1]),
        ) &&
        d.some(([id]) => id === host)
      ) {
        lastPacket = Date.now();
        players.clear();
        for (let [id, state] of d)
          if (id === peer.id) mySeat = clean(state, true);
          else players.set(id, clean(state, true));
        if (!ready) {
          show();
          if (!main) dlg.close();
        }
      }
    });
    function drop() {
      if (p !== peer || links.get(c.peer) !== c) return;
      links.delete(c.peer);
      throttle.delete(c.peer + ":chat");
      throttle.delete(c.peer + ":video");
      players.delete(c.peer);
      stopCall(c.peer);
      if (!leader) disconnected("Host left the room");
    }
    c.on("close", drop);
    c.on("error", drop);
  }
  function clean(s, trusted = false) {
    const label = (v) =>
      typeof v === "string" && v.length > 0 && v.length <= 96 ? v : null;
    const serial = (v) => (Number.isSafeInteger(v) && v > 0 ? v : 0);
    const { name, x, z, height, hour, color, score, yaw } = s;
    return {
      name,
      x,
      z,
      height,
      hour,
      color,
      score,
      yaw,
      games: [45000, 70000, 30000].map((limit, i) => {
        const ms = Array.isArray(s.games) ? s.games[i] : null;
        return Number.isInteger(ms) && ms > 0 && ms <= limit ? ms : 0;
      }),
      sprint:
        Array.isArray(s.sprint) &&
        s.sprint.length === 4 &&
        s.sprint.every(Number.isSafeInteger) &&
        s.sprint[0] > 0 &&
        s.sprint[1] >= 0 &&
        s.sprint[1] <= 15000 &&
        s.sprint[2] >= 0 &&
        s.sprint[2] <= 9 &&
        s.sprint[3] >= 0 &&
        s.sprint[3] <= 45000
          ? s.sprint.slice()
          : null,
      train: s.train === true && !s.drive && Math.abs(z - 118.3) < 0.2,
      voice: s.voice === true,
      session:
        typeof s.session === "string" && /^[0-9a-f]{32}$/.test(s.session)
          ? s.session
          : null,
      request: label(s.request),
      ticket: serial(s.ticket),
      trip: serial(s.trip),
      riding: trusted ? label(s.riding) : null,
      seat: trusted && [1, 2, 3].includes(s.seat) ? s.seat : 0,
      occupancy:
        trusted && [1, 2, 3, 4].includes(s.occupancy) ? s.occupancy : 0,
      hurt: Math.max(0, Math.min(1, Number.isFinite(s.hurt) ? s.hurt : 0)),
      gesture:
        !s.drive &&
        Array.isArray(s.gesture) &&
        Number.isInteger(s.gesture[0]) &&
        s.gesture[0] >= 0 &&
        s.gesture[0] < 5 &&
        Number.isFinite(s.gesture[1]) &&
        s.gesture[1] >= 0 &&
        s.gesture[1] < 8
          ? [s.gesture[0], s.gesture[1]]
          : null,
      walk: !!s.walk,
      sit:
        !s.drive && Number.isFinite(s.sit)
          ? Math.min(1, Math.max(0, s.sit))
          : 0,
      meal:
        !s.drive &&
        Array.isArray(s.meal) &&
        s.meal.length === 2 &&
        Number.isInteger(s.meal[0]) &&
        s.meal[0] >= 0 &&
        s.meal[0] < 5 &&
        Number.isFinite(s.meal[1]) &&
        s.meal[1] >= 0 &&
        s.meal[1] < 1
          ? s.meal
          : null,
      drivers:
        Array.isArray(s.drivers) &&
        s.drivers.length === 4 &&
        s.drivers.every(
          (p) =>
            Array.isArray(p) &&
            p.length === 2 &&
            Number.isFinite(p[0]) &&
            p[0] >= 0 &&
            p[0] < 1 &&
            Number.isFinite(p[1]) &&
            p[1] >= 0 &&
            p[1] <= 8,
        )
          ? s.drivers
          : null,
      drive: !!s.drive,
      style:
        typeof s.style === "string" && /^[0-9]{5}$/.test(s.style)
          ? s.style
          : "00000",
      model:
        Number.isInteger(s.model) && s.model >= 0 && s.model < 11 ? s.model : 0,
      speed: Number.isFinite(s.speed)
        ? Math.max(-20, Math.min(42, s.speed))
        : 0,
      steer: Number.isFinite(s.steer) ? Math.max(-1, Math.min(1, s.steer)) : 0,
      braking: !!s.braking,
      impactCount: Number.isSafeInteger(s.impactCount) ? s.impactCount : 0,
      impact:
        s.impact &&
        [s.impact.x, s.impact.z, s.impact.n].every(Number.isFinite) &&
        Math.abs(s.impact.x) < 148 &&
        Math.abs(s.impact.z) < 148
          ? {
              target: label(s.impact.target),
              x: s.impact.x,
              z: s.impact.z,
              n: Math.min(1, Math.max(0, s.impact.n)),
              kind: ["water", "wood", "soft"].includes(s.impact.kind)
                ? s.impact.kind
                : "metal",
            }
          : null,
      punch: +!!s.punch,
      armed: !!s.armed,
      shot: Number.isSafeInteger(s.shot) ? s.shot : 0,
      aim: Number.isFinite(s.aim) ? Math.max(-1, Math.min(1, s.aim)) : 0,
      points: Number.isSafeInteger(s.points) ? s.points : 0,
    };
  }
  function valid(s) {
    return (
      s &&
      typeof s.name === "string" &&
      s.name.length <= 16 &&
      Math.abs(s.x) < 150 &&
      Math.abs(s.z) < 150 &&
      s.height >= 0 &&
      s.height < 10 &&
      s.hour >= 0 &&
      s.hour < 24 &&
      [s.x, s.z, s.yaw, s.height, s.hour, s.color, s.score].every(
        Number.isFinite,
      )
    );
  }

  function suggest(reason) {
    leave(reason);
    notify(reason);
    if (!dlg.open && !document.querySelector?.("dialog[open]")) dlg.showModal();
  }
  function nextPublic(reason) {
    if (roomNumber >= PUBLIC_ROOMS) {
      suggest("No public slots available. Create a custom room or try again.");
      return;
    }
    notify(
      "Server " +
        roomNumber +
        " " +
        reason +
        " · Trying server " +
        (roomNumber + 1),
    );
    start("main", roomNumber + 1);
  }
  function retryMain(msg, ms = 1200 + Math.random() * 2000) {
    leave(msg);
    if (quitting) return;
    $("connected").hidden = false;
    $("friends").textContent = msg === "Main full" ? "Main full" : "Retry main";
    $("main").disabled = false;
    status(msg + " · auto-retry on. Play solo or start a custom room.");
    retry = setTimeout(() => start("main", roomNumber), ms);
  }
  function disconnected(reason) {
    if (destination !== null) {
      startRoom(destination);
      return;
    }
    if (main && !leader && !ready) {
      nextPublic("unavailable");
      return;
    }
    if (main && retries >= 2) {
      suggest(
        "Network unavailable. Play solo, retry or create a room when connected.",
      );
      return;
    }
    if (main)
      retryMain(
        reason,
        Math.min(30000, Math.pow(2, ++retries) * 1200) + Math.random() * 1200,
      );
    else suggest(reason);
  }
  function offline() {
    leave("Solo play · Offline");
    notify("Playing offline · Reconnect and use the room menu to join friends");
  }
  function start(mode, number = 1) {
    if (globalThis.navigator?.onLine === false) {
      offline();
      return;
    }
    let value = $("room").value.trim().toUpperCase();
    if (mode === "join" && !/^[A-F0-9]{12}$/.test(value)) {
      status("Enter the 12-character room code");
      return;
    }
    leave();
    sessionId = session();
    main = mode === "main";
    roomNumber = number;
    code = main
      ? ""
      : mode === "create"
        ? Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) =>
            b.toString(16).padStart(2, "0"),
          )
            .join("")
            .toUpperCase()
        : value;
    host = main
      ? number === 1
        ? MAIN
        : MAIN + "-" + number
      : "kiriharapur-v6-" + code;
    $("friends").textContent = main ? "Server " + number + " …" : "Custom …";
    $("main").disabled = main;
    $("connected").hidden = false;
    $("setup").hidden = !main;
    status(
      main ? "Joining server " + number + "…" : "Connecting to custom room…",
    );
    connect(mode !== "join");
  }
  function connect(tryHost) {
    leader = tryHost;
    let p;
    try {
      p = peer = new Peer(leader ? host : undefined, broker);
    } catch {
      disconnected("WebRTC unavailable");
      return;
    }
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (peer === p) disconnected("Connection timed out");
    }, 16000);
    p.on("open", () => {
      if (peer !== p) return;
      if (leader) show();
      else attach(p.connect(host, { reliable: true }), p);
    });
    p.on("connection", (c) => {
      if (
        p === peer &&
        leader &&
        ready &&
        c.metadata?.role === "village-admin"
      ) {
        monitor(c, currentRoom(), dashboardRows, manage);
        return;
      }
      if (p !== peer || !leader || links.has(c.peer)) {
        c.close();
        return;
      }
      if (links.size >= CAPACITY - 1) {
        c.on("open", () => {
          c.send("full");
          setTimeout(() => c.close(), 500);
        });
        return;
      }
      attach(c, p);
    });
    p.on("call", (c) => {
      if (p !== peer || !mic || !players.has(c.peer) || calls.has(c.peer)) {
        c.close();
        return;
      }
      voice(c);
      c.answer(mic);
    });
    p.on("error", (err) => {
      if (peer !== p) return;
      if (main && !ready && leader && err.type === "unavailable-id") {
        peer = null;
        p.destroy();
        connect(false);
        return;
      }
      if (!ready) disconnected("Cannot connect · " + err.type);
      else notify("Network • " + err.type);
    });
    p.on("disconnected", () => {
      if (peer === p) disconnected("Signaling disconnected");
    });
  }
  setInterval(() => {
    if (!peer || !ready) return;
    if (!leader && Date.now() - lastPacket > 16000) {
      disconnected("Host stopped responding");
      return;
    }
    if (leader)
      for (let c of links.values())
        if (Date.now() - c.lastSeen() > 20000) {
          links.delete(c.peer);
          throttle.delete(c.peer + ":chat");
          throttle.delete(c.peer + ":video");
          players.delete(c.peer);
          stopCall(c.peer);
          c.close();
        }
    if (leader && station) {
      const action = channel.radio.due();
      if (action) broadcast(action, peer.id, "Town Radio");
    }
    if (
      leader &&
      (selected || station) &&
      performance.now() - lastRadio > 3000
    ) {
      lastRadio = performance.now();
      for (const c of links.values()) if (players.has(c.peer)) announce(c);
      if (station)
        channel?.tune?.(
          station.body,
          (lastRadio - station.start) / 1000,
          station.name,
          station.revision,
          station.shuffle,
          station.back,
        );
    }
    let me = { ...snapshot(), session: sessionId, voice: !!mic };
    let others = players,
      data = me;
    if (leader) {
      others = seating.update(new Map([[peer.id, me], ...players]));
      data = [...others];
      mySeat = others.get(peer.id);
      others.delete(peer.id);
    }
    for (let c of links.values())
      if (c.open && c.dataChannel.bufferedAmount < 32000) c.send(data);
    receive(others, leader ? null : others.get(host), mySeat, peer.id);
    $("friends").textContent =
      (main ? "S" + roomNumber + " · " : "Custom ") +
      (players.size + 1) +
      "/" +
      CAPACITY;
    $("roster").textContent = [me, ...players.values()]
      .map(
        (s) =>
          s.name +
          (s.riding ? " · Passenger" : "") +
          " · " +
          s.score +
          " memories · " +
          (s.points || 0) +
          " pts" +
          (s.voice ? " ♫" : ""),
      )
      .join("\n");
    for (let id of calls.keys()) if (!players.get(id)?.voice) stopCall(id);
    for (let [id, s] of players) {
      if (mic && s.voice && !calls.has(id) && peer.id < id)
        voice(peer.call(id, mic));
      let a = calls.get(id)?.audio;
      if (a)
        a.volume = Math.max(0, 1 - Math.hypot(me.x - s.x, me.z - s.z) / 36);
    }
  }, 100);
  $("friends").onclick = () => dlg.showModal();

  $("main").onclick = () => start("main");
  $("create").onclick = () => start("create");
  $("join").onclick = () => start("join");
  $("leave").onclick = () => {
    leave();
    $("main").disabled = false;
  };
  $("back").onclick = () => dlg.close();
  async function copy(link) {
    let url = location.href.split("#")[0] + "#room=" + code;
    try {
      await navigator.clipboard.writeText(link ? url : code);
      status(link ? "Invite link copied" : "Room code copied");
    } catch {
      $("code").select();
      status("Copy the selected room code");
    }
  }
  $("copy").onclick = () => copy(false);
  $("link").onclick = () => copy(true);
  addEventListener("offline", offline);
  addEventListener("online", () => {
    if (!peer && !quitting) {
      status("Back online · Choose a room to join");
      notify("Back online · Open the room menu to join friends");
    }
  });
  addEventListener("pagehide", () => {
    quitting = true;
    leave();
  });
  addEventListener("pageshow", (e) => {
    if (e.persisted) {
      quitting = false;
      if (main) start("main", roomNumber);
      else if (!leader) start("join");
    }
  });
  const invite = /^#room=([a-f0-9]{12})$/i.exec(location.hash || "");
  if (invite) {
    $("room").value = invite[1];
    start("join");
  } else start("main");
}
