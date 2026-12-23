import { recentGroups } from '../src/calc/recent';

const now = '2026-12-24T20:00:00.000+07:00';
const make = (id, timestamp, rest) => ({ id, timestamp: `2026-12-${timestamp}:00.000+07:00`, source: 'caregiver', ...rest });

test('groups by day, newest first, and keeps mistakes in view', () => {
  const groups = recentGroups([
    make('evt_a', '22T09:00', { type: 'card_request', card: 'water' }),
    make('evt_b', '23T09:00', { type: 'card_request', card: 'hurt' }),
    make('evt_c', '24T17:31', { type: 'episode_resolved', intensity: 2, duration_sec: 372, what_helped: ['quiet_room', 'water'], note: 'made up' }),
    make('evt_d', '24T18:02', { type: 'calm_audio', playing: false }),
    make('evt_e', '24T18:03', { type: 'correction', target: 'evt_b', cancelled: true }),
  ], now);
  expect(groups.map((g) => g.title)).toEqual(['Today', 'Yesterday', '22 Dec']);
  expect(groups[0].rows).toEqual([
    { id: 'evt_d', card: null, label: 'Calm sound stopped', time: '18:02', detail: '18:02', cancelled: false },
    { id: 'evt_c', card: null, label: 'Episode, loud or agitated', time: '17:31', detail: '17:31, 6 min, quiet room and water helped', cancelled: false },
  ]);
  expect(groups[1].rows).toEqual([{ id: 'evt_b', card: 'hurt', label: 'Hurt / Uncomfortable', time: '09:00', detail: '09:00, marked as a mistake', cancelled: true }]);
});

test('an episode without a length or help says only what is known', () => {
  const [group] = recentGroups([make('evt_a', '24T09:00', { type: 'episode_resolved', intensity: 1, what_helped: [] })], now);
  expect(group.rows[0].detail).toBe('09:00');
});

test('is empty without events', () => expect(recentGroups([], now)).toEqual([]));
