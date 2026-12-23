# 0009. Draw book pictures from a fixed set

**Status:** Proposed. The current design uses it
**Date:** 2026-12-23

## The situation

The same person, chair or car should look the same on every page and in every book. AI pictures often change small details.

## The decision

Draw every picture from shapes in the app. AI may choose a picture from the set, but not make one.

## What else was considered

- **Pictures made by AI:** any scene is possible, but they change from page to page, can be wrong or unsettling, and need the internet.
- **Photos from the family:** the most familiar, but private, and more work. Worth thinking about later, on the device only.
- **A ready-made symbol library:** many pictures, but check the licence and whether they match the cards.

## What follows from it

- Books work offline and print sharply.
- Events that need a new picture must wait until it is drawn.
- Try AI pictures again only if the fixed set is clearly not enough.
