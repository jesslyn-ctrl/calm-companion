# Calm Companion

An iPhone, iPad and Android app for a household that supports an autistic person. They hand over a printed card, a caregiver taps the matching button, and over time the app shows possible triggers and what seemed to help.

**Status: early version.** Tapping one of the six cards saves it on the device, and a wrong tap can be marked as a mistake. Calm mode, the summary and story books are not built yet. See [the tasks](docs/TASKS.md) for what comes next.

## Try it on a phone or tablet

1. Install **Expo Go** from the App Store or Google Play.
2. Connect the device and this computer to the same Wi-Fi.
3. Run:

```sh
npm install
npm start
```

4. Scan the QR code with the Camera app (iPhone, iPad) or inside Expo Go (Android).

Expo Go is for trying the app while it is being built. The finished app is installed by itself and does not need this computer.

Use Node 22, 24 or 26. Other versions may work but show a warning.

## Checks

```sh
npm test
npm run check   # bundles the iOS and Android apps
```

## Documents

- [Plan](docs/PLAN.md), [architecture](docs/ARCHITECTURE.md), [privacy](docs/PRIVACY.md) and [visual design](docs/VISUAL_DESIGN.md)
- [A spec for each feature](docs/specs/README.md)
- [Decision records](docs/adr/README.md)

## Privacy

- Events stay on the device. There is no account and no server.
- The app does not ask for the microphone.
- Notes are never sent to an AI model.

This is not a medical device. It does not diagnose, and it does not replace advice from a doctor or therapist.

## License

[MIT](LICENSE)
