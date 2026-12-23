# 09. Export, import and delete

**Status:** Not designed yet
**Needs first:** 04

## Why

The records belong to the caregiver. They must be able to take them, share them with another caregiver, and remove them.

## What the caregiver sees

- In Settings: "Export", "Import" and "Delete everything".
- Export asks "Include notes?" (off at first), then opens the device's share sheet.
- Import shows what will be added before adding it: "42 new, 180 already here".
- Delete explains that it cannot be undone, offers an export first, and needs a second, separate confirmation.

## Rules

- This is also how two caregivers share: each imports the other's file.
- Importing the same file twice changes nothing.
- Import is all or nothing. One bad event refuses the whole file.
- Leaving out notes leaves out the field completely.
- Warn that an exported file is not protected once it leaves the app.
- Demo events cannot be exported into real ones.

## Data

One JSON Lines file. The first line is a header: `{ "format": "calm-companion", "version": 1, "exported_at": "..." }`. Each following line is one event.

Every line is checked with `src/event.js` on import. Limit the file to 20 MB.

## When something goes wrong

- Damaged, wrong or newer-version file: refuse it, say why, and change nothing.
- Same id but different content: refuse the file and name the problem.
- Sharing is cancelled: remove the temporary file.
- Delete fails half way: say so, and offer to try again.

## Not part of this

- Automatic syncing.
- Exporting for a doctor as a formatted page. It may come later.

## Build plan

1. Write `toFile(events, { notes })` and `fromFile(text)` as plain functions.
2. Add `src/ports/files.js`.
3. Import inside one transaction.
4. Delete by closing and removing the database files, the books and the settings.
5. Design and build the Settings screen.

## Tests

- Export then import gives the same events.
- Without notes, the word `note` appears nowhere in the file.
- Import in any order, or twice, gives the same result.
- One bad line means nothing is added.
- After deleting, no database file remains.

## Try on a real device

- Send a file from an iPhone to an Android phone and import it.
- Import several thousand events and watch how long it takes.
- Delete, restart, and check that the app starts empty.

## Still to decide

- What iPhone backups include. See [PRIVACY.md](../PRIVACY.md#backups). Deleting in the app does not remove older backups, so the delete screen must say that.
