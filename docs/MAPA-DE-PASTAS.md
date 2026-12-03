# Mapa de pastas — onde está cada coisa

O app é um **pacote único na raiz** (sem monorepo). Tudo do código fica em `src/`.
**Todas as pastas têm nome em inglês** (`features`, `components`, `screens`, `authentication`…). **Os arquivos têm nome em português** (`TelaLogin.tsx`, `useSessaoRecarga.ts`…). Por isso cada componente fica numa pasta em inglês com o arquivo em português dentro: `components/Button/Botao.tsx`.

## Visão geral

```
ev-command/
├── src/                 código do app (veja abaixo)
├── .maestro/ e2e.sh     testes E2E (Maestro) contra os emuladores do Firebase
├── config/              GoogleService-Info.plist e google-services.json (não vão para o Git)
├── docs/                README dos ADRs, guia de fundação, screenshots e este mapa
├── .github/workflows/   CI (typecheck, lint, format, testes e bundle iOS)
├── .githooks/           pre-commit (checagens) e commit-msg (Conventional Commits)
├── firebase.json  firestore.rules  .firebaserc     Firebase (regras e emuladores)
├── app.json  app.config.js  eas.json  index.js     configuração Expo / EAS e ponto de entrada
└── package.json  tsconfig.json  babel.config.js  metro.config.js  jest.config.js  .eslintrc.js
```

`ios/` e `android/` não existem no Git: são gerados por `expo prebuild`.

## Dentro de `src/`

| Pasta | O que tem | Quando mexer |
| --- | --- | --- |
| `app/` | `App.tsx`, `providers/` (React Query, SafeArea, ErrorBoundary), `navigation/` (navegadores e barra de abas) | ao criar uma rota ou provider |
| `features/` | uma pasta por funcionalidade, cada uma completa | quase sempre |
| `shared/` | o que mais de uma feature usa: `components/`, `theme/`, `i18n/`, `config/`, `hooks/`, `utils/`, `styles/`, `types/` | ao criar algo genérico |
| `infrastructure/` | `api/` (cliente e QueryClient), `firebase/` (emuladores, só E2E) | ao trocar os dados simulados por uma API real |
| `assets/images/` | imagens usadas por mais de uma feature | ao adicionar uma imagem comum |
| `types/` | declarações globais (`env.d.ts`) | raramente |

## Dentro de cada feature (`src/features/<feature>/`)

| Pasta | Conteúdo |
| --- | --- |
| `screens/` | as telas (`LoginScreen/TelaLogin.tsx`, `SplashScreen/TelaSplash.tsx`…), cada uma em sua pasta |
| `components/` | componentes só dessa feature |
| `hooks/` | lógica de tela em hooks (`useLogin`, `useSessaoRecarga`…) |
| `services/` | chamadas e acesso a dados (Firebase, API simulada) |
| `store/` | estado local do app (Zustand) |
| `schemas/` | validação de formulários (Zod) |
| `types/` · `constants/` · `utils/` · `data/` · `images/` | tipos, constantes, funções puras, dados simulados e imagens da feature |
| `__tests__/` | testes da feature |
| `index.ts` | a API pública: o que as outras features podem importar |

Cada componente ou tela é uma pasta com quatro arquivos: `Nome.tsx` (o componente), `Nome.estilos.ts` (StyleSheet), `Nome.tipos.ts` (tipos das props) e `index.ts`.

## As features

| Pasta | Para que serve | Telas (pasta → arquivo) |
| --- | --- | --- |
| `authentication` | entrar no app: abertura, login (e-mail e Google), cadastro, recuperar senha, sessão e perfil no Firestore | `SplashScreen/TelaSplash`, `LoginScreen/TelaLogin`, `RegisterScreen/TelaCadastro`, `ForgotPasswordScreen/TelaEsqueciSenha` |
| `home` | painel do carro: bateria, autonomia e ações rápidas | `HomeScreen/TelaInicio` |
| `charging` | "recarga": acompanhar uma sessão de recarga em tempo real (anel de energia, ondas, partículas) | `ChargingSessionScreen/TelaSessaoRecarga` |
| `stations` | mapa e lista de estações de recarga com filtro de potência | `StationsScreen/TelaEstacoes` |
| `route` | planejador de rota Porto → Lisboa | `RoutePlannerScreen/TelaRota` |
| `analytics` | gráficos de consumo, energia e custo por período | `AnalyticsScreen/TelaAnalises` |
| `profile` | conta, veículo, notificações, preferências, segurança e ajuda | `ProfileScreen/TelaPerfil`, `EditProfileScreen/TelaEditarPerfil`, `MyVehicleScreen/TelaMeuVeiculo`, `NotificationsScreen/TelaNotificacoes`, `PreferencesScreen/TelaPreferencias`, `SecurityScreen/TelaSeguranca`, `HelpScreen/TelaAjuda` |

**Procurando a Splash?** `src/features/authentication/screens/SplashScreen/TelaSplash.tsx`. O fundo com a foto do carro é `components/AuthBackground/FundoAutenticacao.tsx`, o controle de deslizar é `components/SlideToEnter/DeslizeParaEntrar.tsx` e o tempo de abertura está em `hooks/useTransicaoSplash.ts`. A foto fica em `images/carro-splash.jpg`.

## Compartilhado (`src/shared/components/`)

Pasta em inglês → arquivo em português.

| Pasta | Arquivo | Uso |
| --- | --- | --- |
| `Button/` | `Botao` | botão padrão |
| `Card/` | `Cartao` | cartão com fundo e borda |
| `Chip/` | `Etiqueta` | filtro/etiqueta selecionável |
| `AppText/` | `Texto` | texto com as variantes da tipografia |
| `ScreenHeader/` | `CabecalhoTela` | título e botão voltar |
| `SegmentedControl/` | `ControleSegmentado` | seletor de períodos/métricas |
| `SmoothChart/` | `GraficoSuave` | gráfico de área com curva suave |
| `AnimatedPercent/` | `PercentualAnimado` | número que anima |
| `TrendBadge/` | `IndicadorTendencia` | seta de alta/queda com percentual |
| `StationMarker/` | `MarcadorEstacao` | marcador de estação no mapa |
| `GradientFade/` | `DegradeSuave` | degradê para escurecer bordas |
| `LoadingState/` · `ErrorState/` | `EstadoCarregando` · `EstadoErro` | estados de dados |
| `ErrorBoundary/` | `LimiteDeErro` | captura erros de renderização |

Ficam em inglês de propósito: `theme/` (`colors`, `spacing`, `radius`, `typography`), `logger`, `index.ts`, os campos dos dados (`Estacao.power`) e as chaves de tradução (`auth.splash.tagline`).

## Antes → depois

| Antes | Agora |
| --- | --- |
| `apps/mobile/` | raiz do projeto |
| `features/route-planner` | `features/route` |
| `services/` (global) | `infrastructure/` |
| `__tests__/` (pasta única) | `__tests__/` dentro de cada feature, e em `shared/` e `app/` |
| nomes de arquivos, componentes e hooks em inglês (`Button.tsx`, `useLogin`) | em português (`Botao.tsx`, `useLogin`), dentro das mesmas pastas em inglês |
| `*.styles.ts` · `*.types.ts` · `*.constants.ts` | `*.estilos.ts` · `*.tipos.ts` · `*.constantes.ts` |

## Imports

O alias `@/` aponta para `src/`: `@/shared/components/Button`, `@/features/charging`. Uma feature só importa outra pelo `index.ts` dela, e nada importa de `app/`.
