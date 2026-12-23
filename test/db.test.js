import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { addEvent, lastCard, listEvents } from '../src/db/events';
import { steps, upgrade } from '../src/db/upgrade';
import { openTestDatabase } from './helpers/sqlite';

const card = (id, timestamp, name = 'water') => ({ id, timestamp, source: 'caregiver', type: 'card_request', card: name });
const cancel = (id, target, timestamp, cancelled = true) => ({ id, timestamp, source: 'caregiver', type: 'correction', target, cancelled });
const one = card('evt_1', '2026-12-23T18:00:00.000+07:00');

let db;
beforeEach(async () => {
  db = openTestDatabase();
  await upgrade(db);
});
afterEach(() => db.closeAsync());

test('gives back exactly what was saved', async () => {
  await addEvent(db, one);
  expect(await listEvents(db)).toEqual([one]);
});

test('refuses an event that is not valid, and saves nothing', async () => {
  await expect(addEvent(db, { ...one, card: 'tv' })).rejects.toThrow();
  await expect(addEvent(db, { ...one, name: 'made-up extra' })).rejects.toThrow();
  expect(await listEvents(db)).toEqual([]);
});

test('refuses the same id twice', async () => {
  await addEvent(db, one);
  await expect(addEvent(db, one)).rejects.toThrow();
  expect(await listEvents(db)).toHaveLength(1);
});

test.each([
  ['changing', "UPDATE events SET type = 'x'"],
  ['removing', 'DELETE FROM events'],
  ['replacing', "INSERT OR REPLACE INTO events SELECT id, 'x', timestamp, utc_ms, schema_version, body FROM events"],
])('the database refuses %s an event', async (_, sql) => {
  await addEvent(db, one);
  await expect(db.execAsync(sql)).rejects.toThrow('only added');
  expect(await listEvents(db)).toEqual([one]);
});

test('lists by the real moment, oldest first, within a range', async () => {
  const later = card('evt_2', '2026-12-23T12:30:00.000+01:00'); // 18:30 at +07:00
  await addEvent(db, later);
  await addEvent(db, one);
  expect((await listEvents(db)).map((e) => e.id)).toEqual(['evt_1', 'evt_2']);
  const from = Date.parse(later.timestamp);
  expect((await listEvents(db, { from })).map((e) => e.id)).toEqual(['evt_2']);
  expect((await listEvents(db, { to: from })).map((e) => e.id)).toEqual(['evt_1']);
});

test('finds the last card, and whether it was a mistake', async () => {
  expect(await lastCard(db)).toBeNull();
  await addEvent(db, one);
  const two = card('evt_2', '2026-12-23T18:05:00.000+07:00', 'hurt');
  await addEvent(db, two);
  expect(await lastCard(db)).toEqual({ event: two, cancelled: false });
  await addEvent(db, cancel('evt_3', 'evt_2', '2026-12-23T18:06:00.000+07:00'));
  expect(await lastCard(db)).toEqual({ event: two, cancelled: true });
  await addEvent(db, cancel('evt_4', 'evt_2', '2026-12-23T18:07:00.000+07:00', false));
  expect(await lastCard(db)).toEqual({ event: two, cancelled: false });
});

test('keeps events when the file is closed and opened again', async () => {
  const folder = mkdtempSync(join(tmpdir(), 'calm-'));
  try {
    const first = openTestDatabase(join(folder, 'test.db'));
    await upgrade(first);
    await addEvent(first, one);
    await first.closeAsync();
    const second = openTestDatabase(join(folder, 'test.db'));
    await upgrade(second);
    expect(await listEvents(second)).toEqual([one]);
    await second.closeAsync();
  } finally {
    rmSync(folder, { recursive: true });
  }
});

test('a failed upgrade keeps the old data and version', async () => {
  await addEvent(db, one);
  await expect(upgrade(db, [...steps, 'CREATE TABLE extra (a TEXT); not sql'])).rejects.toThrow();
  expect((await db.getFirstAsync('PRAGMA user_version')).user_version).toBe(steps.length);
  expect(await db.getFirstAsync("SELECT name FROM sqlite_master WHERE name = 'extra'")).toBeNull();
  expect(await listEvents(db)).toEqual([one]);
});

test('an older app refuses a newer database', async () => {
  await db.execAsync('PRAGMA user_version = 99');
  await expect(upgrade(db)).rejects.toThrow('newer version');
});
