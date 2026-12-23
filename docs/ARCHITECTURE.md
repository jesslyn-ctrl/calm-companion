# Architecture

## The parts

```mermaid
flowchart LR
  person([Person being supported]) -->|hands over| cards[Printed cards]
  cards --> caregiver([Caregiver])
  caregiver --> app[Phone and tablet app]
  app --> db[(SQLite on the device)]
  app -->|prints| book[Paper book]
  book --> person
  app -.->|choices or tags only| ai[AI service, optional]
  ai -.-> model[AI provider]
  laptop[Sound listener on a laptop, optional] -.->|file| app
```

Solid lines work with no internet. Dotted lines are optional, and the app must stay useful without them.

| Part | Where it runs | State |
|---|---|---|
| App | iPhone, iPad, Android. Expo and React Native, plain JavaScript | Started |
| AI service | Not decided. See [ADR 0006](adr/0006-ai-through-a-service.md) | Not started |
| Sound listener | A laptop at home. Python | Not started |

## Inside the app

Files marked "new" do not exist yet. Each spec says which it adds.

| Layer | Files | Rule |
|---|---|---|
| Definitions | `src/event.js`, `src/cards.js`, `src/symbols.js` (new), `src/theme.js` (new) | The only place each thing is defined |
| Storage | `src/db/` (new): open, upgrade, events, settings, books | Only this layer runs SQL |
| Calculations | `src/calc/` (new): counts, medians, patterns, book pages | Plain functions. No React, no storage, no clock: pass the time in |
| Outside world | `src/ports/` (new): audio, speech, print, lock, files, AI | One small file for each native library, so tests can replace it |
| Screens | `src/screens/` (new) | Show data and call the layers above |

A screen never imports a native library directly. A calculation never reads the database.

**Moving between screens:** four tabs (Cards, Stories, Recent, Summary). Calm mode, episode tags, the book screens, Weekly report and Heard at home open on top and have a way back. Start with a small state-based navigator in `App.js`. Add a navigation library only if the Android back button or deep links become hard to handle.

## Events

`src/event.js` decides what an event may contain. Every event is checked before it is saved and again when it is imported.

It has `card_request`, `correction`, `calm_audio`, `episode_resolved` and `distress_sound`. `sound_review` must still be added. The two that point to another event:

| Type | Fields besides id, time and source | Used by |
|---|---|---|
| `correction` | `target` (event id), `cancelled` (true or false) | [Recent and corrections](specs/04-recent-and-corrections.md) |
| `sound_review` | `target`, `verdict` (`yes`, `no`, `unsure`), `kept_before` (sounds the caregiver kept) | [Heard at home](specs/16-heard-at-home.md) |

Rules:
- Events are only ever added. A change of mind is a new event.
- For the same `target`, the newest correction or review wins. If two have the same time, the larger id wins, so every device agrees.
- `timestamp` is the moment something happened, with its time zone offset. For `episode_resolved` it is the **end**. The start is the end minus `duration_sec`.
- "Evening" and "day" mean the clock time where the event was saved, taken from its own offset.
- A correction is always saved at least one millisecond after the one before it, so the newest choice wins even if the clock moved back.
- An unknown type found during import is refused with a clear message, not dropped silently.

## Database

One SQLite file. The made-up example in Summary is kept in memory and never saved.

```sql
CREATE TABLE events (
  id             TEXT PRIMARY KEY,
  type           TEXT NOT NULL,
  timestamp      TEXT NOT NULL,     -- as saved, with offset
  utc_ms         INTEGER NOT NULL,  -- for sorting
  schema_version INTEGER NOT NULL,
  body           TEXT NOT NULL      -- the whole event as JSON
);
CREATE INDEX events_time ON events (utc_ms);

CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);

CREATE TABLE books (                -- not yet: only the last book is kept, in settings
  id         TEXT PRIMARY KEY,
  plan       TEXT NOT NULL,         -- 'dentist', 'haircut', ...
  pages      TEXT NOT NULL,         -- JSON
  checked_at TEXT,                  -- when a caregiver confirmed every page
  updated_at TEXT NOT NULL
);
```

- Triggers on `events` refuse `UPDATE` and `DELETE`. "Delete everything" removes the whole file instead.
- Books are not events. They can be edited and deleted.
- `PRAGMA user_version` holds the version. Each upgrade is one numbered step in one transaction. A failed upgrade leaves the old data untouched and shows a message.
- Keep a test database for every released version, and test the upgrade from each.

**Two caregivers:** ids are random, so importing the other person's file adds only events that are not there yet. Order does not matter, and importing twice changes nothing.

## An episode, from start to end

```mermaid
stateDiagram-v2
  [*] --> Calm: Start calm mode (saves calm_audio, playing)
  Calm --> Calm: Stop or play the sound (saves calm_audio)
  Calm --> Tags: It has passed (stops the sound, fixes the length)
  Tags --> [*]: Save (saves episode_resolved)
```

The start time is written to `settings` at once. The timer is always "now minus the start", never a counter.

| What happens | What the app does |
|---|---|
| App goes to the background in calm mode | The timer stays right, because it is worked out from the start time |
| App is closed in calm mode | On opening, it says calm mode was on and asks "Still going?" or "It has passed". It does **not** play sound by itself |
| App is closed on the tags screen | The chosen tags are kept in `settings` and shown again |
| Saving fails | The choices stay on screen with "Not saved, try again" |
| The clock or time zone changes | The offset is stored, so earlier events do not move. A negative length is shown as unknown |

## AI requests

Both go through the [AI service](specs/13-ai-service.md). The app has one builder function for each request, and nothing else may call the service.

1. The builder copies only the allowed fields into a **new** object. It never starts from an event and removes things.
2. The reply is checked with Zod. Anything unexpected is refused as a whole.
3. Numbers on screen are counted by the app, never taken from the reply ([ADR 0008](adr/0008-code-counts-ai-suggests.md)).

## Tests

- **Calculations:** exact expected numbers, using made-up events.
- **Storage:** real SQL where possible. Include a failed save and every upgrade.
- **Screens:** React Native Testing Library, with the files in `src/ports/` replaced.
- **Privacy:** give each request builder an event full of extra text and check that none of it comes out.
- `npm test` and `npm run check` must pass before a merge.
- Every spec lists what a person must still try on a real device.

## Libraries still to add

Use the exact range in `node_modules/expo/bundledNativeModules.json` at the time.

| Library | For |
|---|---|
| `react-native-svg` | Pictures on cards and in books |
| `expo-font` | The app's typeface |
| `expo-file-system`, `expo-sharing`, `expo-document-picker` | Export and import |
| `expo-local-authentication` | App lock |
| `expo-print` | Cards and books on paper |
| `expo-speech` | Reading books aloud |

## Known problems to settle

- `.gitignore` ignores every `.wav`, `.mp3` and `.m4a`, so the calm sound would be left out of Git. The calm mode task must add an exception for that one file.
- `AGENTS.md` says not to add a server. The AI service is a server, so it needs the owner's clear approval and its own folder or repository first.
- What iPhone backups include is not decided. See [PRIVACY.md](PRIVACY.md).
