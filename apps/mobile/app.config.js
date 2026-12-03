// Os arquivos do Firebase não ficam no Git. Localmente usamos os caminhos padrão;
// no EAS Build eles chegam por variáveis de ambiente do tipo "file" (ver README).
module.exports = ({ config }) => ({
  ...config,
  ios: {
    ...config.ios,
    googleServicesFile: process.env.GOOGLE_SERVICES_PLIST ?? './config/GoogleService-Info.plist',
  },
  android: {
    ...config.android,
    googleServicesFile: process.env.GOOGLE_SERVICES_JSON ?? './config/google-services.json',
  },
});
