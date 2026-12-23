# 07. Summary and demo data

**Status:** Built. Not tried on a device yet
**Needs first:** 04 and 06

## Why

Counts show what is happening without AI, internet or guesswork.

## What the caregiver sees

- The finding as the title, for example "Half were evenings", then the number of episodes and days.
- Episodes by time of day.
- Cards used, most first.
- What helped, with the middle length and the number of episodes behind it.
- The last 7 or 30 days.
- "Possible patterns", once the [weekly report](14-weekly-report.md) exists.

## Rules

- Every figure shows how many episodes it comes from.
- "What helped" compares only episodes of the **same strength**, because the quickest method may simply have been used for milder ones. Show the strength with the most episodes first.
- Use the median. With an even number, take the middle of the two middle values.
- Morning is 05:00 to 11:59, midday 12:00 to 16:59, evening 17:00 to 20:59, night 21:00 to 04:59. An episode belongs to the time it **started**.
- A title states a finding only with at least 5 episodes. Otherwise it is "Summary".
- Under 5 episodes: "Not enough yet to compare".
- Always show "Possible patterns only, not a cause or medical advice."

## Data

Reads events, saves nothing. Cancelled events are left out.

**The example** ("See an example") shows four weeks of made-up events from `src/exampleEvents.js`. They stay in memory and are never saved, and the screen says "Example with made-up data".

## When something goes wrong

- No events: say what to do first, not an empty chart.
- An episode without a length counts as an episode but is left out of the length figures.

## Not part of this

- AI of any kind.
- Comparing people or households.

## Build plan

1. Write each calculation in `src/calc/summary.js`, with tests first.
2. Write the demo events by hand or from a fixed seed, so results never change.
3. Build the screen: one column on a phone, two on a tablet.
4. Add the example, kept in memory only.

## Tests

- Exact expected numbers from a small hand-made set.
- Times on the edges: 04:59, 05:00, 16:59, 17:00, 20:59, 21:00.
- Medians of odd, even, one and no values.
- Looking at the example saves nothing.
- Charts have a text version for screen readers.

## Try on a real device

- Read it on a small phone and on a tablet in split screen.
- Check that the numbers match a hand count of the demo events.
