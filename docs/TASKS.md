# Tasks for Kōbo

For each task: choose project **calm-companion**, choose the workflow shown, and paste the brief. Do them in order. Review the result and merge its branch into `main` before starting the next one, because new tasks start from what is committed.

To merge, copy the branch name from the finished task (it starts with `kobo/`), then run:

```sh
cd ~/Jesslyn-Project/calm-companion
git merge kobo/BRANCH-NAME
npm install && npm test && npm run check
```

## 1. Check the documents
**Workflow:** System design (Haru)

```text
Read AGENTS.md and everything in docs/. Look for contradictions, missing cases and anything that cannot work with the installed library versions. Fix clear mistakes in the documents. List every decision I need to make, with your suggestion. Do not change application code.
```

## 2. Save events
**Done.** Kept here for reference.
**Workflow:** Mobile (Mei)

```text
Read AGENTS.md, docs/PLAN.md, docs/ARCHITECTURE.md, docs/VISUAL_DESIGN.md, docs/specs/02-saving-events.md and docs/specs/01-cards.md. Build the storage and connect the six card buttons, keeping the current look for now. Follow the build plan and add every test in the spec. Leave out anything listed under "Still to decide" and list it for me. List what must be tried on a real device.
```

## 3. New look and pain check
**Done.** Try it on a real phone and tablet.
**Before you start:** if you already use printed cards, plan to replace them when this look goes live.
**Workflow:** Mobile (Mei)

```text
Read AGENTS.md, docs/PLAN.md, docs/ARCHITECTURE.md, docs/VISUAL_DESIGN.md, docs/specs/01-cards.md and docs/specs/03-pain-check.md. Build the new look of the Cards screen and the pain check. Follow the build plan and add every test in the spec. Leave out anything listed under "Still to decide" and list it for me. List what must be tried on a real device.
```

## 4. Recent and corrections
**Done.**
**Workflow:** Mobile (Mei)

```text
Read AGENTS.md, docs/PLAN.md, docs/ARCHITECTURE.md, docs/VISUAL_DESIGN.md, docs/specs/04-recent-and-corrections.md. Build the Recent screen and "That was a mistake". Follow the build plan and add every test in the spec. Leave out anything listed under "Still to decide" and list it for me. List what must be tried on a real device.
```

## 5. Calm mode and episode tags
**Done.** Try the sound on a real phone and speaker. Adding an episode without calm mode is still open.
**Before you start:** accept or change [decision 0014](adr/0014-episode-length.md), and decide how to add an episode without calm mode.
**Workflow:** Mobile (Mei)

```text
Read AGENTS.md, docs/PLAN.md, docs/ARCHITECTURE.md, docs/VISUAL_DESIGN.md, docs/specs/05-calm-mode.md and docs/specs/06-episode-tags.md. Build calm mode first, then the tags. Follow the build plan and add every test in the spec. Leave out anything listed under "Still to decide" and list it for me. List what must be tried on a real device.
```

## 6. Summary and demo data
**Done.**
**Workflow:** Mobile (Mei)

```text
Read AGENTS.md, docs/PLAN.md, docs/ARCHITECTURE.md, docs/VISUAL_DESIGN.md, docs/specs/07-summary.md. Build the calculations with their tests first, then the screen and the demo mode. Follow the build plan and add every test in the spec. Leave out anything listed under "Still to decide" and list it for me. List what must be tried on a real device.
```

## 7. Lock, export and delete
**Before you start:** decide what iPhone backups include ([PRIVACY.md](PRIVACY.md#backups)).
**Workflow:** Mobile (Mei)

```text
Read AGENTS.md, docs/PLAN.md, docs/ARCHITECTURE.md, docs/VISUAL_DESIGN.md, docs/specs/08-app-lock.md and docs/specs/09-export-import-delete.md. These screens are not designed, so propose a simple Settings screen in the same style. Follow the build plan and add every test in the spec. Leave out anything listed under "Still to decide" and list it for me. List what must be tried on a real device.
```

**The first useful version ends here.**

## 8. Install it on your devices
Do this with Claude Code, not Kōbo: it needs your Expo, Apple or Google account. Decide the app's permanent id and icon first. Then try it at home for a week or two before continuing.

## 9. Print the cards
**Before you start:** decide whether HTML may be used for making printed pages. The spec explains why.
**Workflow:** Mobile (Mei)

```text
Read AGENTS.md, docs/PLAN.md, docs/ARCHITECTURE.md, docs/VISUAL_DESIGN.md, docs/specs/10-printed-cards.md. Build printing of the six cards. Follow the build plan and add every test in the spec. Leave out anything listed under "Still to decide" and list it for me. List what must be tried on a real device.
```

## 10. Story books
**Done, without AI.** Someone who knows the person should still review the sentences.
**Before you start:** accept or change [decision 0009](adr/0009-fixed-pictures.md), and ask someone who knows the person, such as a therapist or teacher, to review the sample books.
**Workflow:** Mobile (Mei)

```text
Read AGENTS.md, docs/PLAN.md, docs/ARCHITECTURE.md, docs/VISUAL_DESIGN.md, docs/specs/11-story-books.md. Build it with the built-in books only. Do not add AI. Follow the build plan and add every test in the spec. Leave out anything listed under "Still to decide" and list it for me. List what must be tried on a real device.
```

### Optional: check the book texts
**Before you start:** read the terms listed in [decision 0007](adr/0007-gemini.md). Kōbo builds and tests the script with pretend replies. You run it yourself with your own key, which you never paste into a brief or a chat.
**Workflow:** Mobile (Mei)

```text
Read AGENTS.md, docs/adr/0015-check-books-with-a-decision-model.md and "Checking the built-in books" in docs/specs/11-story-books.md. Build it as scripts/check-books.mjs, outside the app's code, with no new dependency. Read the current Decisions API documentation at https://aistudio.google.com/docs/decisions-api for the request format. Test it with pretend replies only and make no real request. Tell me the command to run it with my own key.
```

## 11. Read a book aloud
**Done**, with the phone's own voice.
**Workflow:** Mobile (Mei)

```text
Read AGENTS.md, docs/PLAN.md, docs/ARCHITECTURE.md, docs/VISUAL_DESIGN.md, docs/specs/12-read-aloud.md. Use only the phone's own voice. Do not show "AI voice". Follow the build plan and add every test in the spec. Leave out anything listed under "Still to decide" and list it for me. List what must be tried on a real device.
```

## 12. Patterns without AI
**Workflow:** Mobile (Mei)

```text
Read AGENTS.md, docs/PLAN.md, docs/ARCHITECTURE.md, docs/VISUAL_DESIGN.md, docs/specs/14-weekly-report.md. Build only the counting, the "Not enough yet" version and the screen. Do not connect AI. Follow the build plan and add every test in the spec. Leave out anything listed under "Still to decide" and list it for me. List what must be tried on a real device.
```

## 13. AI service
**Before you start:** decide whether you want it at all, because everything above works without it. Then accept or change decisions [0006](adr/0006-ai-through-a-service.md), [0007](adr/0007-gemini.md) and [0012](adr/0012-reading-voice.md). Ask Haru where the service should run. Write the brief from [spec 13](specs/13-ai-service.md) after that.

## 14. Sound listener
**Before you start:** decide whether the summary already tells you enough. The listener needs a laptop, Python and the YAMNet model, which Kōbo cannot download yet. Then use [spec 15](specs/15-sound-listener.md) and [spec 16](specs/16-heard-at-home.md), and accept or change [decision 0013](adr/0013-listener-to-phone.md).

## Yours to do
- Decide the proposed [decision records](adr/README.md).
- Print, laminate and place the six cards.
- Try each finished task on a real phone and tablet. Kōbo's agents have no devices.
