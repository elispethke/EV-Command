import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithCredential,
  signInWithEmailAndPassword,
  signOut as fbSignOut,
  updateProfile,
} from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { i18n } from '@/shared/i18n';
import { logger } from '@/shared/utils/logger';
import { useArmazenamentoIdentidade } from '@/features/authentication/store/armazenamentoIdentidade';
import { UsuarioAutenticado } from '@/features/authentication/types/autenticacao.tipos';
import { salvarPerfilUsuario } from './servicoPerfilUsuario';

// No iOS o Google Sign-In lê CLIENT_ID do GoogleService-Info.plist automaticamente.
let googleConfigured = false;
function ensureGoogle() {
  if (!googleConfigured) {
    GoogleSignin.configure({});
    googleConfigured = true;
  }
}

export const aoMudarAutenticacao = (cb: (u: UsuarioAutenticado | null) => void) => onAuthStateChanged(getAuth(), cb);

export async function cadastrarComEmail(fullName: string, email: string, password: string) {
  const cred = await createUserWithEmailAndPassword(getAuth(), email.trim(), password);
  await updateProfile(cred.user, { displayName: fullName.trim() });
  // updateProfile não dispara onAuthStateChanged: sem isto a Home mostraria o nome antigo ("Driver").
  useArmazenamentoIdentidade.getState().setIdentity({ name: fullName.trim(), email: email.trim() });
  await salvarPerfilUsuario(cred.user, { fullName: fullName.trim(), provider: 'password' });
  return cred.user;
}

export async function entrarComEmail(email: string, password: string) {
  const cred = await signInWithEmailAndPassword(getAuth(), email.trim(), password);
  return cred.user;
}

export async function entrarComGoogle() {
  ensureGoogle();
  let res;
  try {
    res = await GoogleSignin.signIn();
  } catch (e) {
    // Erros nativos do Google (ex.: IN_PROGRESS, DEVELOPER_ERROR) viram códigos google/* legíveis.
    const code = (e as { code?: string }).code ?? 'unknown';
    logger.warn('GOOGLE_SIGNIN_ERROR', { code, error: String(e) });
    throw Object.assign(new Error(String(e)), {
      code: code === 'SIGN_IN_CANCELLED' || code === '-5' ? 'google/cancelled' : `google/${code}`,
    });
  }
  const idToken = res.type === 'success' ? res.data.idToken : null;
  if (!idToken) throw Object.assign(new Error('cancelled'), { code: res.type === 'cancelled' ? 'google/cancelled' : 'google/no-id-token' });
  const cred = await signInWithCredential(getAuth(), GoogleAuthProvider.credential(idToken));
  await salvarPerfilUsuario(cred.user, { fullName: cred.user.displayName ?? '', provider: 'google.com' });
  return cred.user;
}

// Não revela se o e-mail existe: "usuário não encontrado" é tratado como sucesso (evita enumeração de contas).
export async function enviarEmailRedefinicao(email: string) {
  try {
    await sendPasswordResetEmail(getAuth(), email.trim());
  } catch (e) {
    if ((e as { code?: string }).code !== 'auth/user-not-found') throw e;
  }
}

export async function sair() {
  try {
    await GoogleSignin.signOut();
  } catch {
    /* sem sessão Google */
  }
  await fbSignOut(getAuth());
}

// Traduz códigos do Firebase para mensagens claras (sem revelar se o e-mail existe).
export function mensagemErroAutenticacao(e: unknown): string {
  const code = (e as { code?: string })?.code ?? '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return i18n.t('auth.errors.invalidCredential');
    case 'auth/email-already-in-use':
      return i18n.t('auth.errors.emailInUse');
    case 'auth/weak-password':
      return i18n.t('auth.errors.weakPassword');
    case 'auth/invalid-email':
      return i18n.t('auth.errors.invalidEmail');
    case 'auth/too-many-requests':
      return i18n.t('auth.errors.tooManyRequests');
    case 'auth/network-request-failed':
      return i18n.t('auth.errors.network');
    case 'auth/operation-not-allowed':
      return i18n.t('auth.errors.operationNotAllowed');
    case 'google/cancelled':
      return i18n.t('auth.errors.googleCancelled');
    case 'auth/account-exists-with-different-credential':
      return i18n.t('auth.errors.accountExists');
    case 'google/no-id-token':
      return i18n.t('auth.errors.googleNoToken');
    default:
      return code ? i18n.t('auth.errors.unknownWithCode', { code }) : i18n.t('auth.errors.unknown');
  }
}
