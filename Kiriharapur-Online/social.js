import * as T from "three";
import { width, height } from "./display.js";
// A link is never loaded on another player's behalf. Only an 11-character
// selection travels over the room channel and the viewer starts playback.
export function youtubeId(raw) {
  try {
    const url = new URL(raw.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.port)
      return null;
    const host = url.hostname.toLowerCase();
    const parts = url.pathname.split("/").filter(Boolean);
    let id;
    if (host === "youtu.be" && parts.length === 1) id = parts[0];
    else if (
      [
        "youtube.com",
        "www.youtube.com",
        "m.youtube.com",
        "music.youtube.com",
        "www.youtube-nocookie.com",
      ].includes(host)
    ) {
      if (url.pathname === "/watch") id = url.searchParams.get("v");
      else if (
        parts.length === 2 &&
        ["embed", "shorts", "live"].includes(parts[0])
      )
        id = parts[1];
    }
    return typeof id === "string" && /^[\w-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}
export function social({ clear, bg, play, quiet, notify, faceScreen }) {
  const $ = (id) => document.getElementById(id);
  const chat = $("conversation"),
    cinema = $("cinema"),
    board = $("bigScreen"),
    input = $("chatInput"),
    log = $("chatLog"),
    hint = $("videoHint");
  let send,
    current,
    selection,
    muted = false,
    track = null,
    offset = 0,
    connected = false;
  function open(dialog) {
    clear();
    quiet();
    dialog.showModal();
  }
  function message({ name, body, mine }) {
    const row = document.createElement("p"),
      who = document.createElement("b");
    who.textContent = mine ? "You" : name;
    row.className = mine ? "mine" : "";
    row.append(who, body);
    log.append(row);
    while (log.children.length > 60) log.firstElementChild.remove();
    log.scrollTop = log.scrollHeight;
    if (!chat.open && !mine) $("chatBtn").classList.add("unread");
  }
  // The host publishes a revision and its elapsed time. Keep the last selection
  // even outside the square, without creating a network player off-screen.
  let skip = false,
    frame = null,
    playerReady = false,
    lastSeek = 0,
    sourceStart = 0,
    playing = false,
    lastTime = null,
    lastInfo = 0,
    ended = false;
  const source = "https://www.youtube-nocookie.com";
  const offsetNow = () => Math.max(0, (performance.now() - sourceStart) / 1000);
  function post(data) {
    frame?.contentWindow?.postMessage(
      JSON.stringify({ ...data, id: "village-stage" }),
      source,
    );
  }
  function command(func, ...args) {
    post({ event: "command", func, args });
  }
  function catchUp(force = false) {
    if (!playerReady || !playing || lastTime === null || ended) return;
    const now = performance.now(),
      want = offsetNow();
    if (!force && now - lastSeek < 4500) return;
    if (Math.abs(want - lastTime - (now - lastInfo) / 1000) > 2.1) {
      command("seekTo", want, true);
      lastSeek = now;
    }
  }
  globalThis.addEventListener?.("message", (e) => {
    if (!frame || e.source !== frame.contentWindow || e.origin !== source)
      return;
    let d = e.data;
    if (typeof d === "string") {
      try {
        d = JSON.parse(d);
      } catch {
        return;
      }
    }
    if (!d) return;
    if (d.event === "onReady") {
      playerReady = true;
      command("addEventListener", "onStateChange");
      command("addEventListener", "onError");
      command("addEventListener", "onAutoplayBlocked");
    }
    if (d.event === "onError")
      notify("This video can’t play here. Choose a different one.");
    if (d.event === "onAutoplayBlocked")
      notify("Tap Play on the stage to join");
    const state = d.event === "onStateChange" ? d.info : d.info?.playerState;
    if (Number.isFinite(d.info?.currentTime)) {
      lastTime = d.info.currentTime;
      lastInfo = performance.now();
    }
    if (typeof state === "number") {
      if (state === 0) {
        ended = true;
        skip = true;
        leaveScreen();
        return;
      }
      const justStarted = !playing && state === 1;
      playing = state === 1;
      if (justStarted) catchUp(true);
    }
  });
  function suggest(video) {
    if (video?.body === "off") video = null;
    if (video && !/^[\w-]{11}$/.test(video.body)) return;
    const same =
      video &&
      selection &&
      video.body === selection.body &&
      video.revision === selection.revision;
    if (video) sourceStart = performance.now() - 1000 * (video.elapsed || 0);
    if (same) {
      catchUp();
      return;
    }
    if (current) leaveScreen(true);
    selection = video;
    skip = false;
    ended = false;
    $("endVideo").hidden = !video;
    $("suggestion").hidden = !video;
    $("suggestText").textContent = video ? video.name + " · Stage video" : "";
    if (video && !video.mine)
      notify(video.name + " started a video at Party Square");
  }

  function room(active) {
    connected = active;
    $("chatHint").textContent = active
      ? "Everyone in this room can read your messages."
      : "Chat needs a room. Join from the server menu.";
    if (!active) {
      log.textContent = "";
      input.value = "";
      $("chatBtn").classList.remove("unread");
      suggest(null);
      leaveScreen();
      if (track) tune("off", 0, "");
    }
  }
  function openChat() {
    open(chat);
    $("chatBtn").classList.remove("unread");
    input.focus?.();
    log.scrollTop = log.scrollHeight;
  }
  $("chatBtn").onclick = openChat;
  $("closeChat").onclick = () => chat.close();
  $("chatForm").onsubmit = (e) => {
    e.preventDefault();
    let text = input.value.trim();
    if (!text) return;
    const ok = send?.("chat", text);
    if (ok) {
      input.value = "";
      $("chatHint").textContent = "Sent to this room.";
    } else
      $("chatHint").textContent = connected
        ? "Wait a moment before sending again."
        : "Join a public server or custom room to send a message.";
    input.focus?.();
  };
  const homeSong = bg.src;
  const names = { summer: "Summer Lane", dance: "Dhol Night" };
  function align() {
    if (!track || !Number.isFinite(bg.duration) || !bg.duration) return;
    const seconds = ((performance.now() - offset) / 1000) % bg.duration;
    if (Math.abs(seconds - bg.currentTime) > 0.36)
      bg.currentTime = Math.max(0, seconds);
  }
  bg.onloadedmetadata = align;
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) align();
  });
  function tune(id, elapsed, name) {
    const song = names[id] ? id : null;
    offset = performance.now() - 1000 * elapsed;
    if (track === song) {
      align();
      return;
    }
    track = song;
    $("onAir").textContent = track
      ? "ON AIR   •   " + names[track]
      : "TOWN RADIO";
    if (track)
      notify(
        (name ? name + "  •  " : "") + "♫ " + names[track] + " · Town radio",
      );
    bg.src = song === "dance" ? $("danceAudio").src : homeSong;
    if (!muted && !current && song) play();
    if (!song) bg.pause();
    align();
  }
  function toggle() {
    if (current) skip = true;
    muted = !bg.paused;
    if (muted) bg.pause();
    else {
      leaveScreen(false);
      align();
      play();
    }
  }
  function select(id) {
    if (selection) skip = true;
    leaveScreen(false);
    if (connected && !send("radio", id)) {
      hint.textContent = "Please wait a moment before switching songs.";
      return;
    }
    if (!connected) tune(id, 0, "");
    if (id !== "off") {
      muted = false;
      play();
    }
    cinema.close();
  }
  $("danceSong").onclick = () => select("dance");
  $("summerSong").onclick = () => select("summer");
  $("radioOff").onclick = () => select("off");
  function showScreen() {
    open(cinema);
    hint.textContent =
      "Videos join automatically when the screen is in view. Tap the player for sound or if autoplay is blocked.";
  }
  function leaveScreen(resume = true) {
    if (!current) return;
    current = null;
    frame = null;
    board.hidden = true;
    board.replaceChildren();
    $("stopVideo").hidden = true;
    playerReady = false;
    lastTime = null;
    playing = false;
    lastSeek = 0;
    if (resume && !muted) {
      align();
      play();
    }
  }
  $("stopVideo").onclick = () => {
    skip = true;
    leaveScreen();
    cinema.close();
  };
  $("endVideo").onclick = () => {
    if (connected && !send("video", "off")) {
      hint.textContent = "Wait a moment before stopping.";
      return;
    }
    suggest(null);
    cinema.close();
  };
  function watch() {
    if (!selection || current || skip) return;
    bg.pause();
    current = selection.body;
    frame = document.createElement("iframe");
    const origin = globalThis.location?.origin;
    frame.allow = "autoplay; encrypted-media; picture-in-picture";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.title = "Party Square stage";
    frame.id = "village-stage";
    frame.onload = () => post({ event: "listening" });
    frame.src =
      source +
      "/embed/" +
      current +
      "?playsinline=1&rel=0&enablejsapi=1&autoplay=1&mute=1&start=" +
      Math.floor(offsetNow()) +
      (origin?.startsWith("http")
        ? "&origin=" + encodeURIComponent(origin)
        : "");
    board.hidden = false;
    board.replaceChildren(frame);
    $("stopVideo").hidden = false;
    notify("Party Square · Tap the video for sound");
  }

  // Convert the four screen corners into a projective CSS transform. The
  // player is an independent live DOM element, never a captured video texture.
  const world = new T.Matrix4().set(
    13.67 / 640,
    0,
    0,
    105 - 13.67 / 2,
    0,
    -7.68 / 360,
    0,
    4.66 + 7.68 / 2,
    0,
    0,
    1,
    7.14,
    0,
    0,
    0,
    1,
  );
  const transform = new T.Matrix4();
  function project(camera, allowed) {
    if (!selection || skip) return;
    if (!allowed || camera.position.z <= 7.2) {
      leaveScreen();
      return;
    }
    camera.updateMatrixWorld(true);
    const w = width() / 2,
      h = height() / 2;
    transform.set(w, 0, 0, w, 0, -h, 0, h, 0, 0, 1, 0, 0, 0, 0, 1);
    transform
      .multiply(camera.projectionMatrix)
      .multiply(camera.matrixWorldInverse)
      .multiply(world);
    const e = transform.elements;
    const corners = [
      [0, 0],
      [0, 360],
      [640, 0],
      [640, 360],
    ].map(([u, v]) => {
      let d = u * e[3] + v * e[7] + e[15];
      return [
        (u * e[0] + v * e[4] + e[12]) / d,
        (u * e[1] + v * e[5] + e[13]) / d,
        d,
      ];
    });
    if (
      corners.some(([x, y, d]) => d <= 0) ||
      corners.every(([x]) => x < 0) ||
      corners.every(([x]) => x > w * 2) ||
      corners.every(([, y]) => y < 0) ||
      corners.every(([, y]) => y > h * 2)
    ) {
      leaveScreen();
      return;
    }
    if (!current) watch();
    e[2] = e[6] = e[14] = 0;
    board.style.transform = "matrix3d(" + e.join(",") + ")";
    board.hidden = false;
  }
  $("videoForm").onsubmit = (e) => {
    e.preventDefault();
    const id = youtubeId($("videoUrl").value);
    if (!id) {
      hint.textContent = "Use a valid HTTPS YouTube video link.";
      return;
    }
    if (connected && !send?.("video", id)) {
      hint.textContent = "Wait a moment, then share again.";
      return;
    }
    if (!connected)
      suggest({
        name: "You",
        body: id,
        mine: true,
        revision: performance.now(),
      });
    skip = false;
    faceScreen();
    cinema.close();
    $("videoUrl").value = "";
  };
  $("watch").onclick = () => {
    if (selection) {
      if (ended) sourceStart = performance.now();
      ended = false;
      skip = false;
      faceScreen();
      cinema.close();
    }
  };
  $("closeCinema").onclick = () => cinema.close();
  cinema.onclose = () => {
    $("videoUrl").value = "";
  };
  room(false);
  return {
    openChat,
    toggle,
    project,
    leaveScreen,
    get watching() {
      return !!current;
    },
    get track() {
      return names[track];
    },
    showScreen,
    get busy() {
      return cinema.open || chat.open;
    },
    channel: {
      bind: (fn) => (send = fn),
      room,
      tune,
      message,
      suggest,
    },
  };
}
