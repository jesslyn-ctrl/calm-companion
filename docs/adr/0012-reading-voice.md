# 0012. Read with the phone's own voice, and an AI voice only by choice

**Status:** Proposed
**Date:** 2026-12-23

## The situation

A warm AI voice would feel more like an audiobook. But it must receive the book's sentences, which a caregiver may have edited, and the rules allow only fixed choices to be sent.

## The decision

The phone's own voice is the default and works offline. An AI voice may be added later as a choice, with a clear warning, **only if the owner accepts this exception** to [0005](0005-only-choices-leave.md).

## What else was considered

- **AI voice only:** nicer, but it needs the internet and sends text every time.
- **AI voice for unedited built-in books only:** no private text is sent, and the sound files could even ship inside the app. *This may be the best middle way.*
- **A family member's recording:** not possible without the microphone.

## What follows from it

- Do not show "AI voice" in the app until this is accepted.
- If it is accepted, make the sound once for each book and keep it on the device, so it always sounds the same.
- `AGENTS.md`, [PRIVACY.md](../PRIVACY.md) and `PLAN.md` would need to change first.
