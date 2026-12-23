# 0002. Keep events on the device and only add to them

**Status:** Accepted
**Date:** 2026-12-23

## The situation

The events describe a person's health and hard moments. Summaries are only useful if the history can be trusted.

## The decision

Save events in SQLite on each device. Events are never changed or removed one by one. A mistake is fixed by adding a `correction`, and an answer about a sound by adding a `sound_review`. "Delete everything" removes the whole file.

## What else was considered

- **A cloud database:** easy sharing, but it needs accounts, and private data would leave the home.
- **Editing events directly:** simpler, but two devices could disagree, and mistakes would be hidden.

## What follows from it

- It works without internet.
- Two devices can be combined by adding what is missing.
- Every calculation must apply corrections first.
- A lost phone means lost records, unless there is an export or a backup.
