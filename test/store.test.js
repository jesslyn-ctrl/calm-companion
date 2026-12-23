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
