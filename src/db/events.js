import { applyCorrections } from '../calc/corrections';
import { Event } from '../event';

const schemaVersion = 1;
const read = (row) => JSON.parse(row.body);

export async function addEvent(db, input) {
  const event = Event.parse(input);
  await db.runAsync(
    'INSERT INTO events (id, type, timestamp, utc_ms, schema_version, body) VALUES (?, ?, ?, ?, ?, ?)',
    event.id, event.type, event.timestamp, Date.parse(event.timestamp), schemaVersion, JSON.stringify(event),
  );
  return event;
}

// Oldest first. "from" is included and "to" is not. Both are in milliseconds.
export async function listEvents(db, { from = 0, to = Number.MAX_SAFE_INTEGER } = {}) {
  const rows = await db.getAllAsync('SELECT body FROM events WHERE utc_ms >= ? AND utc_ms < ? ORDER BY utc_ms, rowid', from, to);
  return rows.map(read);
}

export async function correctionsOf(db, id) {
  const rows = await db.getAllAsync("SELECT body FROM events WHERE type = 'correction' AND json_extract(body, '$.target') = ?", id);
  return rows.map(read);
}

export async function lastCard(db) {
  const row = await db.getFirstAsync("SELECT body FROM events WHERE type = 'card_request' ORDER BY utc_ms DESC, rowid DESC LIMIT 1");
  if (!row) return null;
  const event = read(row);
  const kept = applyCorrections([event, ...(await correctionsOf(db, event.id))]);
  return { event, cancelled: kept.length === 0 };
}

// Newest first, followed by every correction, so a mistake is never shown as counted.
export async function listRecent(db, limit = 50) {
  const rows = await db.getAllAsync(
    "SELECT body FROM events WHERE type IN ('card_request', 'calm_audio', 'episode_resolved') ORDER BY utc_ms DESC, rowid DESC LIMIT ?",
    limit,
  );
  const corrections = await db.getAllAsync("SELECT body FROM events WHERE type = 'correction'");
  return [...rows, ...corrections].map(read);
}
