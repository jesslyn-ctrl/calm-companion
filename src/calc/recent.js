import { cardById } from '../cards';
import { helpedLabels, strengths } from '../words';
import { applyCorrections } from './corrections';
import { dayBefore, dayText } from './time';

const lengthWords = (seconds) => (seconds < 60 ? `${seconds} sec` : `${Math.floor(seconds / 60)} min`);

function describe(event) {
  if (event.type === 'card_request') return { label: cardById[event.card].label };
  if (event.type === 'calm_audio') return { label: event.playing ? 'Calm sound started' : 'Calm sound stopped' };
  const helped = event.what_helped.map((id) => helpedLabels[id].toLowerCase()).join(' and ');
  return {
    label: `Episode, ${strengths[event.intensity].toLowerCase()}`,
    extra: [event.duration_sec === undefined ? '' : lengthWords(event.duration_sec), helped && `${helped} helped`].filter(Boolean),
  };
}

// Rows for the Recent screen, grouped by day with the newest first. Mistakes stay in view.
export function recentGroups(events, now) {
  const kept = new Set(applyCorrections(events).map((e) => e.id));
  const today = now.slice(0, 10);
  const groups = [];
  const rows = events.filter((e) => e.type !== 'correction').map((e, i) => ({ e, i, ms: Date.parse(e.timestamp) }));
  rows.sort((a, b) => b.ms - a.ms || a.i - b.i);
  for (const { e } of rows) {
    const day = e.timestamp.slice(0, 10);
    const title = day === today ? 'Today' : day === dayBefore(today) ? 'Yesterday' : dayText(day);
    if (groups.at(-1)?.title !== title) groups.push({ title, rows: [] });
    const cancelled = !kept.has(e.id);
    const { label, extra = [] } = describe(e);
    const time = e.timestamp.slice(11, 16);
    groups.at(-1).rows.push({
      id: e.id, card: e.card ?? null, label, time, cancelled,
      detail: [time, ...(cancelled ? ['marked as a mistake'] : extra)].join(', '),
    });
  }
  return groups;
}
