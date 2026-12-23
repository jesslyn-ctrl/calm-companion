# 13. AI service

**Status:** Not started. Needs the owner's approval
**Needs first:** 11 or 14, working without AI

## Why

An app cannot keep an API key secret. A very small service holds the key, limits use, and refuses anything that should not be sent.

## What the caregiver sees

- Nothing directly. In Settings, "Use AI" is off at first, with a plain explanation of what is sent.
- Each AI feature says when it uses AI, and has a way to work without it.

## Rules

- Two requests only: `book_draft` and `weekly_report`. A third, `read_aloud`, only if [ADR 0012](../adr/0012-reading-voice.md) is accepted.
- Allowed fields are listed in [PRIVACY.md](../PRIVACY.md). Anything extra is refused, in the app **and** in the service.
- No storing or logging of requests or replies.
- The model has no tools and no web access. Everything it receives is data, never instructions.
- The provider can be changed without changing the app ([ADR 0007](../adr/0007-gemini.md)).

## Data

**`book_draft` sends**
```json
{ "event": "dentist", "who": "mum", "helps": "headphones", "pages": 10 }
```
**and gets back** a title and exactly 10 pages of `{ "picture": "car", "text": "We are going to the dentist." }`. `picture` must be in the fixed set, and `text` at most 80 characters.

**`weekly_report`** is in [spec 14](14-weekly-report.md).

## When something goes wrong

- No internet, slow (over 20 seconds) or refused: say so once and use the version without AI.
- The reply does not match: try once more, then stop.
- The limit is reached: say when it can be used again.

## Not part of this

- Chat.
- Accounts for the public.
- Keeping a history.

## Build plan

1. Get approval, then decide where it runs and which provider to use.
2. Write the checks for both directions first, shared with the app.
3. Build it against a pretend model.
4. Add a way to allow only the household's devices, and a daily limit.
5. Connect the real model, and read 50 drafts by hand before turning it on.

## Tests

- A request with a note, a name or any extra field is refused.
- The request builders never copy an unexpected field.
- Bad replies are refused: wrong number of pages, unknown picture, text too long, made-up id.
- Nothing from a request appears in the logs.

## Try on a real device

- Turn off the internet in the middle of a request.
- Check that every feature still works with "Use AI" off.

## Still to decide

- Where it runs, and who pays.
- How a device proves it belongs to the household without an account.
- Whether it is needed at all for books, since the built-in ones cover every combination.
