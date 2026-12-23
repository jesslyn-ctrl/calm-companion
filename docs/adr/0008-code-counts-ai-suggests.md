# 0008. The app counts, AI only suggests

**Status:** Accepted
**Date:** 2026-12-23

## The situation

Language models can miscount and can sound sure about patterns that are not there.

## The decision

AI may suggest a kind of pattern and list the event ids behind it. The app then works out the matching events itself. If the lists differ, the pattern is not shown. Every number and title on screen is written by the app.

## What else was considered

- **Showing the model's text and numbers:** easier, but mistakes would look like facts.
- **Checking only that the ids exist:** not enough, because real ids can still support a wrong claim.

## What follows from it

- Only kinds of patterns that the app can count are possible.
- Most of the report works without AI, so build that part first.
- A wrong reply leads to fewer patterns, not to wrong ones.
