# Feature specs

One file for each feature. Every spec has the same parts: why, what the caregiver sees, rules, data, what can go wrong, what is left out, a build plan, tests, and what to try on a real device.

"Designed" means the screens are agreed. It does not mean the code exists.

## Daily use

| Spec | Status | Needs first |
|---|---|---|
| [01. Cards](01-cards.md) | Built. On a wide tablet, calm mode is not beside the cards yet | Nothing |
| [02. Saving events](02-saving-events.md) | Built. Not tried on a device yet | Nothing |
| [03. Pain check](03-pain-check.md) | Built. Not tried on a device yet | 01 and 02 |
| [04. Recent and corrections](04-recent-and-corrections.md) | Built. Not tried on a device yet | 02 |
| [05. Calm mode](05-calm-mode.md) | Built. Not tried on a device yet | 02 |
| [06. Episode tags](06-episode-tags.md) | Built. Not tried on a device yet | 05 |
| [07. Summary and demo data](07-summary.md) | Built. Not tried on a device yet | 04 and 06 |

## Looking after the data

| Spec | Status | Needs first |
|---|---|---|
| [08. App lock](08-app-lock.md) | Not designed yet | 02 |
| [09. Export, import and delete](09-export-import-delete.md) | Not designed yet | 04 |

## Paper and books

| Spec | Status | Needs first |
|---|---|---|
| [10. Printed cards](10-printed-cards.md) | Designed. The A4 sheet is in the design canvas | 01 |
| [11. Story books](11-story-books.md) | Built with ready-made sentences and printing. No AI drafts. Not tried on a device or a printer yet | 01 and 10. AI drafts also need 13 |
| [12. Read a book aloud](12-read-aloud.md) | Built. Not tried on a device yet | 11 |

## AI

| Spec | Status | Needs first |
|---|---|---|
| [13. AI service](13-ai-service.md) | Not started. Needs the owner's approval | 11 or 14, working without AI |
| [14. Weekly report](14-weekly-report.md) | Designed | 07. The AI part also needs 13 |

## Sounds

| Spec | Status | Needs first |
|---|---|---|
| [15. Sound listener](15-sound-listener.md) | Not started. Optional and last | 07 in daily use for some weeks |
| [16. Heard at home](16-heard-at-home.md) | Designed | 04, 09 and 15 |

## Changing a spec

- Change the spec in the same commit as the code.
- If it changes an important choice, add or replace a [decision record](../adr/README.md).
- When everything in "Still to decide" is answered, remove that part.
