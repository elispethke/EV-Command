// API pública da feature: o que os outros módulos podem importar.
export { ForgotPasswordScreen } from './screens/ForgotPasswordScreen';
export { LoginScreen } from './screens/LoginScreen';
export { RegisterScreen } from './screens/RegisterScreen';
export { SplashScreen } from './screens/SplashScreen';
export { useAuthBootstrap } from './hooks/useAuthBootstrap';
export { useAuthStore } from './store/authStore';
export { useIdentityStore } from './store/identityStore';
export { signOut } from './services/authService';
export type { AuthUser, ButtonStatus, UserIdentity } from './types';
