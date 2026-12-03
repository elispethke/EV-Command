# 0002 — Zustand for client state, TanStack Query for server state

**Status:** accepted

## Context
The app has two kinds of state: UI/session state that only exists on the device (charge-session simulation, preferences, session), and data that conceptually lives on a server (stations, analytics).

## Decision
- **Zustand** for client state: small stores per feature, no providers, selectors avoid re-renders.
- **TanStack Query** for server state: caching, loading/error states, retries and refetching come from the library instead of hand-written `useEffect` + `useState`.
- **React Hook Form + Zod** for forms: Zod schemas are the single source of validation and of the form types.

Screens never fetch directly. A feature's `services/` function (e.g. `buscarEstacoes`) returns a promise, a `useConsulta…` hook wraps it with TanStack Query, and the screen renders `EstadoCarregando`, `EstadoErro` or the content.

## Consequences
- Switching from simulated data to a real API changes the service functions only.
- `keepPreviousData` keeps the old chart on screen while a new period loads, so the animated morph between curves is preserved.
- Two state libraries to learn; the boundary between them (device vs. server) is easy to explain and keeps each small.
