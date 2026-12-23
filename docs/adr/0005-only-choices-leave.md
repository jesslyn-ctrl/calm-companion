# 0005. Only fixed choices and tags may go to AI

**Status:** Accepted
**Date:** 2026-12-23

## The situation

AI can draft books and look for patterns, but free text can hold names and private details. Removing names automatically misses some.

## The decision

Each request is built from a short list of allowed fields, listed in [PRIVACY.md](../PRIVACY.md). Notes and sounds are never sent. The book maker has no text box for AI.

## What else was considered

- **Removing names from notes before sending:** the first plan. It misses nicknames, places and unusual spellings.
- **Sending everything, with consent:** more helpful answers, but one tap is a weak reason to share someone else's health details.

## What follows from it

- Request builders copy allowed fields into a new object, and tests check that nothing else gets through.
- AI cannot use the helpful details in notes. That is accepted.
- An AI reading voice would need an exception ([0012](0012-reading-voice.md)).
