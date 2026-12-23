# 06. Episode tags

**Status:** Built. Not tried on a device yet
**Needs first:** 05

## Why

A few taps after an episode are what make the summary and report possible. It has to take under 30 seconds.

## What the caregiver sees

- Opens after "It has passed", with the title "How was it?" and how long it lasted.
- How strong: 1 Uneasy, 2 Loud or agitated, 3 Screaming.
- What helped: Quiet room, Water, Snack, Headphones, Waited it out, Something else. More than one can be chosen.
- An optional note, with "Stays on this device. Never sent to AI."
- "Save", or "Choose 1, 2 or 3 to save" until a strength is chosen.

## Rules

- Only the strength is required.
- "What helped" may be empty.
- The length comes from the calm timer ([ADR 0014](../adr/0014-episode-length.md)).
- Notes are at most 280 characters.
- "Don't save this" throws an accidental calm mode away.
- If another episode ends first, the older one is saved if its strength was chosen, and dropped if not.
- Leaving without saving keeps the choices, so they can be finished later.

## Data

`episode_resolved`: `intensity`, `duration_sec`, `what_helped`, `note`. `timestamp` is when it ended.

## When something goes wrong

- Saving fails: keep everything on screen.
- The timer ran for hours because nobody stopped it: ask for the length if it is over 3 hours.

## Not part of this

- Guessing the trigger.
- Voice notes: the app never uses the microphone.

## Build plan

1. Write `episodeFrom(start, end, choices)` in `src/calc/`.
2. Build the screen and keep unfinished choices in `settings`.
3. Connect it to calm mode.

## Tests

- Cannot save without a strength.
- The length and end time are exact.
- A note of 281 characters is refused.
- Choices survive a restart.

## Try on a real device

- Fill it in with one hand on a small phone, with the keyboard open.
- Time it: it should take under 30 seconds.

## Still to decide

- How to add an episode when calm mode was not used. *Suggested: an "Add an episode" button in Recent, with a rough length that can be left empty.* This is not designed yet, and without it the counts will miss episodes.
