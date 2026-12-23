import { clockText, describeTime, lengthText, localTimestamp } from '../src/calc/time';

const date = new Date('2026-12-23T11:15:07.250Z');

test.each([
  [420, '2026-12-23T18:15:07.250+07:00'],
  [-210, '2026-12-23T07:45:07.250-03:30'],
  [345, '2026-12-23T17:00:07.250+05:45'],
  [0, '2026-12-23T11:15:07.250+00:00'],
  [840, '2026-12-24T01:15:07.250+14:00'],
])('writes the local time at offset %i', (offset, expected) => {
  expect(localTimestamp(date, offset)).toBe(expected);
  expect(new Date(expected).getTime()).toBe(date.getTime());
});

test('keeps the right moment on both sides of a clock change', () => {
  // The clocks go back one hour, so 02:30 happens twice.
  expect(localTimestamp(new Date('2026-10-25T00:30:00Z'), 120)).toBe('2026-10-25T02:30:00.000+02:00');
  expect(localTimestamp(new Date('2026-10-25T01:30:00Z'), 60)).toBe('2026-10-25T02:30:00.000+01:00');
});

test('shows only the time for today, and the day for anything older', () => {
  const now = '2026-12-23T20:00:00.000+07:00';
  expect(describeTime('2026-12-23T18:02:00.000+07:00', now)).toBe('18:02');
  expect(describeTime('2026-12-22T18:02:00.000+07:00', now)).toBe('22 Dec, 18:02');
});

test('writes the calm timer', () => {
  expect(clockText(0)).toBe('00:00');
  expect(clockText(252)).toBe('04:12');
  expect(clockText(3725)).toBe('1:02:05');
  expect(clockText(-3)).toBe('00:00');
});

test('writes a length in words', () => {
  expect(lengthText(40)).toBe('40 sec');
  expect(lengthText(252)).toBe('4 min 12 sec');
  expect(lengthText(300)).toBe('5 min');
  expect(lengthText(3725)).toBe('1 h 2 min');
});
