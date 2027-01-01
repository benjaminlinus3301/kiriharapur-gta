// Only the room host grants seats. A request stays valid for one boarding,
// and a driver changing vehicles ends that ride, even at the same position.
export const seatsFor = (model) => (model >= 8 ? 2 : 4);
export function seatPlan() {
  const assigned = new Map(),
    answered = new Map();
  function clear() {
    assigned.clear();
    answered.clear();
  }
  function update(states) {
    const out = new Map();
    for (const [id, s] of states)
      out.set(id, { ...s, riding: null, seat: 0, occupancy: s.drive ? 1 : 0 });
    for (const id of answered.keys()) if (!out.has(id)) answered.delete(id);
    const seats = new Map();
    function take(id, ride) {
      const s = out.get(id),
        d = out.get(ride.id);
      if (
        !s ||
        s.drive ||
        !d?.drive ||
        d.trip !== ride.trip ||
        s.request !== ride.id ||
        s.ticket !== ride.ticket ||
        s === d
      )
        return false;
      const taken = seats.get(ride.id) || new Set();
      if (!ride.seat) {
        if (
          s.height > 0.35 ||
          Math.hypot(d.x - s.x, d.z - s.z) > 4.35 ||
          Math.abs(d.speed) > 1.55
        )
          return false;
        for (let i = 1; i < seatsFor(d.model); i++)
          if (!taken.has(i)) {
            ride.seat = i;
            break;
          }
      }
      if (!ride.seat || ride.seat >= seatsFor(d.model) || taken.has(ride.seat))
        return false;
      seats.set(ride.id, taken.add(ride.seat));
      Object.assign(s, {
        riding: ride.id,
        seat: ride.seat,
        x: d.x,
        z: d.z,
        yaw: d.yaw,
        height: 0,
        walk: false,
        sit: 0,
        armed: false,
        gesture: null,
        meal: null,
      });
      d.occupancy++;
      return true;
    }
    for (const [id, ride] of assigned) if (!take(id, ride)) assigned.delete(id);
    for (const [id, s] of out) {
      if (!s.request || !s.ticket || answered.get(id) === s.ticket) continue;
      answered.set(id, s.ticket);
      const ride = {
        id: s.request,
        ticket: s.ticket,
        trip: out.get(s.request)?.trip,
      };
      if (take(id, ride)) assigned.set(id, ride);
    }
    return out;
  }
  return { update, clear };
}
