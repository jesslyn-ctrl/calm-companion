const isNewer = (a, b) => {
  const difference = Date.parse(a.timestamp) - Date.parse(b.timestamp);
  return difference > 0 || (difference === 0 && a.id > b.id);
};

// The events that count: without cancelled ones, and without the corrections.
export function applyCorrections(events) {
  const newest = new Map();
  for (const event of events) {
    if (event.type !== 'correction') continue;
    const known = newest.get(event.target);
    if (!known || isNewer(event, known)) newest.set(event.target, event);
  }
  return events.filter((event) => event.type !== 'correction' && !newest.get(event.id)?.cancelled);
}
