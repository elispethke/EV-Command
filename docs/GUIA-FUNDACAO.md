# EV Command — guia da fundação (comandos, em ordem)

Só comandos e decisões de infraestrutura, sem código do app. Versões reais usadas no projeto.
Ambiente: macOS, Node 20+, Xcode, simulador iPhone 17 Pro, pnpm 10.

## 0. Ferramentas na máquina
1. Node.js: `node -v`
2. pnpm: `npm i -g pnpm@10.18.3` (ou `corepack enable`)
3. CocoaPods: `brew install cocoapods`
4. Para o pod install não quebrar: `export LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8`
5. Java 17+: `brew install openjdk@17` (para os emuladores do Firebase)
6. Maestro: `curl -fsSL https://get.maestro.mobile.dev | bash` e `maestro --version` (usado: 2.11.0)
7. Xcode + simulador: `xcrun simctl list devices`

## 1. Monorepo
1. `mkdir ev-command && cd ev-command && git init`
2. `pnpm init` (campo `"private": true` e `"packageManager": "pnpm@10.18.3"`)
3. Arquivo `pnpm-workspace.yaml` com `packages: ["apps/*"]`
4. Arquivo `.npmrc` com `node-linker=hoisted` (o Metro/Pods do React Native não resolvem o layout padrão do pnpm)
5. `.gitignore`: node_modules, .DS_Store, *.log, .pnpm-store, GoogleService-Info.plist, google-services.json, .env, .env.*, .firebase/, firebase-debug.log, .maestro/report.xml
6. Scripts na raiz: `mobile`, `typecheck`, `lint`, `test` (todos delegando ao app)

## 2. App React Native (CLI, TypeScript)
1. `mkdir apps && cd apps`
2. `npx @react-native-community/cli@latest init EvCommand --directory mobile --pm npm --skip-install`
   (o `--pm npm --skip-install` evita o erro do CLI com pnpm)
3. `cd ..` e `pnpm install` (na raiz)
4. Pods: `cd apps/mobile/ios && pod install && cd ..`
5. Primeiro build: `pnpm --filter EvCommand ios --simulator "iPhone 17 Pro"`
6. Metro à parte (recomendado): `pnpm --filter EvCommand exec react-native start --reset-cache`
7. Apagar o `App.tsx` do template e apontar o `index.js` para `./src/app/App`

Versões: react-native 0.88.1, react 19.3.0, typescript 6.

## 3. Metro no monorepo
1. No `metro.config.js`: `watchFolders` = raiz do workspace; `resolver.nodeModulesPaths` = node_modules do app + da raiz.

## 4. Dependências do app (todas com `pnpm add` dentro de `apps/mobile`)
**Navegação**
- `pnpm add @react-navigation/native @react-navigation/bottom-tabs @react-navigation/native-stack react-native-screens react-native-safe-area-context`

**Estado e dados**
- `pnpm add zustand @tanstack/react-query`

**Formulários e validação**
- `pnpm add react-hook-form zod @hookform/resolvers`

**UI, gráficos e ícones**
- `pnpm add react-native-svg lucide-react-native`

**Animação e gestos**
- `pnpm add react-native-reanimated react-native-worklets react-native-gesture-handler`
- Babel: o plugin `react-native-worklets/plugin` deve ser o ÚLTIMO da lista de plugins.
- Depois de mexer no babel: reiniciar o Metro com `--reset-cache`.

**Mapas**
- `pnpm add react-native-maps` (Apple Maps no iOS, sem chave)

**Firebase e Google**
- `pnpm add @react-native-firebase/app @react-native-firebase/auth @react-native-firebase/firestore @react-native-google-signin/google-signin`

**Dev (build e testes)**
- `pnpm add -D @babel/plugin-transform-export-namespace-from babel-plugin-transform-inline-environment-variables`
- `pnpm add -D @testing-library/react-native` (os de Jest, ESLint, TypeScript e Prettier já vêm no template)

Depois de instalar libs nativas, SEMPRE: `cd apps/mobile/ios && pod install` e refazer o build do iOS.

## 5. Ajustes de build que foram necessários
1. Zod 4 no Metro: plugin `@babel/plugin-transform-export-namespace-from` no `babel.config.js`.
2. Firebase no iOS: `use_frameworks! :linkage => :dynamic` no Podfile.
3. Bundle ID: trocado de `org.reactjs.native.example.EvCommand` para `com.evcommand.app` (Xcode > Signing & Capabilities, ou no `project.pbxproj`).
4. Firebase: `FirebaseApp.configure()` no AppDelegate; `GoogleService-Info.plist` adicionado ao target do Xcode (fora do Git).
5. Google Sign-In: URL scheme = `REVERSED_CLIENT_ID` do plist (Info.plist > URL Types) e tratamento da URL no SceneDelegate.
6. Mapas: nada além do pod install.

## 6. Firebase (tudo via CLI, exceto o que está marcado)
Usa `npx firebase-tools@latest` (não precisa instalar global).
1. Login (abre o navegador): `npx firebase-tools@latest login`
2. Listar projetos: `npx firebase-tools@latest projects:list`
3. Criar projeto (o ID precisa ser único no mundo): `npx firebase-tools@latest projects:create ev-command-app --display-name "ev-command"`
4. Registrar o app iOS: `npx firebase-tools@latest apps:create IOS "EV Command iOS" --bundle-id com.evcommand.app --project ev-command-app`
5. Baixar o plist: `npx firebase-tools@latest apps:sdkconfig IOS <APP_ID> --project ev-command-app` (salvar como `ios/EvCommand/GoogleService-Info.plist`; remover as linhas de log antes do `<?xml`)
6. **No Console (manual):** Firestore > Criar banco de dados (modo produção, região eur3).
7. **No Console (manual):** Authentication > Vamos começar > ativar E-mail/senha e Google.
8. Depois de ativar o Google: baixar o plist de novo (agora traz CLIENT_ID e REVERSED_CLIENT_ID).
9. Arquivos na raiz: `.firebaserc`, `firebase.json` (rules + emuladores), `firestore.rules`
10. Publicar as regras: `npx firebase-tools@latest deploy --only firestore:rules --project ev-command-app`
11. Conferir usuários: `npx firebase-tools@latest auth:export /tmp/u.json --format=json --project ev-command-app`

## 7. Imagens e assets
1. Fotos em `apps/mobile/src/assets/images/` (jpg).
2. Recorte/ajuste de imagem foi feito com Python + Pillow (`pip install pillow`).
3. Rota real dos mapas: API pública do OSRM (`curl` na rota Porto→Lisboa, salvo como arquivo estático no projeto).

## 8. Qualidade (dia a dia)
1. Tipos: `pnpm typecheck`
2. Lint: `pnpm lint`
3. Testes unitários: `pnpm test`
4. Um arquivo só: `pnpm --filter EvCommand exec jest __tests__/nome.test.tsx`
5. Setup do Jest: `jest.config.js` (preset do RN, `transformIgnorePatterns` com os pacotes ESM, `moduleNameMapper` do lucide) e `jest.setup.js` (mocks de Reanimated, safe-area, gesture-handler e react-native-maps; o mock oficial do Reanimated 4 não funciona no Jest).
6. RNTL v14: `render` e `fireEvent` são assíncronos (usar `await`).

## 9. E2E com Maestro + Firebase Emulator
1. Os emuladores precisam do Java 17+ e de `firebase-tools@14` (o 15 exige Java 21): `npx -y firebase-tools@14 emulators:start --only auth,firestore --project ev-command-app`
2. O app só aponta para os emuladores quando o Metro sobe com a variável: `EV_EMULATOR=1 pnpm --filter EvCommand exec react-native start --reset-cache`
   (mecanismo: plugin `babel-plugin-transform-inline-environment-variables` + um módulo que conecta Auth/Firestore ao `localhost` 9099/8080)
3. Pasta `apps/mobile/.maestro/` com: `config.yaml`, `flows/`, `subflows/`, `scripts/` (JS que gera e-mail único e confere o perfil no Firestore Emulator)
4. Rodar um fluxo: `maestro test .maestro/flows/01_splash_enter_login.yaml`
5. Rodar todos: `maestro test .maestro --format junit --output .maestro/report.xml`
6. Tudo de uma vez (Metro com emulador + emuladores + Maestro): `pnpm --filter EvCommand e2e` (script `e2e.sh` que usa `firebase emulators:exec`)
7. Depois do E2E: reiniciar o Metro SEM `EV_EMULATOR`, senão o app fica falando com os emuladores desligados ("No connection").
8. Dicas que custaram tempo: fechar o teclado com `pressKey: Enter` entre campos; senhas em E2E precisam de `textContentType` neutro para o iOS não abrir "Usar Senha Forte"; o 1º fluxo precisa de timeout longo (Metro empacotando a frio).
9. Fora do E2E: login com Google (exige conta real; testar no aparelho).

## 10. Simulador e depuração
1. Instalar/abrir: `xcrun simctl launch booted com.evcommand.app`
2. Fechar: `xcrun simctl terminate booted com.evcommand.app`
3. Logs do app: `xcrun simctl spawn booted log show --last 2m --info --debug --predicate 'process == "EvCommand"' --style compact`
4. Erro "Rendered more hooks…" depois de editar: é fast-refresh, relançar o app.
5. Erro de Worklets/bytecode: reiniciar o Metro com `--reset-cache`.

## 11. Git
1. Commits pequenos por entrega (feat/fix/test/chore).
2. Nunca versionar o plist, `.env` e chaves.

## Ordem sugerida para você refazer
Ferramentas → monorepo → app RN → Metro → dependências (por grupo, com pod install) → ajustes de build → Firebase → qualidade (Jest) → emuladores + Maestro.
