# Privacy

The rules in `AGENTS.md` come first. This page lists exactly what they mean for each kind of data.

## What is stored and where it can go

| Data | Stored | Can leave the device? |
|---|---|---|
| Card taps, calm mode, episode tags | On the device | In a file the caregiver exports. As tags, to the AI service for the weekly report, if it is turned on |
| Notes | On the device | Only in an exported file, and only if the caregiver includes them. **Never to AI** |
| Sounds noticed by the laptop, and answers about them | On the laptop, then on the device | Only in an exported file. **Not to AI** |
| Audio | **Never stored** | **Never** |
| Story choices (event, who, what helps) | On the device | To the AI service, when the caregiver asks for a draft |
| Book sentences, including edits | On the device | On paper. To the AI service **only** if the AI voice is approved and chosen ([ADR 0012](adr/0012-reading-voice.md)) |
| Names, photos, addresses, birthdays | Never asked for | Never |

## Exactly what an AI request may contain

**Weekly report:** event id, event type, card, time, length, intensity, what helped. Nothing else.

**Book draft:** one event, one person and one comfort, each from a fixed list, plus the number of pages. There is no text box.

Tags are still about a real person's health. "Tags only" is safer than sending notes, but it is not anonymous. Say so where the report is turned on.

**Checking the built-in books:** only the sentences that ship with the app, sent from the owner's computer. Never a book from a caregiver's device ([ADR 0015](adr/0015-check-books-with-a-decision-model.md)).

## Rules for the app

- AI features are off until a caregiver turns them on, with a plain explanation of what is sent.
- No analytics, crash reports or advertising libraries.
- Do not write events, notes or sentences to the console or to error messages.
- The app never asks for the microphone, camera, contacts or location.
- Hide the content in the app switcher where the system allows it.

## Rules for the AI service

- It does not store or log the content of requests or replies. It may count requests.
- It accepts only the fields above and refuses anything extra.
- Before choosing a provider, check in writing: whether it may use the data to improve its products, how long it keeps it, where, and whether its rules allow this kind of use.

## Rules for the sound listener

- Audio stays in memory and is overwritten. No audio file is ever written.
- It shows clearly when it is on, and it is easy to stop.
- Everyone in the home, and visitors, should know. Recording laws differ, so check the local rules.

## Backups

- **Android:** automatic cloud backup is off (`allowBackup: false`).
- **iPhone and iPad:** not decided. Files an app stores are normally part of the device's backup.
  - *Suggested:* leave them in the backup, so a lost phone does not lose months of records, and explain this in Settings.
  - *Alternative:* exclude them, and remind caregivers to export regularly.

## This repository is public

Never commit real events, exported files, recordings, names, or details about the household. Tests, examples and screenshots use made-up data.
