# 0003 — Firebase for identity, a service boundary for everything else

**Status:** accepted

## Context
Authentication and the user profile must be real. Vehicle telemetry, stations and routes have no backend yet.

## Decision
- Firebase Authentication (email/password and Google) and Cloud Firestore are used for real, through React Native Firebase. Firestore rules are least-privilege: each user reads and writes only their own profile document.
- Everything else goes through `infrastructure/api` (`requisicaoSimulada`), which resolves local data after a simulated latency. It is the only data boundary in the app, so replacing it with `fetch` against a real API does not touch screens or hooks.
- Password-reset responses do not reveal whether an account exists.
- End-to-end tests run against the Firebase Emulator Suite, never production.

## Consequences
- The simulated data is explicit and isolated instead of scattered through screens (the README says so).
- Native Firebase modules require a development build (no Expo Go), handled with Continuous Native Generation.
