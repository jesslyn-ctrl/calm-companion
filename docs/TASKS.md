# Tasks for Kōbo

For each task: choose project **calm-companion**, choose the workflow shown, and paste the brief. Do them in order. Review the result and merge its branch into `main` before starting the next one, because new tasks start from what is committed.

To merge, copy the branch name from the finished task (it starts with `kobo/`), then run:

```sh
cd ~/Jesslyn-Project/calm-companion
git merge kobo/BRANCH-NAME
npm install && npm test && npm run check
```

## 1. Check the design
**Workflow:** System design (Haru)

```text
Read AGENTS.md and docs/PLAN.md. Write docs/DESIGN.md, at most two pages: the screens and how a caregiver moves between them on phones and tablets; the SQLite tables and how they are upgraded later; how an episode starts and ends; what happens when the app closes during calm mode or an episode; the app lock, export, delete and iPhone backups; and how events from two caregivers could be combined later without duplicates. List any problem you find in the plan and any decision I need to make. Do not change application code.
```

## 2. Save events
**Workflow:** Mobile (Mei)

```text
Read AGENTS.md, docs/PLAN.md and docs/DESIGN.md. Save events with expo-sqlite. Create ids with expo-crypto, check every event with src/event.js before saving, and keep the time zone offset. Connect the six card buttons, with a clear "Saved" or "Not saved, try again" message and protection against accidental double taps. After "Hurt" is tapped, suggest checking for pain or illness. Add a list of recent events, where a mistake can be marked as cancelled without erasing it. Add tests, including a failed save and an upgrade from an older database.
```

## 3. Calm mode and quick tags
**Workflow:** Mobile (Mei)

```text
Read AGENTS.md, docs/PLAN.md and docs/DESIGN.md. Add calm mode: start and stop, an elapsed timer that stays correct when the app is in the background, and soft noise with a volume control using expo-audio. Generate the noise file with a small script in the project, make it loop without a click, and include it in the app. Save both start and stop. Add quick tags after an episode: intensity 1 to 3, what helped, and an optional note. It must work with one hand on a small phone, use the extra space on a tablet, support large text and screen readers, and never play sound by itself. Add tests.
```

## 4. Summary and demo data
**Workflow:** Mobile (Mei)

```text
Read AGENTS.md, docs/PLAN.md and docs/DESIGN.md. Add a Summary screen for the last 7 or 30 days: counts by card, by time of day and by intensity, what helped with the median length for each intensity, and the number of episodes behind every figure. No AI. Put the calculations in plain functions tested with exact expected numbers. Add a demo mode with four weeks of clearly labelled made-up events that can never mix with real ones. Use one column on a phone and two on a tablet.
```

## 5. Lock, export and delete
**Workflow:** Mobile (Mei)

```text
Read AGENTS.md, docs/PLAN.md and docs/DESIGN.md. Add an optional app lock with expo-local-authentication that uses Face ID, fingerprint or the device passcode, and hides the content in the app switcher where the system allows it. Add export to a file through the share sheet, with a choice to leave out notes, and import that ignores events already saved and refuses damaged files. Add "Delete everything" with a clear confirmation. Add tests.
```

**The first useful version ends here.**

## 6. Install it on your devices
Do this with Claude Code, not Kōbo: it needs your Expo, Apple or Google account. Decide the app's permanent id and icon first. Then try it at home for a week or two before continuing.

## 7. Weekly report
**Before you start:** choose the AI provider, and ask Haru where the small AI service should run. Write the brief after that decision.

## 8. Sound listener
**Before you start:** decide whether the summary already tells you enough. The listener needs a laptop, Python and the YAMNet model, which Kōbo cannot download yet.

## Yours to do
- Print, laminate and place the six cards.
- Try each finished task on a real phone and tablet. Kōbo's agents have no devices.
