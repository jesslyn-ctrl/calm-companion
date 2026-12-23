# 0001. Build a native app with Expo

**Status:** Accepted
**Date:** 2026-12-23

## The situation

The first plan was a web page on the caregiver's phone. It must work on iPhone, iPad and Android, with no internet, and open in a second.

## The decision

One Expo and React Native project in plain JavaScript. No web version and no web views in the app. Native settings live in `app.json`; `ios/` and `android/` are never edited by hand.

## What else was considered

- **A web page:** quick to make, but weaker offline, with less reliable storage and sound.
- **Two separate native apps:** the best fit for each system, but twice the work for one household.

## What follows from it

- Prefer libraries that work in Expo Go, so it is easy to try.
- Expo changes with each version, so read the installed types.
- Installing on an iPhone needs Apple's paid programme.
