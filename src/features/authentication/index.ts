// API pública da feature: o que os outros módulos podem importar.
export { TelaEsqueciSenha } from './screens/ForgotPasswordScreen';
export { TelaLogin } from './screens/LoginScreen';
export { TelaCadastro } from './screens/RegisterScreen';
export { TelaSplash } from './screens/SplashScreen';
export { useInicializarAutenticacao } from './hooks/useInicializarAutenticacao';
export { useArmazenamentoAutenticacao } from './store/armazenamentoAutenticacao';
export { useArmazenamentoIdentidade } from './store/armazenamentoIdentidade';
export { sair } from './services/servicoAutenticacao';
export type { UsuarioAutenticado, StatusBotao, IdentidadeUsuario } from './types';
