# 10. Printed cards

**Status:** Designed. The A4 sheet is in the design canvas
**Needs first:** 01

## Why

The printed cards are what the person actually uses. The app is only a mirror of them.

## What the caregiver sees

- In Settings: "Print the cards".
- One A4 sheet, sideways, with six cards and dashed lines to cut along.
- Short advice: laminate them, keep them in the same place, and introduce them in calm moments.

## Rules

- Colours, pictures, words and order come from `src/cards.js` and `src/symbols.js`, so paper and screen always match.
- Nothing important is closer than 10 mm to the edge.
- If the look of the cards ever changes, warn that the paper cards must be replaced too.

## Data

Saves nothing.

## When something goes wrong

- No printer: offer to save or share the PDF.
- A black-and-white printer: pictures and words must still be clear.

## Not part of this

- Letter paper, for now.
- Making new cards.

## Build plan

1. Write `cardsPage(cards)` as a plain function that returns the page.
2. Add `expo-print` in `src/ports/print.js`.
3. Add the button and the advice.

## Tests

- The page has all six cards in order, with their colours.
- Text is escaped before it goes into the page.

## Try on a real device

- Print on a real printer from an iPhone and an Android phone. Check the size and colours.
- Cut and laminate one set, then compare it with the screen.

## Still to decide

- `expo-print` turns HTML into a printed page. `AGENTS.md` forbids web views in the app. *Suggested: allow HTML only for making the printed page, never for a screen.* Story books already print this way.
