import { createStore } from '../src/store';
import { upgrade } from '../src/db/upgrade';
import { openTestDatabase } from './helpers/sqlite';

let clock;
let count;
const make = (open) => createStore({ open, newId: () => `evt_${++count}`, now: () => new Date(clock), offset: () => 420 });
const openReal = async () => {
  const db = openTestDatabase();
  await upgrade(db);
  return db;
};
beforeEach(() => {
  clock = Date.parse('2026-12-23T11:02:00Z');
  count = 0;
});

test('saves a card with an id and the local time', async () => {
  const store = make(openReal);
  const saved = await store.saveCard('water');
  expect(saved).toEqual({ id: 'evt_1', timestamp: '2026-12-23T18:02:00.000+07:00', source: 'caregiver', type: 'card_request', card: 'water' });
  expect(await store.lastCard()).toEqual({ event: saved, cancelled: false });
});

test('marks a card as a mistake and restores it', async () => {
  const store = make(openReal);
  const { id } = await store.saveCard('water');
  await store.setCancelled(id, true);
  expect((await store.lastCard()).cancelled).toBe(true);
  // Both happen in the same millisecond, and the newest choice must still win.
  await store.setCancelled(id, false);
  expect((await store.lastCard()).cancelled).toBe(false);
  await store.setCancelled(id, true);
  expect((await store.lastCard()).cancelled).toBe(true);
});

test('opens the database once, even for quick taps', async () => {
  const open = jest.fn(openReal);
  const store = make(open);
  await Promise.all([store.lastCard(), store.saveCard('water'), store.saveCard('snack')]);
  expect(open).toHaveBeenCalledTimes(1);
});

test('tries to open again after it failed', async () => {
  const open = jest.fn(openReal).mockRejectedValueOnce(new Error('locked'));
  const store = make(open);
  await expect(store.saveCard('water')).rejects.toThrow('locked');
  await expect(store.saveCard('water')).resolves.toMatchObject({ card: 'water' });
});

test('saves calm sound and episodes, and lists the newest first', async () => {
  const store = make(openReal);
  await store.saveSound(true);
  clock += 1000;
  await store.saveEpisode({ endedAt: clock, durationSec: 252, intensity: 2, helped: ['water'], note: '  ' });
  const events = await store.listRecent();
  expect(events.map((e) => e.type)).toEqual(['episode_resolved', 'calm_audio']);
  expect(events[0]).toEqual({ id: 'evt_2', timestamp: '2026-12-23T18:02:01.000+07:00', source: 'caregiver', type: 'episode_resolved', intensity: 2, duration_sec: 252, what_helped: ['water'] });
});

test('an episode without a length or with a note is saved as it is', async () => {
  const store = make(openReal);
  await store.saveEpisode({ endedAt: clock, durationSec: null, intensity: 1, helped: [], note: ' made up ' });
  const [event] = await store.listRecent();
  expect(event.note).toBe('made up');
  expect(event).not.toHaveProperty('duration_sec');
});

test('recent limits the events but always knows about their mistakes', async () => {
  const store = make(openReal);
  const old = await store.saveCard('water');
  clock += 1000;
  await store.saveCard('snack');
  clock += 1000;
  await store.setCancelled(old.id, true);
  expect((await store.listRecent(1)).filter((e) => e.type !== 'correction')).toHaveLength(1);
  const all = await store.listRecent(2);
  expect(all.some((e) => e.type === 'correction' && e.target === old.id)).toBe(true);
});

test('remembers settings', async () => {
  const store = make(openReal);
  expect(await store.getSetting('book')).toBeNull();
  await store.setSetting('book', { a: 1 });
  await store.setSetting('book', { a: 2 });
  expect(await store.getSetting('book')).toEqual({ a: 2 });
});

test('lists the last days for the summary', async () => {
  const store = make(openReal);
  await store.saveCard('water');
  clock += 8 * 86400000;
  await store.saveCard('snack');
  expect((await store.listDays(7)).map((e) => e.card)).toEqual(['snack']);
  expect((await store.listDays(30)).map((e) => e.card)).toEqual(['water', 'snack']);
});
