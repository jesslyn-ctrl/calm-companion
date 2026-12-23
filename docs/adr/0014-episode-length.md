# 0014. Take an episode's length from the calm timer

**Status:** Proposed. The current design uses it
**Date:** 2026-12-23

## The situation

The summary compares how long episodes lasted. Asking for a start and an end time in a hard moment is too much.

## The decision

The length is the time between "Start calm mode" and "It has passed". If calm mode was not used, the length is left empty, never guessed.

## What else was considered

- **Ask every time:** complete, but slow, and memory is not exact.
- **Separate start and end buttons:** exact, but one more thing to remember.

## What follows from it

- The length is really "how long calm mode was on", which often starts a little late. Say so in the summary.
- Episodes without a length still count, but not in the length figures.
- A way to add an episode without calm mode must still be designed ([spec 06](../specs/06-episode-tags.md)).
