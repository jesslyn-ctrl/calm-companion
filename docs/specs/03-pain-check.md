# 03. Pain check

**Status:** Built. Not tried on a device yet
**Needs first:** 01 and 02

## Why

Pain or illness can look like distress, and the person may not be able to say so. It must be considered before noise or other triggers.

## What the caregiver sees

- After "Hurt / Uncomfortable" is tapped, a pink sheet covers most of the screen.
- Title "Check for pain or illness first".
- A line saying the tap is saved, and to look for something physical before noise or other triggers.
- A line saying the app cannot tell what is wrong, and to call a doctor or the local emergency number if worried.
- One button: "OK, I'll check".

## Rules

- The event is saved **before** the sheet opens, so closing the app loses nothing.
- It opens every time. There is no "do not show again".
- It gives no diagnosis, no list of illnesses and no treatment.
- It never blocks an emergency: one tap closes it, and so does the Android back button.

## Data

No new event. The tap itself is a `card_request` with `card: "hurt"`.

## When something goes wrong

- Saving failed: show the sheet anyway, but with "Not saved, try again" in place of "is saved".

## Not part of this

- Symptom checklists or pain scales.
- Calling anyone from the app.

## Build plan

1. Add the sheet as its own component.
2. Open it from the Cards screen after the save finishes or fails.

## Tests

- Opens for "Hurt" and for no other card.
- Says "saved" only if it was.
- Screen reader focus moves into the sheet, and back to the Hurt button when it closes.

## Try on a real device

- Read it at the largest text size: it must scroll, with the button reachable.
- Ask someone who has not seen it whether it is clear in a stressful moment.

## Still to decide

- Should a health professional review the wording before others use the app? *Suggested: yes.*
