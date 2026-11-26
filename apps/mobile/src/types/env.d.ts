// `process.env.EV_EMULATOR` é substituído em build pelo babel (transform-inline-environment-variables).
declare const process: { env: { EV_EMULATOR?: string } };
