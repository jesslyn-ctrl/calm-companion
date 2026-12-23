import { applyCorrections } from './corrections';

export const enoughEpisodes = 5;
const headline = { morning: 'mornings', midday: 'around midday', evening: 'evenings', night: 'at night' };

// The time of day an episode started, on the clock where it was saved.
export function timeOfDay(timestamp, durationSec = 0) {
  const minutes = Number(timestamp.slice(11, 13)) * 60 + Number(timestamp.slice(14, 16)) - durationSec / 60;
  const hour = Math.floor((((minutes % 1440) + 1440) % 1440) / 60);
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'midday';
  return hour >= 17 && hour < 21 ? 'evening' : 'night';
}

export function median(values) {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

function titleFor(times, total) {
  const [name, count] = Object.entries(times).sort((a, b) => b[1] - a[1])[0];
  const shared = Object.values(times).filter((n) => n === count).length > 1;
  if (total < enoughEpisodes || shared || count * 2 < total) return 'Summary';
  return `${count * 2 === total ? 'Half' : 'Most'} were ${headline[name]}`;
}

// Compares only episodes of the most common strength. Quick fixes may be used for milder ones.
function compareHelp(episodes) {
  if (episodes.length < enoughEpisodes) return null;
  const count = (n) => episodes.filter((e) => e.intensity === n).length;
  const intensity = [3, 2, 1].reduce((best, n) => (count(n) > count(best) ? n : best));
  const same = episodes.filter((e) => e.intensity === intensity);
  const rows = [...new Set(same.flatMap((e) => e.what_helped))].map((id) => {
    const used = same.filter((e) => e.what_helped.includes(id));
    return { id, count: used.length, middleSec: median(used.map((e) => e.duration_sec).filter((s) => s !== undefined)) };
  });
  return { intensity, episodes: same.length, rows: rows.sort((a, b) => b.count - a.count) };
}

export function summarize(all) {
  const events = applyCorrections(all);
  const episodes = events.filter((e) => e.type === 'episode_resolved');
  const times = { morning: 0, midday: 0, evening: 0, night: 0 };
  for (const e of episodes) times[timeOfDay(e.timestamp, e.duration_sec)] += 1;
  const counts = {};
  for (const e of events) if (e.type === 'card_request') counts[e.card] = (counts[e.card] ?? 0) + 1;
  return {
    title: titleFor(times, episodes.length),
    episodes: episodes.length,
    days: new Set(episodes.map((e) => e.timestamp.slice(0, 10))).size,
    times,
    cards: Object.entries(counts).map(([id, count]) => ({ id, count })).sort((a, b) => b.count - a.count),
    helped: compareHelp(episodes),
  };
}
