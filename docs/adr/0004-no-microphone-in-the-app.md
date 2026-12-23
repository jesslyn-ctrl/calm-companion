# 0004. The app never uses the microphone

**Status:** Accepted
**Date:** 2026-12-23

## The situation

Knowing which sounds came before an episode would help. But a phone that listens at home is a serious privacy risk, and phones limit listening in the background.

## The decision

The app never asks for the microphone, and Android's permission is blocked in `app.json`. Listening is an optional, separate program on a laptop. It keeps no audio and recognises only kinds of sounds.

## What else was considered

- **Listening on the phone:** one device less, but unreliable in the background and hard to trust.
- **Recognising feelings from the voice:** not reliable, and a confident wrong answer could do harm.
- **Recording a family member to read the books:** comforting, but it would need the microphone.

## What follows from it

- The app is complete without the listener.
- Sounds need a way to reach the phone ([0013](0013-listener-to-phone.md)).
- The listener makes mistakes, so a person confirms each sound before it counts.
