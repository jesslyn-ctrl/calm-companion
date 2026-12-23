# Working on Calm Companion

A local helper for one household. Read `docs/PLAN.md` before you start. Work only on the task you were given.

## Rules that never change
- The person being supported never needs a screen. Only caregivers use the page.
- Never save, log or send audio. Sound stays in memory and is overwritten.
- Real events stay in `data/`, which Git ignores. Tests and examples use made-up data only, with no names.
- Notes are never sent to an AI model. Only the tags listed in the plan may be sent.
- Findings are "possible patterns", never a cause, a diagnosis or medical advice.
- The server listens on 127.0.0.1 until the PIN is built and tested.

## Code
- Node 22 or newer, plain JavaScript modules, Fastify, Zod. No build step for the page.
- `src/event.js` decides what an event may contain. `src/cards.js` holds the cards. Do not repeat either elsewhere.
- Add a library only when the task needs it.
- Test with `npm test`. Use `app.inject()` rather than opening a port, and a temporary folder rather than `data/`.
