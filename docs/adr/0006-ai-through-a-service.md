# 0006. Reach AI only through a small service

**Status:** Accepted. Where it runs is still open
**Date:** 2026-12-23

## The situation

Anyone who has an app can read a key inside it.

## The decision

The app never holds an API key. A very small service holds it, accepts only the allowed requests, limits use and stores nothing. **It may be built only after the owner approves it**, because `AGENTS.md` says not to add a server.

## What else was considered

- **A key inside the app:** not safe.
- **Each caregiver enters their own key:** no service needed, but hard to explain and easy to leak.
- **A model on the phone:** the most private. Quality and support differ between devices, so it is worth checking again later.
- **No AI:** fully possible. Books and counts work without it.

## What follows from it

- There is something to run, pay for and keep safe.
- Every AI feature needs a version without AI.
- Keep it in its own folder or repository, away from the app.
