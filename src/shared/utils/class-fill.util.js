/* Derives capacity figures for a class: percentage full, spots left
   and whether it is fully booked. */
export function classFill(booked, capacity) {
  const safeCapacity = capacity || 1
  const pct = Math.min(Math.round((booked / safeCapacity) * 100), 100)
  return {
    pct,
    spots: Math.max(capacity - booked, 0),
    full: booked >= capacity,
  }
}
