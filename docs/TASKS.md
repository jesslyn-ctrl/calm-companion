# Tasks for Kōbo

For each task: choose project **calm-companion**, choose the workflow shown, and paste the brief. Do them in order. Review the result and merge its branch into `main` before starting the next one, because new tasks start from what is committed.

To merge, copy the branch name from the finished task (it starts with `kobo/`), then run:

```sh
cd ~/Jesslyn-Project/calm-companion
git merge kobo/BRANCH-NAME
npm install && npm test
```

## 1. Check the design
**Workflow:** System design (Haru)

```text
Read AGENTS.md and docs/PLAN.md. Write docs/DESIGN.md, at most two pages: how the page, API, event log, summary, AI report and sound listener fit together; how an episode starts and ends in the log; how the PIN and sessions work on home Wi-Fi; what happens when the disk is full, a line is damaged or the listener stops. List any problem you find in the plan and any decision I need to make. Do not change application code.
```

## 2. Save events
**Workflow:** API (Ken)

```text
Read AGENTS.md, docs/PLAN.md and docs/DESIGN.md. Add POST /api/events and GET /api/events?days=N. The server creates the id and timestamp and checks every event with src/event.js. Append one line per event to data/events.jsonl, keep simultaneous writes in order, and let tests choose another folder. A damaged line must not stop the rest from loading; report how many were skipped. Refuse requests from other websites. Add tests, including 50 simultaneous writes.
```

## 3. Caregiver page
**Workflow:** Frontend (Yuki)

```text
Read AGENTS.md and docs/PLAN.md. Connect the six card buttons to POST /api/events with a clear "Saved" or "Not saved, try again" message. Add calm mode: start and stop, an elapsed timer, and soft noise generated in the browser with a volume control; log both start and stop. Add the quick tags form after an episode. After "Hurt" is tapped, suggest checking for pain or illness. It must work with one hand on a small phone, be usable with a screen reader, and never play sound by itself.
```

## 4. PIN and phone access
**Workflow:** API (Ken)

```text
Read AGENTS.md, docs/PLAN.md and docs/DESIGN.md. Add a PIN for every page and API route except the PIN screen and health check. Store only a salted hash outside Git, limit wrong attempts, and use a secure session cookie suited to home Wi-Fi. Add an explicit setting that opens the server to the home network, and refuse to start with it when no PIN is set. Explain in the README what is not encrypted over plain HTTP. Add tests for wrong PINs, too many attempts and missing sessions.
```

## 5. Summary and demo data
**Workflow:** Data (Taro)

```text
Read AGENTS.md and docs/PLAN.md. Add data/synthetic_demo.jsonl with four weeks of clearly made-up events, produced by a repeatable script. Add GET /api/summary?days=N: counts by card, by hour and by intensity, what helped with the median length for each intensity, and the number of episodes behind every figure. No AI. Show caregiver and listener events separately. Keep demo and real data apart. Add tests with exact expected numbers.
```

**The first useful version ends here. Try it at home for a week or two before continuing.**

## 6. Weekly report
**Workflow:** Architecture (Ren)
**Before you start:** choose the AI provider. Keep its key in `.env` and never paste it into a task. Kōbo's agents have no internet, so you will do the first real test.

```text
Read AGENTS.md and docs/PLAN.md. Build the weekly report with the five checks in the plan. Put the AI call behind one small function so tests use made-up replies. Add tests proving that notes are never in the request, that unknown event ids and badly formed replies are refused, and that too little data never calls the AI. When the AI is unavailable, still show the plain summary.
```

## 7. Sound listener
**Before you start:** Kōbo cannot download Python packages or the YAMNet model yet. Ask Claude Code to set these up first, then write this brief to match.

## Yours to do
- Print, laminate and place the six cards.
- Agree at home about the microphone before task 7.
- Test the speaker, microphone and phone in the real room.
