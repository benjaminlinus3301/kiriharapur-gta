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
  function suggest(video) {
    selection = video;
    const next = video && current !== video.body;
    $("suggestion").hidden = !next;
    $("suggestText").textContent = next
      ? video.name + " picked " + video.body
      : "";
    if (next && !cinema.open && !video.mine)
      notify(video.name + " shared a video at Party Square");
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
    muted = !bg.paused;
    if (muted) bg.pause();
    else {
      leaveScreen(false);
      align();
      play();
    }
  }
  function select(id) {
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
    suggest(selection);
    hint.textContent =
      "Share an embeddable video you’re allowed to play. Tap Play on the stage. Videos only play at Party Square.";
  }
  function leaveScreen(resume = true) {
    if (!current) return;
    current = null;
    board.hidden = true;
    board.replaceChildren();
    $("stopVideo").hidden = true;
    if (resume && !muted) {
      align();
      play();
    }
  }
  $("stopVideo").onclick = () => {
    leaveScreen();
    cinema.close();
  };
  function watch(id) {
    if (!current) bg.pause();
    current = id;
    const frame = document.createElement("iframe");
    frame.src =
      "https://www.youtube-nocookie.com/embed/" + id + "?playsinline=1&rel=0";
    frame.title = "Party Square stage";
    frame.allow = "encrypted-media; picture-in-picture";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    board.replaceChildren(frame);
    board.hidden = true;
    $("stopVideo").hidden = false;
    faceScreen();
    cinema.close();
    notify("Tap Play on the stage · Screen to leave");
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
    if (!current) return;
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
    watch(id);
    if (connected && !send?.("video", id))
      notify("Video is local · wait a moment to share again");
    $("videoUrl").value = "";
  };
  $("watch").onclick = () => {
    if (selection) watch(selection.body);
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
