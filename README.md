# Rail — mobile app

The actual Rail app: an Expo/React Native build for members and church staff. It keeps the web app's editorial discipline and local-first giving, but it is a native app rather than a web showcase.

## Run it

```bash
npm install
npx expo start
```

Expo Go works for the JavaScript-only feature set used here. For a development build or a store build, use EAS (`npx eas-cli@latest build`) or `npx expo run:ios` / `npx expo run:android` once native projects are generated. No `ios/` or `android/` directories are checked in; native behaviour lives in `app.json`.

Open with `npx expo start --ios`, `--android`, or `--web`. The deep-link scheme is `rail://`.

## What is in the app

- **Home** — the editorial entry point, the three sample flows (give, pledge, plan), and the staff ledger entry.
- **Give** — amount, review, recorded. State lives in the `step` URL parameter. A gift is only reviewed and written to this device; no payment is sent.
- **Activity** — local records with a fund filter held in the `fund` URL parameter. It shows loading, empty, error, and full states.
- **Account** — a local profile and preferences. No server account, no email sent. Theme choice (`system`, `light`, `dark`) is stored on the device.
- **Dashboard** — a pushed staff screen with `pastor`, `treasurer`, and `auditor` views selected by the `role` URL parameter. The ledger is a sample.

## Local persistence

AsyncStorage mirrors the web keys so behaviour is readable across platforms:

| Key | Contents |
| --- | --- |
| `rail-account` | Local member profile and reminder preference |
| `rail-theme-pref` | `system`, `light`, or `dark` |
| `rail-mode` | Legacy light/dark value, read as a fallback only |
| `rail-receipts` | Locally recorded gift entries |
| `rail-demo-saved` | Reserved for demo state compatibility |

Nothing is transmitted. A recorded gift is a local note, not proof of payment.

## Design system

Tokens are typed in `src/theme/tokens.ts` and shared through `useRailTheme()` / `makeRailStyles()`. Green and ivory carry the interface; gold marks selection and state. Newsreader is the display face, Inter the body face. Radii are `10 / 16 / 22 / 999`, spacing steps are 4pt, and motion is limited to documented micro/standard durations. Light and dark are separate colour maps, never an inverted one.

The Hallmark app-screen discipline applies: no eyebrow or tracked-caps labels, no invented metrics or proof, focus and pressed states on every control, and four states on every data region. Figures shown in the app come from the built web product's samples.

## Layout

```
src/app/                 Expo Router routes and layouts
src/screens/             Screen implementations
src/components/          Shared controls and the ledger panel
src/lib/                 AsyncStorage-backed account and receipt logic
src/theme/               Tokens, theme provider, style map
```

State that the web app keeps in query strings stays in Expo Router URL params: `step`, `fund`, and `role`. Clearing a param sets it to `undefined`, which removes it from the URL.

## Checks

```bash
npx expo install --fix
npx expo-doctor
npx tsc --noEmit
npx expo lint
npx expo export --platform ios
```

Run lint and typecheck before calling a change done.
