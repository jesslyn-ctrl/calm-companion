import { applyCorrections } from '../src/calc/corrections';

const at = (time) => `2026-12-23T${time}:00+07:00`;
const card = (id, time = '18:00') => ({ id, timestamp: at(time), source: 'caregiver', type: 'card_request', card: 'water' });
const fix = (id, target, cancelled, time) => ({ id, timestamp: at(time), source: 'caregiver', type: 'correction', target, cancelled });
const ids = (events) => applyCorrections(events).map((e) => e.id);

test('leaves out a cancelled event and the corrections themselves', () => {
  expect(ids([card('evt_a'), card('evt_b'), fix('evt_1', 'evt_a', true, '18:01')])).toEqual(['evt_b']);
});

test('the newest correction wins, whatever order they arrive in', () => {
  const events = [card('evt_a'), fix('evt_1', 'evt_a', true, '18:01'), fix('evt_2', 'evt_a', false, '18:02')];
  expect(ids(events)).toEqual(['evt_a']);
  expect(ids([...events].reverse())).toEqual(['evt_a']);
  expect(ids([...events, fix('evt_3', 'evt_a', true, '18:03')])).toEqual([]);
});

test('at the same time, the larger id wins on every device', () => {
  const a = fix('evt_1', 'evt_a', true, '18:01');
  const b = fix('evt_2', 'evt_a', false, '18:01');
  expect(ids([card('evt_a'), a, b])).toEqual(['evt_a']);
  expect(ids([card('evt_a'), b, a])).toEqual(['evt_a']);
});

test('compares moments, not text, when the offsets differ', () => {
  const early = { ...fix('evt_1', 'evt_a', true, '18:01'), timestamp: '2026-12-23T18:01:00+07:00' };
  const late = { ...fix('evt_2', 'evt_a', false, '18:01'), timestamp: '2026-12-23T12:30:00+01:00' };
  expect(ids([card('evt_a'), late, early])).toEqual(['evt_a']);
});

test('ignores a correction whose event is not here', () => {
  expect(ids([card('evt_a'), fix('evt_1', 'evt_missing', true, '18:01')])).toEqual(['evt_a']);
});
