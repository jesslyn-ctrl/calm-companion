# Calm Companion

A local, screen-free helper for a household that supports an autistic person. They hand over a printed card, a caregiver taps the matching button on their own phone, and over time the log shows possible triggers and what seemed to help.

**Status: starter version.** The page shows the six cards, but nothing is saved yet. See `docs/TASKS.md` for what comes next.

## Run it

```sh
npm install
npm start      # http://127.0.0.1:4310
npm test
```

It works only on this computer for now. Phones can connect once the PIN exists.

## Privacy

- No audio is ever saved or uploaded.
- Real events stay in `data/` on this computer and are not added to Git.
- Notes are never sent to an AI model.

This is not a medical device. It does not diagnose, and it does not replace advice from a doctor or therapist.
