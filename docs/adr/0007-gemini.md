# 0007. Use Gemini as the AI provider

**Status:** Proposed
**Date:** 2026-12-23

## The situation

The owner wants to use a Gemini model later, because one provider could cover text, voice and pictures.

## The decision

Plan for Gemini behind the AI service, with the provider's name appearing only there. Start with text only.

## What else was considered

- **Another provider:** possible at any time, because the app knows only our own request and reply formats.

## What follows from it

- **Check these before accepting, in the provider's current documents:** which model to use, the price, whether data may be used to improve products (this can differ between free and paid use), how long data is kept and where, and whether the rules allow health-related use and content for a possibly young reader.
- Compare 50 book drafts by hand before turning it on.
- Models are retired over time, so keep the model's name in the service's settings.
