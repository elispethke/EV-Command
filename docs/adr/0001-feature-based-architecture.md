# 0001 — Feature-based architecture

**Status:** accepted

## Context
The first version grouped files by technical type (`components/`, `screens/`, `store/`, `utils/`). Screens, their private components and their state ended up in different folders, so changing one feature touched many directories and nothing signalled what was shared and what was private.

## Decision
Organise `src/` by feature, with a thin shared layer:

- `app/` — composition root: providers, navigators, tab bar. The only place that knows every feature.
- `features/<name>/` — screens, components, hooks, store, services, data and types of one feature, exposed through an `index.ts`.
- `shared/` — only what at least two features use (design-system components, theme, hooks, types).
- `services/` — global infrastructure (API boundary, Firebase emulator wiring).

Rules: features import each other only through their `index.ts`; nothing imports from `app/`; a component moves to `shared/` only when a second feature needs it. Every component is a folder with `Component.tsx`, `.styles.ts`, `.types.ts` and `index.ts`.

## Consequences
- A feature can be read, tested and deleted as a unit.
- A cross-feature dependency is visible in an import (e.g. `home` reads the battery from `charging`).
- More files and folders than a flat layout. The convention is the price for predictability.
- Cyclic dependencies are easy to introduce through barrels; the current graph has none (checked when restructuring).
