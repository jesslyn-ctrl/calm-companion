# 15. Sound listener

**Status:** Not started. Optional and last
**Needs first:** 07 in daily use for some weeks

## Why

Nobody writes down what the house sounded like before an episode. A laptop can notice sounds, without keeping any audio.

## What the caregiver sees

- On the laptop: a small window with a clear "Listening" or "Stopped", and a large "Stop" button.
- "Save for the phone" makes a file to import.
- On the phone: see [Heard at home](16-heard-at-home.md).

## Rules

- A separate Python program on a laptop. The phone app never listens ([ADR 0004](../adr/0004-no-microphone-in-the-app.md)).
- Audio stays in memory for a few seconds and is overwritten. **No audio file is ever written**, not even for finding bugs.
- It recognises sounds, not words, speakers, feelings or causes.
- It never starts by itself when the laptop starts.
- Everyone at home knows about it and can stop it.
- Loudness is relative to the microphone's maximum (dBFS), not a real sound level.

## Data

Makes `distress_sound` events, already defined in `src/event.js`, and the same file format as [export](09-export-import-delete.md).

| Step | Starting value, to be tuned at home |
|---|---|
| Input | 16 kHz, one channel, as the YAMNet model expects |
| Distress sounds | Screaming, crying |
| Loud noise | Much louder than the usual level of the last 10 minutes |
| One event | Sounds less than 10 seconds apart are joined |
| Just before | Up to 3 other sounds from the 3 minutes before, such as a blender, door, TV or talking |

For "just before", only the **names** of sounds and their times are kept in memory, not the audio.

## When something goes wrong

- The microphone is missing or taken: show "Stopped", never "Listening".
- The laptop sleeps: note the gap, so silence is not mistaken for calm.
- It hears the calm sound or the book: calm sound is marked if known, and the caregiver can answer "No".

## Not part of this

- Running on a phone.
- Sending sounds or events over the internet.
- Alerts. It misses things, so nobody should rely on it for safety.

## Build plan

1. Decide whether Summary already tells you enough. If so, stop here.
2. Write the joining and "just before" logic as plain functions, tested with lists of labels and times.
3. Add the model, and test with public sample clips kept **outside** the repository.
4. Add the window and the file.
5. Try it for a week and count how often it is right.

## Tests

- No audio file exists after a full run, including after a crash.
- Joining, "just before" and limits, with made-up labels and times.
- Every event passes `src/event.js`.
- Stop really closes the microphone.

## Try on a real device

- Run it for a day: is it still correct, and is the laptop cool and quiet?
- Compare it with a handwritten list for a few evenings. Write down what it missed and what it got wrong.

## Still to decide

- Where the program lives: `listener/` in this repository, or its own.
- How the file reaches the phone ([ADR 0013](../adr/0013-listener-to-phone.md)).
- Which licence the test clips have. Do not commit them.
