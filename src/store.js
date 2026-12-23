import { localTimestamp } from './calc/time';
import { addEvent, correctionsOf, lastCard, listEvents, listRecent } from './db/events';
import { getSetting, setSetting } from './db/settings';

// What the screens may do with saved events. The database opens on first use.
export function createStore({ open, newId, now = () => new Date(), offset = (date) => -date.getTimezoneOffset() }) {
  let opening;
  const database = () => {
    opening ??= open().catch((error) => {
      opening = undefined; // The next use tries again.
      throw error;
    });
    return opening;
  };
  const base = (date) => ({ id: newId(), timestamp: localTimestamp(date, offset(date)), source: 'caregiver' });

  return {
    now: () => localTimestamp(now(), offset(now())),
    lastCard: async () => lastCard(await database()),
    async saveCard(card) {
      const event = { ...base(now()), type: 'card_request', card }; // The time of the tap, not of the save.
      return addEvent(await database(), event);
    },
    async saveSound(playing) {
      const event = { ...base(now()), type: 'calm_audio', playing };
      return addEvent(await database(), event);
    },
    async saveEpisode({ endedAt, durationSec, intensity, helped, note }) {
      const event = { ...base(new Date(endedAt)), type: 'episode_resolved', intensity, what_helped: helped };
      if (durationSec !== null) event.duration_sec = durationSec;
      if (note.trim()) event.note = note.trim();
      return addEvent(await database(), event);
    },
    listRecent: async (limit) => listRecent(await database(), limit),
    listDays: async (days) => listEvents(await database(), { from: now().getTime() - days * 86400000 }),
    getSetting: async (key) => getSetting(await database(), key),
    setSetting: async (key, value) => setSetting(await database(), key, value),
    async setCancelled(target, cancelled) {
      const db = await database();
      // The newest choice must win, even within one millisecond or after the clock moved back.
      const earlier = (await correctionsOf(db, target)).map((e) => Date.parse(e.timestamp) + 1);
      const date = new Date(Math.max(now().getTime(), ...earlier));
      return addEvent(db, { ...base(date), type: 'correction', target, cancelled });
    },
  };
}
