# 08. App lock

**Status:** Not designed yet
**Needs first:** 02

## Why

The app holds private health information on a phone that others may pick up.

## What the caregiver sees

- A switch in Settings, off at first.
- When it is on, the app asks for Face ID, fingerprint or the device passcode when opened.
- "Ask again after": straight away, 1 minute or 5 minutes.

## Rules

- Uses only the device's own lock. The app has no password of its own.
- Turning the switch on or off needs the lock to succeed first.
- **Cards must stay quick.** While locked, the six cards still work, but nothing already saved is shown.
- Content is hidden in the app switcher where the system allows it.

## Data

A setting only. Nothing about unlocking is saved.

## When something goes wrong

- The device has no passcode: explain that one must be set first, and leave the switch off.
- Face ID or fingerprint fails: offer the passcode.
- The device's lock is removed later: open the app and say that the lock is off.

## Not part of this

- Different access for different caregivers.
- Encrypting the database.

## Build plan

1. Add `expo-local-authentication`, and its Face ID message in `app.json`.
2. Write `needsUnlock(lastUnlocked, now, delay)` as a plain function.
3. Add the lock screen with working cards, and the setting.
4. Hide content in the app switcher.

## Tests

- When it asks again, for each delay.
- Failed, cancelled and unavailable checks.
- While locked, a card can be saved but Recent cannot be opened.

## Try on a real device

- Face ID, fingerprint and passcode, on iPhone and Android. Expo Go may not support Face ID, so use an installed build.
- Look at the app switcher on both systems.

## Still to decide

- Should cards work while the app is locked? *Suggested: yes, because a slow lock in a hard moment means nothing is recorded.*
