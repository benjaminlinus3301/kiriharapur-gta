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
export function social({ clear, bg, play, quiet, notify }) {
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
    resume = false,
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
  function showScreen() {
    open(cinema);
    suggest(selection);
    hint.textContent =
      "Choose a video you have permission to show. Each viewer starts playback on YouTube.";
  }
  function watch(id) {
    if (!current) {
      resume = bg.paused === false;
      if (resume) bg.pause();
    }
    current = id;
    const frame = document.createElement("iframe");
    frame.src =
      "https://www.youtube-nocookie.com/embed/" + id + "?playsinline=1&rel=0";
    frame.title = "YouTube player at Party Square";
    frame.allow = "fullscreen; encrypted-media; picture-in-picture";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    board.replaceChildren(frame);
    suggest(selection);
    hint.textContent = "Press Play in the player. Some videos block embedding.";
  }
  $("videoForm").onsubmit = (e) => {
    e.preventDefault();
    const id = youtubeId($("videoUrl").value);
    if (!id) {
      hint.textContent = "Use a valid HTTPS YouTube video link.";
      return;
    }
    watch(id);
    const shared = send?.("video", id);
    if (!shared)
      hint.textContent = connected
        ? "Playing locally. Wait a moment to share again."
        : "Solo screen. Press Play in the YouTube player.";
    $("videoUrl").value = "";
  };
  $("watch").onclick = () => {
    if (selection) watch(selection.body);
  };
  $("closeCinema").onclick = () => cinema.close();
  cinema.onclose = () => {
    board.textContent = "▶   Village cinema";
    $("videoUrl").value = "";
    if (resume) play();
    resume = false;
    current = null;
  };
  room(false);
  return {
    openChat,
    showScreen,
    get busy() {
      return cinema.open || chat.open;
    },
    channel: {
      bind: (fn) => (send = fn),
      room,
      message,
      suggest,
    },
  };
}
