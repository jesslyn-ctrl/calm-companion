# Visual design

The look is a set of printed picture cards: solid symbols, soft pastel colours, plain screens. This page and the files in `design/` are the source for the code.

## What it should feel like

- **Calm:** flat colour. No gradients, glows, moving backgrounds or decoration.
- **Like the paper cards:** a button and its card have the same colour, picture and words, with both centred.
- **Quick:** one main action on each screen, large enough for a thumb.
- **Plain words:** "It has passed", not "Resolve episode".

## Colours

Text and pictures use a deep shade of the same colour, never pure black or white on a pastel. The last column is the measured contrast; the minimum is 4.5.

| Used for | Background | Text and picture | Contrast |
|---|---|---|---|
| Break / Quiet | `#a9c0ee` | `#1f3568` | 6.5 |
| Water | `#c6ecf2` | `#164a55` | 7.8 |
| Hungry / Snack | `#c3e3bd` | `#22492a` | 7.3 |
| Too Loud | `#ffd8a3` | `#5f3a08` | 7.4 |
| Hurt / Uncomfortable | `#f7b9b5` | `#6e1f22` | 6.7 |
| Help / Hug | `#d9c5ef` | `#472a6b` | 7.3 |
| Calm mode | `#d3dff2` | `#243b5e` | 8.4 |
| Selected option | `#cfdcf5`, edge `#5b78ad` | `#243b5e` | 8.2 |
| Main button | `#a9c0ee` | `#1f3568` | 6.5 |
| Button that is off | `#e4e8f0` | `#4a5468` | 6.2 |
| Page | `#fafbff` | `#2b3348`, quiet text `#545d73`, links `#3a5a9c` | 6.4 or more |

Lines are `#dfe3ee`. Edges of boxes and fields are `#8089a0`.

**Not in the app yet:** `src/cards.js` still has the older, stronger colours. [The cards spec](specs/01-cards.md) changes them. That file stays the only place in the code where card colours are written. If the household already uses printed cards in the older colours, reprint them at the same time and introduce them in a calm moment.

## Type

Atkinson Hyperlegible Next, made for people with low vision. Fall back to the system typeface.

| Use | Size | Weight |
|---|---|---|
| Calm timer | 122 | 700 |
| Screen title | 34 | 800 |
| Section title | 20 | 700 |
| Card label | 20 (25 on a tablet) | 700 |
| Body | 16 to 18 | 400 |
| Smallest text | 14 | 400 |

These are starting sizes. All text grows with the device's text size. The timer may shrink to fit its width, but nothing else may be cut off: let the screen scroll.

## Shape and space

- Corners: 10 for buttons and cards, 8 for options and fields, 14 for the top of a sheet. Charts have square corners.
- Space at the screen edge: 20. Between cards: 10 (14 on a tablet).
- Anything that can be tapped is at least 48 high.

## Pictures

- Solid shapes in one colour on a 48 by 48 grid, in [`design/symbols.json`](design/symbols.json).
- The same thing always has the same picture: on the button, the paper card, in Recent and in the books.
- Book pages are built from the same shapes, in [`design/scenes.json`](design/scenes.json). The child looks the same on every page.
- Faces have a natural skin tone, hair, small eyes and a thin smile. Never draw a dark face with a white mouth: it looks like a racist caricature.

## Navigation bar

Icon above word on a phone, beside it on a tablet. The open tab has a **filled** icon and heavier text. There is no coloured pill, so colour is not the only signal.

## Layout

| Window width | Cards | Other screens |
|---|---|---|
| Under 600 | 2 columns | 1 column |
| 600 or more | 3 columns | 2 columns where it helps |
| Wide enough for both | 3 columns with calm mode beside them | |

Decide from the window's width, never the device model.

## Accessibility

- Colour is never the only signal. Every colour comes with a picture or a word.
- Pictures beside a word are hidden from screen readers. A picture alone has a label.
- Selected options tell screen readers that they are selected.
- Messages such as "Saved" are announced.
- If the device asks for less motion, nothing slides or fades.

## Not designed yet

- Tablet versions of every screen except Cards.
- Settings, app lock, export and delete.
- "Not enough data yet" in the weekly report.
- A dimmer calm mode for dark rooms.
- Saving an episode when calm mode was not used.
- The app's icon, which is still Expo's sample.
