# 0010. Pastel colours and solid picture-card symbols

**Status:** Accepted
**Date:** 2026-12-23

## The situation

The first screen was plain, strong blocks of colour with no pictures. The owner asked for something softer that does not look machine-made.

## The decision

Pastel backgrounds with solid pictures and words in a deep shade of the same colour, small corners, and no glows or gradients. The details are in [VISUAL_DESIGN.md](../VISUAL_DESIGN.md).

## What else was considered

- **The stronger colours:** easier to tell apart from far away, but harsher.
- **Thin outline icons:** lighter, but harder to recognise and less like picture cards.

## What follows from it

- Pastels are closer to each other than strong colours, so the picture and the word must always be there.
- `src/cards.js` must change, and any cards already printed must be replaced at the same time.
- Calm mode is brighter than before. A dimmer version is still to be designed.
