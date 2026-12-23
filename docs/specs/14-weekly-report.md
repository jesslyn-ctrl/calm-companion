# 14. Weekly report

**Status:** Designed
**Needs first:** 07. The AI part also needs 13

## Why

It looks across weeks of events for things that often happen together, which are hard to notice in the middle of daily life.

## What the caregiver sees

- Opened from Summary as "Possible patterns".
- First, that AI wrote it from tags only, can be wrong, cannot tell the cause, and is not medical advice.
- If "Hurt" was tapped, a pink box: check for pain or illness first.
- Each pattern: a plain title, one square for each episode, "9 of 18 episodes", another possible explanation, and "See the 9 episodes".
- Confirmed sounds, in their own box, counted on the device and not sent to AI.
- One small thing to try at home.

## Rules

- Covers the last 30 days. It is made only when a caregiver asks.
- Needs **15 episodes on 7 different days**. This is a starting value, not a scientific limit.
- **The app does the counting** ([ADR 0008](../adr/0008-code-counts-ai-suggests.md)). AI suggests which events belong together, and the app checks and counts them.
- Always "possible pattern". Never "cause", "because", "always" or a diagnosis.
- Show the evidence against as well: how often the same thing happened with no episode after it.
- At most 3 patterns. None is a good answer: "Nothing stands out yet".
- Compare what helped only between episodes of the same strength.

## Data

**Sends**, for each event: `id`, `type`, `card`, `time`, `length`, `intensity`, `what_helped`. Never notes, sounds or cancelled events.

**Gets back**
```json
{
  "patterns": [
    { "kind": "time_of_day", "value": "evening", "event_ids": ["evt_..."], "also_possible": "..." }
  ],
  "try": "..."
}
```

`kind` is one of `time_of_day`, `weekday` or `card_before`. For each pattern the app:
1. checks that every id exists and was sent;
2. works out **itself** which episodes match `kind` and `value`;
3. refuses the pattern if the two lists differ;
4. writes the title and the numbers from its own count.

The report is stored on the device and can be deleted.

## When something goes wrong

- Not enough data: "Not enough yet: 9 of 15 episodes, on 4 of 7 days". Nothing is sent.
- The reply fails a check: leave out that pattern. If none is left, show the plain Summary.
- The text contains a forbidden word: leave out that text.

## Not part of this

- Predicting episodes.
- Sending reports automatically.
- Judging emotions or behaviour.

## Build plan

1. Write the counting for each `kind`, with tests, and show it **without** AI first.
2. Write the request builder and the reply checks.
3. Design and build the "Not enough yet" version.
4. Build the screen, then connect the service.

## Tests

- 14 episodes, or 6 days, sends nothing.
- A made-up, repeated, cancelled or unsent id refuses the pattern.
- A wrong list refuses the pattern, even if every id is real.
- Numbers on screen equal the app's own count.
- Notes and sounds are never in the request.
- "Hurt" always puts the pain check first.

## Try on a real device

- Read a report from demo data with someone who was not involved. Do they take it as "possible" or as fact?
- VoiceOver and TalkBack: are the squares read as "9 of 18 episodes"?

## Still to decide

- How often "Hurt" must be tapped to show the pink box. *Suggested: once.*
- Whether "One small thing to try" is wanted. It comes closest to advice, so it should come from a short reviewed list, not be written freely by AI.
