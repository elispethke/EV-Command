#!/usr/bin/env bash
# E2E com Maestro contra o Firebase Emulator Suite. Pré-requisitos: simulador iOS aberto com o app instalado
# (`pnpm ios`), Maestro e Java instalados. O Metro é iniciado com EV_EMULATOR=1 (o app aponta para os emuladores).
set -euo pipefail
cd "$(dirname "$0")"
ROOT="$(cd ../.. && pwd)"
export PATH="$HOME/.maestro/bin:$PATH"

pkill -f "expo start" 2>/dev/null || true
CI=1 EV_EMULATOR=1 EXPO_PUBLIC_LOCALE=en pnpm exec expo start --dev-client --port 8081 --clear > /tmp/ev-metro-e2e.log 2>&1 &
METRO_PID=$!
trap 'kill $METRO_PID 2>/dev/null || true' EXIT
sleep 15

cd "$ROOT"
npx -y firebase-tools@14 emulators:exec --only auth,firestore --project ev-command-app \
  "cd apps/mobile && maestro test .maestro --format junit --output .maestro/report.xml"
