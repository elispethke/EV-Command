# E2E (Maestro)

Rodam contra o **Firebase Emulator Suite** (Auth + Firestore), nunca contra o projeto real.

Pré-requisitos: simulador iOS aberto com o app instalado, Maestro (`~/.maestro/bin`) e Java 17+.

```bash
pnpm e2e   # sobe o Metro com EV_EMULATOR=1, liga os emuladores, roda os fluxos e gera .maestro/report.xml
```

Fora do escopo (exige conta Google real): login com Google — testar no aparelho.
