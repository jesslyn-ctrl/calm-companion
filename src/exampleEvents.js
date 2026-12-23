// Made-up events, shown only when someone asks to see an example. They are never saved.
// [start, minutes, strength, what helped]
const episodes = [
  ['2026-11-24T08:05', 3, 1, ['wait_it_out']],
  ['2026-11-24T18:10', 5, 2, ['quiet_room', 'water']],
  ['2026-11-26T19:20', 18, 3, ['quiet_room']],
  ['2026-11-29T12:40', 6, 2, ['quiet_room']],
  ['2026-11-29T18:45', 6, 2, ['quiet_room', 'headphones']],
  ['2026-12-01T17:50', 3, 1, ['wait_it_out']],
  ['2026-12-01T23:10', 8, 2, ['quiet_room', 'headphones']],
  ['2026-12-04T13:05', 3, 1, ['wait_it_out']],
  ['2026-12-04T18:25', 7, 2, ['quiet_room']],
  ['2026-12-06T07:50', 3, 1, ['wait_it_out']],
  ['2026-12-06T19:05', 18, 3, ['quiet_room']],
  ['2026-12-09T12:15', 10, 2, ['headphones']],
  ['2026-12-09T18:00', 12, 2, ['headphones', 'water']],
  ['2026-12-12T20:10', 3, 1, ['wait_it_out']],
  ['2026-12-15T08:20', 18, 3, ['quiet_room']],
  ['2026-12-15T18:35', 14, 2, ['water']],
  ['2026-12-18T12:50', 3, 1, ['wait_it_out']],
  ['2026-12-21T22:40', 3, 1, ['wait_it_out']],
];
const cardCounts = { break: 9, water: 14, snack: 11, too_loud: 12, hurt: 3, help: 7 };

const day = 86400000;
const first = Date.parse('2026-11-24T10:00:00Z');
const base = (id, ms) => ({ id: `evt_example-${id}`, timestamp: new Date(ms).toISOString(), source: 'caregiver' });

export const exampleEvents = [
  ...episodes.map(([start, minutes, intensity, helped], i) => ({
    ...base(`episode-${i}`, Date.parse(`${start}:00Z`) + minutes * 60000),
    type: 'episode_resolved', intensity, duration_sec: minutes * 60, what_helped: helped,
  })),
  ...Object.entries(cardCounts).flatMap(([card, count]) => Array.from({ length: count }, (_, i) => ({
    ...base(`${card.replace('_', '-')}-${i}`, first + i * 2 * day), type: 'card_request', card,
  }))),
];
