import { publicKey } from "./owner.js";
export const MAIN = "kiriharapur-benjaminlinus3301-v6-main",
  PUBLIC_ROOMS = 4;
export const endpoint = (room) =>
  Number.isInteger(room)
    ? MAIN + (room === 1 ? "" : "-" + room)
    : "kiriharapur-v6-" + room;
export const custom = (room) =>
  typeof room === "string" && /^[A-F0-9]{12}$/.test(room);
export const allowed = (room) =>
  custom(room) || (Number.isInteger(room) && room >= 1 && room <= PUBLIC_ROOMS);
export const session = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
const params = { name: "ECDSA", namedCurve: "P-256" };
const signature = { name: "ECDSA", hash: "SHA-256" };
let verifier;
export async function sign(key, request) {
  const bytes = new TextEncoder().encode(JSON.stringify(request));
  return {
    request,
    proof: Array.from(
      new Uint8Array(await crypto.subtle.sign(signature, key, bytes)),
    ),
  };
}
export async function loadKey(jwk) {
  const key = await crypto.subtle.importKey("jwk", jwk, params, false, [
    "sign",
  ]);
  const challenge = { nonce: session() };
  if (!(await verify(await sign(key, challenge)))) throw new Error("Wrong key");
  return key;
}
export async function verify(packet) {
  try {
    if (
      !Array.isArray(packet?.proof) ||
      packet.proof.length !== 64 ||
      typeof packet.request !== "object"
    )
      return false;
    verifier ??= crypto.subtle.importKey("jwk", publicKey, params, false, [
      "verify",
    ]);
    return await crypto.subtle.verify(
      signature,
      await verifier,
      new Uint8Array(packet.proof),
      new TextEncoder().encode(JSON.stringify(packet.request)),
    );
  } catch {
    return false;
  }
}
// Hosts admit a dashboard only after verifying a challenge. Authorize every
// change separately and invalidate its nonce before processing the next one.
export function monitor(c, room, roster, act) {
  let nonce = session(),
    open = false,
    busy = false,
    timer,
    last = "";
  const deadline = setTimeout(() => {
    if (!open) c.close();
  }, 12000);
  function send(ack) {
    if (!c.open) return;
    const rows = roster(),
      json = JSON.stringify(rows);
    if (ack || last !== json) {
      c.send({ kind: "roster", room, nonce, rows, ack });
      last = json;
    }
  }
  function stop() {
    clearTimeout(deadline);
    clearInterval(timer);
  }
  c.on("close", stop);
  c.on("error", stop);
  c.on("open", () => c.send({ kind: "challenge", nonce, room }));
  c.on("data", async (packet) => {
    const req = packet?.request;
    if (busy || req?.nonce !== nonce || req?.room !== room) return;
    busy = true;
    const valid = await verify(packet);
    busy = false;
    if (!c.open) return;
    if (!valid) {
      stop();
      c.close();
      return;
    }
    nonce = session();
    if (!open) {
      if (req.command !== "list") {
        c.close();
        return;
      }
      clearTimeout(deadline);
      open = true;
      send("Ready");
      timer = setInterval(() => send(), 900);
      return;
    }
    const target = roster().find((r) => r.session === req.target);
    if (
      !target ||
      !["move", "remove"].includes(req.command) ||
      (req.command === "move" && (!allowed(req.to) || req.to === room))
    ) {
      send("Action declined. Refresh the roster.");
      return;
    }
    send(req.command === "remove" ? "Removal sent" : "Transfer sent");
    act(packet);
  });
}
