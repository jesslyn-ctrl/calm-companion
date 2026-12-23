# 16. Heard at home

**Status:** Designed
**Needs first:** 04, 09 and 15

## Why

The listener makes mistakes. A person must confirm a sound before it counts.

## What the caregiver sees

- Opened from Recent: "Heard at home, 2 to check".
- Each sound: what it was, how long and when, such as "Crying, 40 seconds. Today, 17:29".
- "Just before", with each sound as a button. Tap one to cross out what is wrong.
- "Yes, right", "No, wrong" or "Not sure". "Change" is always possible.
- A line saying it only recognises sounds, and cannot tell feelings or why something happened.

## Rules

- Only "Yes" counts, with only the "just before" sounds that were kept.
- "No", "Not sure" and unanswered are never counted.
- Sounds are always shown apart from what caregivers saved.
- They are not sent to AI.
- A sound is not an episode. Confirming one does not create an episode.
- In the weekly report, a sound belongs to an episode if it was confirmed and started in the 30 minutes before it, or during it.

## Data

New event type `sound_review`: `target`, `verdict` and `kept_before`. The newest one for a target wins.

## When something goes wrong

- The answer fails to save: keep the question open and say so.
- A file from the laptop is refused: use the messages from [import](09-export-import-delete.md).
- Many sounds at once: show the newest 20, with "Show more".

## Not part of this

- Playing back the sound. There is no audio to play.
- Turning the listener on or off from the phone.

## Build plan

1. Add `sound_review` to `src/event.js`, with tests.
2. Write `confirmedSounds(events)` and `soundsBefore(episode, sounds)`.
3. Build the screen, and the row in Recent.
4. Add the box to the weekly report.

## Tests

- Each answer, and changing it, gives the right count.
- A sound crossed out from "just before" is not counted.
- Edges: exactly 30 minutes before, and during the episode.
- A review that arrives before its sound is kept and used later.
- No sound appears in an AI request.

## Try on a real device

- Answer ten sounds in a row with one hand.
- VoiceOver and TalkBack: is a crossed-out sound clear?
