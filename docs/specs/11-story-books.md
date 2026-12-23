# 11. Story books

**Status:** Built with ready-made sentences and printing. No AI drafts. Not tried on a device or a printer yet
**Needs first:** 01 and 10. AI drafts also need 13

## Why

A visit or change is easier when it is familiar. A short printed picture book, read together beforehand, shows what will happen.

## What the caregiver sees

- **Choose:** what is coming up (Dentist, Haircut, Doctor, Visitors, New place, Power cut), who will be there (Mum, Dad, Sibling, Carer), and what can help (Headphones, Snack, A hug).
- **Edit:** 10 pages, each with a picture and one short sentence. Reword, change the picture, or remove a page.
- **Preview:** turn the pages of the real book.
- **Check:** "I've checked: every page is true for that day". Only then can it be printed or [read aloud](12-read-aloud.md).
- "Write it myself" starts with empty pages.

## Rules

- The person gets **paper**, not a screen.
- Any change to a page removes the check, so it must be read again.
- One idea on each page, in the first person, at most 80 characters.
- Never promise what may not happen ("It will not hurt"), and never tell the person how to feel or behave.
- Pictures come only from the app's fixed set ([ADR 0009](../adr/0009-fixed-pictures.md)).
- Names are not asked for. The cover has a line to write one by hand.
- **Built-in books come first.** There are only 72 combinations of choices, so reviewed books can ship in the app and work offline. AI is an extra ([spec 13](13-ai-service.md)).

## Data

The `books` table. A page is `{ picture, text }`. The starting texts are in [`design/sample-books.json`](../design/sample-books.json).

**Print order.** Front cover, 10 pages and back cover make 12 sides on 3 A4 sheets, printed on both sides and folded:

| Sheet | Front (left, right) | Back (left, right) |
|---|---|---|
| 1 | Back cover, front cover | Page 1, page 10 |
| 2 | Page 9, page 2 | Page 3, page 8 |
| 3 | Page 7, page 4 | Page 5, page 6 |

Print with "flip on short edge", stack with sheet 1 at the bottom and its cover facing down, then fold and staple.

## Checking the built-in books

An optional script on the owner's computer, run before the books ship. It is not part of the app ([ADR 0015](../adr/0015-check-books-with-a-decision-model.md)).

It sends each different built-in sentence once to `gemini-decision-2`, with these questions:

| Question | Type | Flag when |
|---|---|---|
| Does it promise something that may not happen? | Yes or no | Likely yes |
| Does it tell the reader how to feel or behave? | Yes or no | Likely yes |
| Does it hold more than one idea? | Yes or no | Likely yes |
| Which picture fits best? The fixed set, plus "none of these" | One choice | It is not the picture we use |

- Plain code checks what it can first: length, known picture, 10 pages.
- "Likely" starts at 0.3, to flag too much rather than too little. Tune it with at least 20 good and 20 bad sentences written for this purpose.
- The key comes from an environment variable. It is never written to a file, printed or committed.
- The script reads only the built-in books. It cannot open the app's database or an exported file.
- The result is a list of flagged sentences for a person to read. The script never changes a sentence.
- If a request fails, that sentence is listed as "not checked", never as fine.

## When something goes wrong

- No internet: the built-in book is used, and nothing looks broken.
- The AI draft is refused by the checks: use the built-in book and say so.
- Fewer than 10 pages: the rest stay blank, so the folding still works.
- The printer cannot print both sides: explain how to print the fronts first, then the backs.

## Not part of this

- Video, and pictures made by AI.
- Typing a free description of an event for AI to use.
- A shelf of saved books. See below.

## Build plan

1. Turn the sample books into `src/books.js` and have them reviewed by a person. The checking script is optional and does not replace this.
2. Write `bookPages(book)` and `printOrder(pages)` as plain functions.
3. Draw a page with `react-native-svg` from `design/scenes.json`.
4. Build the choose, edit and preview screens.
5. Print, using the same shapes.
6. Last: add the AI draft.

## Tests

- Every combination gives 10 pages, each at most 80 characters, with a known picture.
- The print order matches the table, also with 4 or 9 pages.
- Editing, removing or changing a picture removes the check.
- Print and Listen stay off without the check or with an empty page.
- Text is escaped before printing.
- The checking script, with pretend replies: flags, failed requests and a missing key are all reported, and the key never appears in the output.

## Try on a real device

- Print, fold and staple one book from start to finish.
- Try the editor with the keyboard open on a small phone.
- Read a book together on a calm day, and stop if it is not welcome.

## Still to decide

- A shelf ("My books") for reading a favourite again. *Suggested: yes, soon after the first version. It is not designed yet.*
- How the characters look. Everyone now has the same skin tone and hair. *Suggested: let the caregiver choose.*
- Ask a therapist or teacher to review the built-in books.
