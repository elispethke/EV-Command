# 0001 — Feature-based architecture, single package

**Status:** accepted

## Context
The first version grouped files by technical type at the top level (`components/`, `screens/`, `store/`, `utils/`), and later lived inside a pnpm monorepo (`apps/mobile`) that had only one app. Screens, their private components and their state ended up in different folders, so changing one feature touched many directories and nothing signalled what was shared and what was private.

## Decision
The app is a single package at the repository root. `src/` is organised by feature, with a thin shared layer. All folders are in English; file, component, hook and store names are in Portuguese so the domain is obvious when reading the tree (full map in [`docs/MAPA-DE-PASTAS.md`](../MAPA-DE-PASTAS.md)).

- `app/` — composition root: `App.tsx`, `providers/`, `navigation/` (navigators and tab bar). The only place that knows every feature.
- `features/<feature>/` — everything one feature owns: `screens/`, `components/`, `hooks/`, `services/`, `store/`, `schemas/`, `types/`, `constants/`, `data/` (simulated data), `utils/`, `images/` and `__tests__/`, exposed through an `index.ts`. Features: `authentication`, `home`, `charging`, `stations`, `route`, `analytics`, `profile`.
- `shared/` — only what at least two features use (design-system `components/`, `theme/`, `i18n/`, `config/`, `hooks/`, `utils/`, `types/`).
- `infrastructure/` — global plumbing (API boundary and `QueryClient`, Firebase emulator wiring).
- `assets/images/` — images used by more than one feature (a feature's own images live in its `images/`).

Rules: features import each other only through their `index.ts`; nothing imports from `app/`; a component moves to `shared/` only when a second feature needs it. Every component is a folder (English name, e.g. `Button/`) with `Nome.tsx` (Portuguese, e.g. `Botao.tsx`), `Nome.estilos.ts` (styles), `Nome.tipos.ts` (types) and `index.ts`; tests live in the `__tests__/` of the feature they cover.

## Consequences
- A feature can be read, tested and deleted as a unit.
- A cross-feature dependency is visible in an import (e.g. `home` reads the battery from `charging`).
- More files and folders than a flat layout. The convention is the price for predictability.
- Cyclic dependencies are easy to introduce through barrels; the current graph has none (checked when restructuring).
