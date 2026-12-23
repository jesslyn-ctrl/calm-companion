# 12. Read a book aloud

**Status:** Designed. The prototype uses the browser's voice
**Needs first:** 11

## Why

Hearing the book while holding it gives an audiobook feeling, and the voice says the same words in the same way every time.

## What the caregiver sees

- "Listen" in the book preview, once the pages are checked.
- A big play button, the page's picture and sentence, and previous and next.
- Words light up as they are read, if the voice supports it.
- After each page, a soft note, then time to turn the paper page.
- Settings: speed (Slow, Medium, Normal), time to turn the page (2 seconds, 4 seconds, "I tap Next") and voice.

## Rules

- It never starts by itself.
- It reads the front cover and the pages, then stops. It does not repeat.
- It starts with Slow and 4 seconds.
- Leaving the screen stops the voice at once.
- Starting it stops calm sound, and the other way round.
- Voice: "This phone" is the default. "AI voice" appears only if [ADR 0012](../adr/0012-reading-voice.md) is accepted.

## Data

Saves only the settings. Listening is not an event.

## When something goes wrong

- No voice for the language: say so, and move through the pages silently.
- A call interrupts: pause on this page, and wait for a tap.
- The voice gives no word timing: do not light up words. Never guess.

## Not part of this

- Recording a family member's voice. It would need the microphone, which the app never uses.
- Reading any other text.

## Build plan

1. Add `expo-speech` in `src/ports/speech.js`. Check its installed types for word timing and for pause on Android.
2. Write the page steps as a plain state machine: reading, turning, waiting, finished.
3. Build the screen, then the settings.

## Tests

- Reads the cover and 10 pages in order, once.
- "I tap Next" waits.
- Leaving during a page or a pause never starts the next page.
- A late message from an old page is ignored.
- It works when no voice is available.

## Try on a real device

- Listen through a phone, a tablet and a Bluetooth speaker.
- Is Slow slow enough, and is 4 seconds enough to turn a page?
- Lock the phone while it is reading.
- VoiceOver and TalkBack must not talk over the book.
