# Working on Calm Companion

A real iPhone, iPad and Android app (Expo and React Native) for the caregivers of one household. It is not a website: do not add a web version, web views or a server. Read `docs/PLAN.md` before you start, and work only on the task you were given.

## Rules that never change
- The person being supported never needs a screen. Only caregivers use the app.
- The app never uses the microphone. Never save, log or send audio.
- Real events stay on the device. Tests and examples use made-up data only, with no names.
- Notes are never sent to an AI model. Only the tags listed in the plan may be sent.
- Never put an API key in the app. Anyone with the app can read it.
- Findings are "possible patterns", never a cause, a diagnosis or medical advice.

## Code
- Plain JavaScript. `src/event.js` decides what an event may contain, and `src/cards.js` holds the cards. Do not repeat either elsewhere.
- Every screen works on phones and tablets, upright, sideways and in split screen, with large text and with VoiceOver and TalkBack. Use the window size, never the device model.
- Never create or edit `ios/` or `android/`. Native settings belong in `app.json`.
- Expo changes with every version. Read the installed package's own types in `node_modules/<package>/build/*.d.ts` instead of relying on memory.
- SQLite, random ids, audio and safe areas are already installed. For any other Expo library, use the exact version range in `node_modules/expo/bundledNativeModules.json`. Prefer libraries that work in Expo Go.

## Check your work
- `npm test` runs the tests. Replace native modules with mocks. Keep rules and calculations in plain functions so they can be tested alone.
- `npm run check` bundles both apps and finds broken imports.
- You have no simulator or device. List what a person must still try on a real phone or tablet.
