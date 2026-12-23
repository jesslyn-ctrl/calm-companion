# 05. Calm mode

**Status:** Built. Not tried on a device yet
**Needs first:** 02

## Why

Soft, steady noise and a visible timer help the caregiver stay calm and know how long it has been.

## What the caregiver sees

- "Start calm mode" on the Cards screen.
- A plain pale screen with a very large timer, "since 18:11", volume, "Stop the sound" and "It has passed".
- Going back to Cards keeps it running. The button there shows the time.
- On a wide tablet it sits beside the cards.

## Rules

- A caregiver starts it. It **never** plays sound by itself, including after the app restarts.
- Starting, stopping and playing again are all saved.
- The timer is "now minus the start", so it stays right in the background.
- The sound comes from a file in the app and loops without a click.
- It uses the device's current output, such as a Bluetooth speaker.
- It starts at a low volume and never raises it by itself.
- Reading a book aloud and calm sound never play together. Starting one stops the other.

## Data

`calm_audio` with `playing`. The start time is kept in `settings` until the episode ends.

## How it is built

- `src/calm.js` holds calm mode for the whole app. `src/ports/sound.js` plays the file.
- `scripts/make-sounds.mjs` makes `assets/calm.wav` and `assets/page.wav`. They are not recordings.
- **Known limit:** on Android the system may stop the sound after about 3 minutes with the screen locked or another app open. Fixing it needs lock screen controls, which must be tried in an installed app.

## When something goes wrong

- The sound cannot play: the timer still runs, and the screen says the sound is not playing.
- A phone call or another app interrupts it: show "Sound is off" and wait for a tap.
- The Bluetooth speaker disconnects: stop, so it does not suddenly play from the phone.
- The app was closed: ask "Still going?" or "It has passed".

## Not part of this

- Choosing or importing other sounds.
- Starting from detected distress.
- Measuring how loud the room is.

## Build plan

1. Write a script that makes the noise file with matching ends. Commit the script and the file.
2. Add an exception for that one file to `.gitignore`, which ignores audio.
3. Read the types in `node_modules/expo-audio/build` for background, silent-mode and interruption settings.
4. Add `src/ports/audio.js`, then the screen, then recovery after a restart.

## Tests

- The timer is right after 10 minutes in the background, using a pretend clock.
- Restarting the app never calls play.
- Each start and stop saves one event.
- If the sound fails, the timer still works.

## Try on a real device

- Listen for a click where the loop joins, for 10 minutes, on a speaker.
- Lock the phone, take a call, disconnect Bluetooth, and switch on silent mode.
- Expo Go may not behave like the installed app in the background. Check both.

## Still to decide

- A dimmer version for dark rooms.
- Whether the screen should stay on during calm mode. *Suggested: no, to save battery.*
