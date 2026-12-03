<div align="center">

# ⚡ EV Command

**A premium mobile companion for electric-vehicle owners.**
Find charging stations on a live map, watch a charge session in real time, plan a route and track your energy usage.

![React Native](https://img.shields.io/badge/React_Native-0.88-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth_%2B_Firestore-FFCA28?logo=firebase&logoColor=black)
![Tests](https://img.shields.io/badge/unit_tests-64_passing-2EA44F)
![E2E](https://img.shields.io/badge/E2E-Maestro-6E5CFF)

<img src="docs/screenshots/overview.jpg" alt="EV Command screens: splash, home, charging session, stations map and analytics" width="100%">

</div>

---

## Highlights

- **Cinematic onboarding.** A photo-based splash with motion and a *slide-to-enter* control where the car itself is the slider handle.
- **Real authentication.** Email/password and Google Sign-In on Firebase Auth, with a Firestore user profile and route gating, so there is no flash of the wrong screen while the session is being verified.
- **Charging session that feels alive.** Energy ring, waves, particles and beam run on the UI thread with Reanimated and SVG, driven by one shared progress value. Power tapering and remaining-time estimates come from pure, tested functions, and reduced motion is respected.
- **Real maps and a real route.** Stations on Apple Maps (`react-native-maps`) with animated markers, and a Porto → Lisbon route drawn from real OSRM geometry.
- **Reactive analytics.** Catmull-Rom area charts that morph between period (week / month / year) and metric (efficiency / energy / cost), with touch scrubbing.
- **Complete profile area.** Edit profile, vehicle, notifications, preferences, security and help, with forms built on React Hook Form + Zod.
- **Tested.** Unit and component tests with Jest, plus end-to-end flows with Maestro running against the **Firebase Emulator Suite**, never against the production project.

## Screens

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/splash.jpg" width="190"><br><sub><b>Splash</b></sub></td>
    <td align="center"><img src="docs/screenshots/login.jpg" width="190"><br><sub><b>Login</b></sub></td>
    <td align="center"><img src="docs/screenshots/register.jpg" width="190"><br><sub><b>Create account</b></sub></td>
    <td align="center"><img src="docs/screenshots/home.jpg" width="190"><br><sub><b>Home</b></sub></td>
    <td align="center"><img src="docs/screenshots/charging.jpg" width="190"><br><sub><b>Charging session</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/stations.jpg" width="190"><br><sub><b>Stations</b></sub></td>
    <td align="center"><img src="docs/screenshots/route.jpg" width="190"><br><sub><b>Route planner</b></sub></td>
    <td align="center"><img src="docs/screenshots/analytics.jpg" width="190"><br><sub><b>Analytics</b></sub></td>
    <td align="center"><img src="docs/screenshots/profile.jpg" width="190"><br><sub><b>Profile</b></sub></td>
    <td></td>
  </tr>
</table>

> Vehicle, station and consumption data are **simulated** (see the `data/` folder of each feature). Authentication and the user profile are real Firebase services.

## Tech stack

| Area | Choice |
| --- | --- |
| App | React Native 0.88 with Expo SDK 58 (dev client, prebuild), React 19, TypeScript |
| Navigation | React Navigation 7 (native stack + bottom tabs) |
| State | Zustand (client state), TanStack Query (server state) |
| i18n | i18next + react-i18next (English, Portuguese) |
| Forms and validation | React Hook Form + Zod |
| Animation and graphics | Reanimated 4, Gesture Handler, `react-native-svg` |
| Maps | `react-native-maps` |
| Backend | Firebase Auth (email/password + Google) and Cloud Firestore, via React Native Firebase |
| Quality | Jest + React Native Testing Library, ESLint, Prettier, `tsc --noEmit`, GitHub Actions CI, Git hooks (Conventional Commits) |
| E2E | Maestro against the Firebase Emulator Suite |
| Tooling | pnpm, single package at the repo root |

## Architecture

A single package at the repository root. **Folders are in English; files, components, hooks and stores are named in Portuguese** (e.g. `features/charging/screens/ChargingSessionScreen/TelaSessaoRecarga.tsx`), so the domain reads at a glance. The full "where is everything" guide, with old → new names, is in [`docs/MAPA-DE-PASTAS.md`](docs/MAPA-DE-PASTAS.md) (Portuguese).

```
ev-command/
├── src/
│   ├── app/               # composition root: App.tsx, providers/, navigation/ (navigators, tab bar)
│   ├── features/          # one folder per feature, each self-contained
│   │   ├── authentication/  # splash, login, sign-up, password reset, session + Firestore profile
│   │   ├── home/          # vehicle status and quick actions
│   │   ├── charging/      # live charge session (energy ring, waves, particles)
│   │   ├── stations/      # stations map and list
│   │   ├── route/         # route planner
│   │   ├── analytics/     # analytics charts
│   │   └── profile/       # profile, vehicle, preferences, security, help
│   ├── shared/            # reusable pieces: components, theme, i18n, config, hooks, utils, styles, types
│   ├── infrastructure/    # global plumbing: api/ (data boundary, QueryClient), firebase/ (emulators)
│   ├── assets/images/     # images shared by more than one feature
│   └── types/             # ambient type declarations
├── .maestro/  e2e.sh      # E2E flows (Maestro)
├── config/                # Firebase files (git-ignored)
├── docs/                  # ADRs, folder map, setup guide, screenshots
├── firestore.rules  firebase.json
└── app.json  app.config.js  eas.json  package.json  tsconfig.json  jest.config.js  …
```

Each feature owns everything it needs and exposes a small public API through its `index.ts`:

```
features/charging/
├── screens/       # ChargingSessionScreen/TelaSessaoRecarga.tsx
├── components/    # ChargingVisual/VisualRecarga.tsx, EnergyBeam/FeixeEnergia.tsx …
│                  #   (each folder: Nome.tsx + Nome.estilos.ts + Nome.tipos.ts + index.ts)
├── hooks/         # useSessaoRecarga, useSimulacaoRecarga
├── store/         # armazenamentoRecarga (Zustand)
├── data/ utils/ types/ constants/ images/
├── __tests__/     # the tests of this feature
└── index.ts
```

Imports use the `@/` alias (`@/shared/components`, `@/features/charging`). Features import each other only through their `index.ts`, and nothing imports from `app/`.

Design decisions are recorded in [`docs/adr`](docs/adr/README.md). Worth calling out:

- **Server state goes through one boundary.** Screens call `useConsulta…` hooks (TanStack Query) backed by each feature's `services/`; they render loading, error (with retry) and content states. Swapping the simulated data for a real API touches the service functions only.
- **Resilience.** A top-level `LimiteDeErro` (error boundary) catches render errors and offers a retry; `logger` is the single exit for logs and accepts a pluggable error reporter (`setErrorReporter`), so a monitoring service can be added without touching call sites.
- **Internationalization.** English and Portuguese with i18next and compile-time checked keys; switch it in Profile → Preferences.
- **Environments.** `development`, `staging` and `production` profiles in `eas.json` set `EXPO_PUBLIC_APP_ENV`, read through `shared/config`.
- **Business logic is pure and tested.** Charging power taper, ETA and geo calculations live in `utils/` folders with no React dependency.
- **One source of truth for the look.** All colors, spacing and type sizes come from `shared/theme`, every component keeps its styles in a `.estilos.ts` file built with `StyleSheet.create`, and screens are composed from shared components.
- **Session-gated navigation.** `app/navigation/NavegadorRaiz` renders the Auth or Main stack only after the session state is known.
- **Secure by default.** Firestore rules let each user read and write only their own profile, validate the document shape on create, forbid deletes, and deny everything else.

## Getting started

### Prerequisites

Node 20+, pnpm 10, Xcode with an iOS simulator, CocoaPods, and Java 17+ (for the Firebase emulators). A step-by-step walkthrough lives in [`docs/GUIA-FUNDACAO.md`](docs/GUIA-FUNDACAO.md) (in Portuguese).

### Install and run

The project uses **Expo (SDK 58) with Continuous Native Generation**: `ios/` and `android/` are generated by `expo prebuild` and are git-ignored. It cannot run in Expo Go (it uses native Firebase and Google Sign-In), so it runs as a development build.

```bash
pnpm install
# put your Firebase files in config/ (see below), then build the dev client once per device:

pnpm ios --device   # prebuild, build and install on a connected iPhone (omit --device for the simulator)

# day to day, from the project folder:
expo start --dev-client
```

Cloud builds with EAS (no local Xcode/Android Studio needed):

```bash
pnpm exec eas build --profile development --platform ios   # installable dev build (needs an Apple Developer account for devices)
```

### Firebase configuration

No Firebase keys or config files are committed. `GoogleService-Info.plist`, `google-services.json` and `.env*` are git-ignored.

To run against your own Firebase project:

1. Create a Firebase project and register an iOS app with bundle id `com.evcommand.app`.
2. Enable **Authentication** (email/password and Google) and **Firestore**.
3. Download `GoogleService-Info.plist` into `config/` (and `google-services.json` there too for Android). `app.config.js` wires them into the generated projects; on EAS, provide them through the `GOOGLE_SERVICES_PLIST` / `GOOGLE_SERVICES_JSON` file env vars.
4. Update `.firebaserc` with your project id and deploy the rules: `npx firebase-tools deploy --only firestore:rules`.

To run **without any real backend**, use the emulators:

```bash
npx -y firebase-tools@14 emulators:start --only auth,firestore --project ev-command-app
EV_EMULATOR=1 expo start --dev-client --clear
```

## Quality

```bash
pnpm typecheck       # TypeScript, no emit
pnpm lint            # ESLint
pnpm format:check    # Prettier
pnpm test            # unit, hook and component tests
pnpm test:coverage   # same, with a coverage report and thresholds
pnpm e2e      # Maestro flows against the emulators (needs a booted simulator)
```

CI (`.github/workflows/ci.yml`) runs typecheck, lint, format check, tests with coverage and an iOS Metro bundle on every push and pull request. `pnpm install` also points Git at `.githooks/`: a pre-commit hook runs the same static checks and a commit-msg hook enforces [Conventional Commits](https://www.conventionalcommits.org).

The E2E suite covers the splash and slide-to-enter, login validation and wrong credentials, registration validation, the full register → home → session persistence → logout → login journey (including a check of the stored Firestore profile), and password reset.

## Roadmap

- [ ] Replace simulated station and vehicle data with a real charging-network API
- [ ] Android build with Firebase config
- [ ] Push notifications for charge completion
- [x] CI pipeline running typecheck, lint, tests and a bundle check on every push
- [ ] Crash reporting (the `logger` accepts a reporter through `setErrorReporter`)

## Author

**Elis Pethke**, [@elispethke](https://github.com/elispethke)
