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

// The calm timer: 04:12, or 1:02:05 after an hour.
export function clockText(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const rest = `${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
  return s < 3600 ? rest : `${Math.floor(s / 3600)}:${rest}`;
}

export function lengthText(seconds) {
  const minutes = Math.floor(seconds / 60);
  if (minutes >= 60) return `${Math.floor(minutes / 60)} h${minutes % 60 ? ` ${minutes % 60} min` : ''}`;
  if (minutes === 0) return `${seconds} sec`;
  return `${minutes} min${seconds % 60 ? ` ${seconds % 60} sec` : ''}`;
}

// The calendar day before, for example 2026-12-23 for 2026-12-24.
export const dayBefore = (day) => new Date(Date.parse(`${day}T00:00:00Z`) - 86400000).toISOString().slice(0, 10);
export const dayText = (day) => `${Number(day.slice(8, 10))} ${months[Number(day.slice(5, 7)) - 1]}`;
