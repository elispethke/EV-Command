# 0005 — i18next with typed keys

**Status:** accepted

## Decision
`i18next` + `react-i18next`, with English as the base language and Portuguese as the second. The English resource object defines the key type, so `t('wrong.key')` fails `tsc`, and the Portuguese file is typed against it, so a missing key fails too (a test also asserts both languages have identical keys).

The device language is detected through `Intl`; `EXPO_PUBLIC_LOCALE` forces one (tests and E2E run in English). Users can switch language in Profile → Preferences. Validation messages and labels held in constants are stored as translation keys and translated when rendered, so changing the language updates them immediately. Counts use i18next plural forms.

## Consequences
- Adding a language means one new typed file.
- Strings that are not translated by design: the brand name, units (kWh, km) and simulated station/route names.
