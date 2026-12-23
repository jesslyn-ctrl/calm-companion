# 02. Saving events

**Status:** Built. Not tried on a device yet
**Needs first:** Nothing

## Why

Every other feature reads what is saved here. Losing or changing an event would make the summaries wrong.

## What the caregiver sees

- Nothing directly. Other screens show "Saved" or "Not saved, try again".

## Rules

- Works with no internet.
- Events are only added, never changed or removed ([ADR 0002](../adr/0002-events-on-the-device.md)).
- Check every event with `src/event.js` before saving.
- Ids are `evt_` followed by a random UUID from `expo-crypto`.
- Keep the time zone offset of the moment and place where it was saved.

## Data

The `events` and `settings` tables, triggers and upgrade steps in [ARCHITECTURE.md](../ARCHITECTURE.md#database).

## When something goes wrong

- The event is not valid: refuse it, and treat it as a bug in the app.
- The database cannot be opened: say so and offer to try again. Never create an empty one over it.
- An upgrade fails: roll back and keep the old data.
- Storage is full: "Not saved", with the reason.

## Not part of this

- Editing events.
- Syncing.
- Encrypting the database separately from the device's own protection.

## Build plan

1. Write `localTimestamp(date, offsetMinutes)` as a plain function.
2. Add `src/db/open.js` with the numbered upgrade steps and triggers.
3. Add `src/db/events.js`: `addEvent`, `listEvents({ from, to })`, `lastEvent`.
4. Add `src/db/settings.js`. The table exists; the code comes with calm mode, which uses it first.
5. Connect the Cards screen.

## Tests

- The timestamp is right for +07:00, -03:30 and +05:45, and across a clock change.
- An invalid event is refused before any SQL runs.
- `UPDATE` and `DELETE` on `events` fail.
- A failed save reaches the caller as an error.
- Upgrading from each older version keeps every event.

## Try on a real device

- Save in flight mode, close the app fully, and open it again.
- Install a new version over an old one that has events.
