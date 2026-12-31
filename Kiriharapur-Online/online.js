import { Peer } from "peerjs";
// The public PeerJS broker exchanges connection details. Gameplay travels over WebRTC.
export function online(snapshot, receive, reset, notify) {
  const $ = (id) => document.getElementById(id),
    dlg = $("lobby"),
    links = new Map(),
    players = new Map(),
    calls = new Map();
  let peer,
    host,
    code,
    leader,
    mic,
    ready = false,
    timer,
    epoch = 0;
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
    let old = peer;
    peer = null;
    ready = false;
    clearTimeout(timer);
    mute();
    old?.destroy();
    links.clear();
    players.clear();
    reset();
    $("setup").hidden = false;
    $("connected").hidden = true;
    $("mic").hidden = true;
    $("friends").textContent = "Friends";
    $("clock").disabled = false;
    status(reason || "Solo mode");
    $("roster").textContent = "";
  }
  function voice(call) {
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
    ready = true;
    clearTimeout(timer);
    $("setup").hidden = true;
    $("connected").hidden = false;
    $("mic").hidden = false;
    $("clock").disabled = !leader;
    status((leader ? "Hosting " : "Joined ") + code);
    $("code").value = code;
  }
  function attach(c, p) {
    links.set(c.peer, c);
    c.on("open", () => {
      if (!leader) c.send(snapshot());
    });
    c.on("data", (d) => {
      if (p !== peer) return;
      if (leader) {
        if (valid(d)) players.set(c.peer, d);
      } else if (d === "full") leave("Room full");
      else if (
        Array.isArray(d) &&
        d.length <= 8 &&
        d.some(([id]) => id === host)
      ) {
        players.clear();
        for (let [id, state] of d)
          if (id !== peer.id && valid(state)) players.set(id, state);
        if (!ready) {
          show();
          dlg.close();
          notify("Connected to village");
        }
      }
    });
    function drop() {
      if (p !== peer) return;
      links.delete(c.peer);
      players.delete(c.peer);
      stopCall(c.peer);
      if (!leader) leave("Host left the room");
    }
    c.on("close", drop);
    c.on("error", drop);
  }
  function valid(s) {
    return (
      s &&
      typeof s.name === "string" &&
      s.name.length <= 16 &&
      [s.x, s.z, s.yaw, s.height, s.hour, s.color, s.score].every(
        Number.isFinite,
      )
    );
  }
  function start(create) {
    if (peer) return;
    leader = create;
    code = create
      ? Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) =>
          b.toString(16).padStart(2, "0"),
        )
          .join("")
          .toUpperCase()
      : $("room").value.trim().toUpperCase();
    if (!/^[A-F0-9]{12}$/.test(code)) {
      status("Enter the 12-character room code");
      return;
    }
    host = "kiriharapur-v2-" + code;
    status("Connecting…");
    $("setup").hidden = true;
    $("connected").hidden = false;
    const p = (peer = new Peer(leader ? host : undefined, {
      config: { iceServers: [{ urls: "stun:stun.l.google.com:19302" }] },
    }));
    timer = setTimeout(
      () => leave("Connection timed out. Check the code and network."),
      24000,
    );
    p.on("open", () => {
      if (peer !== p) return;
      if (leader) show();
      else attach(p.connect(host, { reliable: true }), p);
    });
    p.on("connection", (c) => {
      if (p !== peer || !leader || links.has(c.peer)) {
        c.close();
        return;
      }
      if (links.size >= 7) {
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
      if (!ready) leave("Cannot connect • " + err.type);
      else notify("Network • " + err.type);
    });
    p.on("disconnected", () => {
      if (peer === p)
        leave("Signaling disconnected. Recreate or rejoin the room.");
    });
  }
  setInterval(() => {
    if (!peer || !ready) return;
    let me = { ...snapshot(), voice: !!mic };
    let data = leader ? [[peer.id, me], ...players] : me;
    for (let c of links.values())
      if (c.open && c.dataChannel.bufferedAmount < 32000) c.send(data);
    receive(players, leader ? null : players.get(host));
    $("friends").textContent = "Friends " + (players.size + 1);
    $("roster").textContent = [me, ...players.values()]
      .map((s) => s.name + " · " + s.score + " runs" + (s.voice ? " ♫" : ""))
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
  $("create").onclick = () => start(true);
  $("join").onclick = () => start(false);
  $("leave").onclick = () => leave();
  $("back").onclick = () => dlg.close();
  $("copy").onclick = () =>
    navigator.clipboard
      .writeText(code)
      .then(() => status("Code copied"))
      .catch(() => $("code").select());
  addEventListener("pagehide", () => leave());
}
