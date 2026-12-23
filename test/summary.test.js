import { median, summarize, timeOfDay } from '../src/calc/summary';
import { exampleEvents } from '../src/exampleEvents';
import { Event } from '../src/event';

let n = 0;
const base = (timestamp) => ({ id: `evt_${++n}`, timestamp, source: 'caregiver' });
const day = (d, time) => `2026-12-${d}T${time}:00+07:00`;
const episode = (timestamp, intensity, duration_sec, what_helped = []) => ({
  ...base(timestamp), type: 'episode_resolved', intensity, what_helped, ...(duration_sec === undefined ? {} : { duration_sec }),
});
const card = (timestamp, name) => ({ ...base(timestamp), type: 'card_request', card: name });

test.each([
  ['04:59', 'night'], ['05:00', 'morning'], ['11:59', 'morning'], ['12:00', 'midday'],
  ['16:59', 'midday'], ['17:00', 'evening'], ['20:59', 'evening'], ['21:00', 'night'],
])('%s is %s', (time, expected) => expect(timeOfDay(day(10, time), 0)).toBe(expected));

test('an episode belongs to the time it started, on the clock where it was saved', () => {
  expect(timeOfDay(day(10, '17:05'), 600)).toBe('midday');
  expect(timeOfDay('2026-12-10T00:05:00+07:00', 600)).toBe('night');
  expect(timeOfDay('2026-12-10T18:00:00-03:30', 0)).toBe('evening');
});

test('finds the middle value', () => {
  expect(median([])).toBeNull();
  expect(median([5])).toBe(5);
  expect(median([9, 1, 5])).toBe(5);
  expect(median([1, 3, 9, 100])).toBe(6);
});

test('counts from a small set, leaving out mistakes', () => {
  const wrong = card(day(10, '18:00'), 'hurt');
  const events = [
    card(day(10, '09:00'), 'water'), card(day(10, '10:00'), 'water'), card(day(11, '10:00'), 'snack'), wrong,
    { ...base(day(10, '18:01')), type: 'correction', target: wrong.id, cancelled: true },
    episode(day(10, '18:00'), 2, 300, ['water']), episode(day(10, '19:00'), 2, 600, ['water', 'headphones']),
    episode(day(11, '18:30'), 2, undefined, ['water']), episode(day(12, '18:30'), 1, 60, ['snack']), episode(day(12, '09:00'), 2, 900, []),
  ];
  const s = summarize(events);
  expect(s.episodes).toBe(5);
  expect(s.days).toBe(3);
  expect(s.times).toEqual({ morning: 1, midday: 0, evening: 4, night: 0 });
  expect(s.title).toBe('Most were evenings');
  expect(s.cards).toEqual([{ id: 'water', count: 2 }, { id: 'snack', count: 1 }]);
  // Only the most common strength, so the milder episode is not compared.
  expect(s.helped).toEqual({
    intensity: 2, episodes: 4,
    rows: [{ id: 'water', count: 3, middleSec: 450 }, { id: 'headphones', count: 1, middleSec: 600 }],
  });
});

test('claims nothing from fewer than five episodes', () => {
  const s = summarize([episode(day(10, '18:00'), 2, 300, ['water'])]);
  expect(s).toMatchObject({ title: 'Summary', helped: null, episodes: 1 });
});

test('a tie has no headline', () => {
  const times = ['18:00', '18:00', '18:00', '09:00', '09:00', '09:00'];
  expect(summarize(times.map((t) => episode(day(10, t), 2, 60))).title).toBe('Summary');
});

test('exactly half is called half', () => {
  const times = ['18:00', '18:00', '18:00', '09:00', '09:00', '13:00'];
  expect(summarize(times.map((t) => episode(day(10, t), 2, 60))).title).toBe('Half were evenings');
});

test('the example is made of valid events and matches the design', () => {
  for (const event of exampleEvents) expect(Event.safeParse(event).success).toBe(true);
  expect(summarize(exampleEvents)).toMatchObject({ title: 'Half were evenings', episodes: 18, days: 11, times: { morning: 3, midday: 4, evening: 9, night: 2 } });
});
