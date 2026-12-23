# 0013. Bring sounds to the phone as a file

**Status:** Proposed
**Date:** 2026-12-23

## The situation

The laptop and the phone are separate devices, and there is no server.

## The decision

The listener saves the same kind of file as an export, and the caregiver imports it, for example once a day.

## What else was considered

- **Over the home Wi-Fi:** automatic, but the devices must find and trust each other, and phones limit it.
- **Through a cloud service:** automatic everywhere, but private data would leave the home.

## What follows from it

- No new code is needed on the phone beyond import.
- It is a daily chore. If nobody does it after two weeks, try home Wi-Fi.
- Sounds arrive late, so they cannot be used during an episode.
