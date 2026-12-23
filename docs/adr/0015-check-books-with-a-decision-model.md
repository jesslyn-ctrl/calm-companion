# 0015. Check the built-in books with a decision model

**Status:** Accepted. Google's terms must be checked before the first real run
**Date:** 2026-12-23

## The situation

The built-in books must not promise things that may not happen, or tell the person how to feel. There are 72 combinations, and people miss things when they read many similar pages.

Gemini Decision 2 (`gemini-decision-2`) does not write text. It answers fixed questions about a text with probabilities: yes or no, one choice from a list, or a score.

## The decision

Use it in a small script on the owner's computer that checks the built-in sentences **before** they ship. It only flags sentences. A person decides what to change, and still reads every book. The app does not contain the script, the key or any call to the model.

## What else was considered

- **Checking inside the app:** needs the AI service, and would send sentences a caregiver has edited, which [0005](0005-only-choices-leave.md) does not allow.
- **People only:** still required, and enough if the script is never built.
- **Using it for the weekly report:** counting is more reliable, and a probability could be read as a diagnosis ([0008](0008-code-counts-ai-suggests.md)).
- **Using it on sounds from home:** it accepts audio, but audio never leaves the laptop ([0004](0004-no-microphone-in-the-app.md)).
- **Predicting episodes:** a wrong guess could do harm.

## What follows from it

- No server is needed, and only made-up sentences are sent.
- A page with no flag is not proven safe. Never show "checked by AI" in the app.
- The limits for flagging must be tuned with our own examples, and again whenever the model changes.
- If AI drafts are added later, the AI service may run the same questions on a draft **before** a caregiver edits it.
- Details are in [spec 11](../specs/11-story-books.md#checking-the-built-in-books).

Source: [Decisions API documentation](https://aistudio.google.com/docs/decisions-api), read on 2026-12-23.
