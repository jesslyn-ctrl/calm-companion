# Plan

A real app for iPhone, iPad, Android phones and Android tablets, from one Expo and React Native project. It is not web based.

This page is the overview. Each feature has its own [spec](specs/README.md), the parts are described in [ARCHITECTURE.md](ARCHITECTURE.md), and the reasons for important choices are in the [decision records](adr/README.md).

## Who uses it
- **The person being supported** points to or hands over one of six printed cards, and can read printed books together with a caregiver. No screen.
- **Caregivers** use the app on their own phone or tablet.

## Parts
1. **Cards:** Break / Quiet (blue), Water (light blue), Hungry / Snack (green), Too Loud (orange), Hurt / Uncomfortable (red), Help / Hug (purple). Always kept in the same spot, and introduced during calm moments.
2. **App:** six matching buttons, calm mode with a timer, and quick tags after an episode: intensity 1–3, what helped, and an optional short note.
3. **Saved events:** a SQLite database on the device, only ever added to. `src/event.js` is the format. Works with no internet and no computer.
4. **Summary:** simple counts, made without AI.
5. **Weekly report:** optional. AI looks for possible patterns, behind fixed checks. The app does the counting.
6. **Sharing between caregivers:** a file at first, automatic syncing later if it is needed.
7. **Sound listener:** optional and last. A separate Python program on a laptop. The app must be useful without it. A caregiver confirms each sound before it counts.
8. **Story books:** a 10-page picture book about something that is coming up, checked by a caregiver, then printed and folded. Books are built into the app. AI drafts are optional.
9. **Reading aloud:** the app reads a checked book while the person holds the paper one.

## Screens
- Upright phone: two columns. Sideways phone and tablets: three columns. The window's width decides, so split screen works too.
- Four tabs: Cards, Stories, Recent and Summary.
- Buttons are large, text follows the device's text size, and colour is never the only signal.

## Calm mode
- A caregiver starts and stops it. It never starts by itself.
- The sound comes from a file included in the app, so it works offline.
- Starting and stopping are both saved.

## Hurt comes first
When "Hurt / Uncomfortable" is tapped, the app suggests checking for pain or illness before looking for noise triggers. Reports say the same when "Hurt" appears often. The app gives no diagnosis or treatment.

## Protecting the data
- An optional lock uses the device's own Face ID, fingerprint or passcode.
- Android's automatic cloud backup is off. What iPhone backups include must be decided in the design.
- A caregiver can export everything to a file and can delete everything, with a clear confirmation.

## Checks before any AI call
1. **Tags and choices only.** The weekly report may send event ids, event type, card, time, length, intensity and what helped. A book draft may send the event, who will be there and what can help, each from a fixed list. Never send notes, sounds or typed text.
2. **Enough data.** Always show counts. Look for patterns only with at least 15 episodes across at least 7 different days. This is a starting value, not a scientific threshold.
3. **Checked output.** Refuse a reply that does not match the expected format.
4. **Real evidence.** Every claim lists event ids. Code checks that each id exists and was in the data that was sent, then counts the matching events itself.
5. **Careful words.** Say "possible pattern" and show how many events support it. Compare what helped only between episodes of the same intensity, because the fastest strategy may simply have been used for milder ones.

An app cannot keep an API key secret, so the AI call needs a small service of its own. Gemini is [proposed](adr/0007-gemini.md) as the provider. Where the service runs is not decided yet.

## Sound listener
- Phones limit apps that listen in the background, so this stays on a laptop.
- It works in memory only and writes no audio files.
- Loudness is relative to the microphone's maximum, not a true sound level.
- It will make mistakes. Its events are shown separately from what caregivers saved.
- Everyone in the home knows when it is on, and can switch it off.

## Installing the finished app
- **iPhone and iPad:** needs Apple's paid developer program for TestFlight or the App Store.
- **Android:** an APK file can be installed directly. Google Play is optional and has a one-time fee.
- Builds can run on Expo's cloud service or on this Mac with Xcode and Android Studio. The cloud service receives the code, never the family's events.

## Changes from the first plan
- A real app replaces the web page, and each device stores its own events.
- Notes stay on the device. The first plan removed names by pattern, which misses some.
- Patterns need more than five events.
- A pain check and a clear "not medical advice" message were added.
- Story books, reading aloud and confirming sounds were added.
- The look changed to pastel picture cards.
- Event ids are random, because two events can happen in the same second.
- The note-tagging agent is dropped. Caregivers already pick tags, and notes are not sent.
