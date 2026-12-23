# 04. Recent and corrections

**Status:** Started. Corrections and "That was a mistake" work. The Recent screen is not built
**Needs first:** 02

## Why

Tapping the wrong card happens. Fixing it must be easy, and must not quietly change history.

## What the caregiver sees

- The newest events first, each with its picture, name and time, grouped by day.
- A "Mistake" button on each. A cancelled event stays, crossed out, with "marked as a mistake" and a "Restore" button.
- If the sound listener is used, a row at the top: "Heard at home, 2 to check".

## Rules

- Cancelling adds a `correction` event. Nothing is erased.
- A cancelled event is left out of every count, the weekly report and anything sent to AI.
- A cancelled event is still included in an export.
- Only caregiver events are listed here. Sounds from the laptop have [their own screen](16-heard-at-home.md).
- Load 50 at a time.

## Data

New event type `correction`: `target` and `cancelled`. The newest one for a target wins. See [ARCHITECTURE.md](../ARCHITECTURE.md#events).

## When something goes wrong

- The correction fails to save: the row does not change, and "Not saved, try again" appears.
- A correction points to an event that is not here (after an import): keep it and ignore it until the event arrives.

## Not part of this

- Changing an event's time, strength or note. Cancel it and add a new one.
- Search.

## Build plan

1. Add `correction` to `src/event.js`, with tests.
2. Write `applyCorrections(events)` in `src/calc/`.
3. Build the screen, then connect "That was a mistake" on Cards.

## Tests

- Cancel, restore, then cancel again gives cancelled.
- Two corrections at the same time give the same answer on every device.
- Every calculation ignores cancelled events.
- The button's label names the event, for example "Mark as a mistake: Water, 18:02".

## Try on a real device

- Scroll through several hundred demo events.
- VoiceOver and TalkBack: is a crossed-out event read as a mistake?
