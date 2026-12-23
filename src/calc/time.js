const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const two = (n) => String(n).padStart(2, '0');

// The local clock time with its offset, for example 2026-12-23T18:15:07.250+07:00.
export function localTimestamp(date, offsetMinutes) {
  const local = new Date(date.getTime() + offsetMinutes * 60000).toISOString().slice(0, -1);
  const size = Math.abs(offsetMinutes);
  return `${local}${offsetMinutes < 0 ? '-' : '+'}${two(Math.floor(size / 60))}:${two(size % 60)}`;
}

// Uses the clock time where the event was saved, so it does not move when the phone travels.
export function describeTime(timestamp, now) {
  const time = timestamp.slice(11, 16);
  if (timestamp.slice(0, 10) === now.slice(0, 10)) return time;
  return `${Number(timestamp.slice(8, 10))} ${months[Number(timestamp.slice(5, 7)) - 1]}, ${time}`;
}
