# 01. Cards

**Status:** Built. On a wide tablet, calm mode is not beside the cards yet
**Needs first:** Nothing

## Why

The person hands over a printed card. The caregiver taps the matching button in one second, often while busy with something else.

## What the caregiver sees

- Title "Which card?" and the line "Tap the one they pointed to or handed you."
- Six buttons that look like the printed cards: same colour, picture, words and order.
- Below them, the last card saved and its time, with "That was a mistake".
- A "Start calm mode" button, then the four tabs.

## Rules

- One tap saves. There is no confirmation step.
- A second tap on the **same** card within 1.2 seconds is ignored. A different card is always saved.
- The card itself shows a tick and "Saved" for a moment.
- "Saved" appears only after the database has really saved it.
- Two columns under 600 wide, three from 600. The window's width decides. When the device's text is larger than 1.2 times normal, use one column fewer, so words are not broken.
- The saved and not-saved messages stay in view when the cards scroll.
- Tapping "Hurt" also opens the [pain check](03-pain-check.md).

## Data

Saves `card_request` with the card id. See [Saving events](02-saving-events.md).

## When something goes wrong

- Saving fails: "Not saved, try again" stays until a save works. The card is not shown as saved.
- Very large text: labels wrap and the screen scrolls. No label is cut off.

## Not part of this

- Adding, removing or reordering cards.
- A mode for the person being supported to use the screen.

## Build plan

1. Add `react-native-svg` and `src/symbols.js` from `docs/design/symbols.json`.
2. Add `src/theme.js` with the colours that are not card colours, and change the card colours in `src/cards.js`.
3. Restyle `CardsScreen` and move it to `src/screens/`.
4. Add the four tabs. Show only tabs whose screen exists.
5. After spec 02: connect the buttons, the last-saved line and "That was a mistake".

## Tests

- Every card shows at the five window sizes already tested.
- A double tap saves once. Two different cards quickly save twice.
- A failed save shows the message and never says "saved".
- Each button has its card's name for screen readers, and the picture is hidden from them.

## Try on a real device

- Hold the phone in one hand and tap each card with the thumb.
- Compare the screen with a printed card in daylight and in the evening.
- VoiceOver and TalkBack, the largest text size, and split screen.
