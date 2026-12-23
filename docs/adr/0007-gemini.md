# 0007. Use Gemini as the AI provider

**Status:** Proposed
**Date:** 2026-12-23

## The situation

The owner wants to use a Gemini model later, because one provider could cover text, voice and pictures.

## The decision

Plan for Gemini behind the AI service, with the provider's name appearing only there. Start with text only.

## What Google's terms say

From the [Gemini API terms](https://aistudio.google.com/docs/terms), effective 2026-03-23, read on 2026-12-23. Read the current version again before deciding.

| The terms say | What it means here |
|---|---|
| Not for medical advice or clinical practice | The weekly report must stay "possible patterns". Check whether it is allowed at all |
| Not in apps directed at, or likely to be used by, people under 18 | Only caregivers use the app, but the books may be for a young reader. Get a clear answer first |
| For professional or business use, not consumer use | A family app may not qualify. Get a clear answer first |
| Free use: content may improve Google's products, and people may read it | Never send personal information on the free tier |
| Paid use: content is not used to improve products, but is logged for a limited time | Use the paid tier for anything about a real person. The terms give no number of days |

**If the answers are not clear, choose another provider or leave AI out.**

## What else was considered

- **Another provider:** possible at any time, because the app knows only our own request and reply formats.

## What follows from it

- **Check these before accepting, in the provider's current documents:** which model to use, the price, whether data may be used to improve products (this can differ between free and paid use), how long data is kept and where, and whether the rules allow health-related use and content for a possibly young reader.
- Compare 50 book drafts by hand before turning it on.
- Models are retired over time, so keep the model's name in the service's settings.
